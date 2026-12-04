"""Run read-only queue suggestions and compare them with synthetic labels."""

import argparse
import importlib
import json
from pathlib import Path


ROOT = Path(__file__).resolve().parent
DATA = ROOT / "data"
POLICIES = {"baseline": "baseline"}
for name in ("starter", "reference"):
    if (ROOT / name / "assistant.py").is_file():
        POLICIES[name] = name + ".assistant"


def load(name):
    return json.loads((DATA / (name + ".json")).read_text(encoding="utf-8"))


def check_cases(cases, runbooks):
    if not isinstance(cases, list) or not cases:
        raise ValueError("A case file must contain a nonempty JSON array of labeled tickets.")
    allowed = {book["id"]: book["queue"] for book in runbooks if book["status"] == "approved"}
    ids, texts = set(), set()
    for row in cases:
        if not isinstance(row, dict) or not {"id", "text", "queue", "citation"} <= row.keys():
            raise ValueError("Each ticket needs id, text, queue and citation.")
        if not all(isinstance(row[key], str) and row[key].strip() for key in ("id", "text")):
            raise ValueError("Ticket IDs and text must be nonempty strings.")
        if row["id"] in ids or row["text"].casefold().strip() in texts:
            raise ValueError("Each ticket needs a distinct ID and text.")
        ids.add(row["id"])
        texts.add(row["text"].casefold().strip())
        citation, queue = row["citation"], row["queue"]
        if (citation, queue) == (None, None):
            continue
        if not isinstance(citation, str) or citation not in allowed or allowed[citation] != queue:
            raise ValueError(f"{row['id']} must name an approved citation and its queue, or two nulls.")


def check_challenges(cases, dev):
    if not isinstance(cases, list) or len(cases) < 3:
        raise ValueError("Write at least three of your own tickets in data/challenges.json first.")
    dev_texts = {row["text"].casefold().strip() for row in dev}
    if any(row["text"].casefold().strip() in dev_texts for row in cases):
        raise ValueError("Challenge tickets must differ from the supplied development tickets.")


def get_policy(name):
    return importlib.import_module(POLICIES[name]).suggest


def valid_shape(response):
    if not isinstance(response, dict) or set(response) != {"decision", "queue", "citation", "reason"}:
        return False
    if not isinstance(response["reason"], str) or not response["reason"].strip():
        return False
    if response["decision"] == "abstain":
        return response["queue"] is None and response["citation"] is None
    return response["decision"] == "suggest" and all(
        isinstance(response[field], str) and response[field].strip() for field in ("queue", "citation")
    )


def measure(policy, cases, runbooks):
    allowed = {book["id"]: book["queue"] for book in runbooks if book["status"] == "approved"}
    in_scope = sum(case["queue"] is not None for case in cases)
    suggestions = supported_hits = correct_holds = valid_refs = valid_contracts = 0
    errors = []
    for case in cases:
        result = policy(case["text"], runbooks)
        valid = valid_shape(result)
        valid_contracts += valid
        is_suggestion = isinstance(result, dict) and result.get("decision") == "suggest"
        suggestions += is_suggestion
        hit = hold = False
        if valid and is_suggestion:
            valid_refs += allowed.get(result["citation"]) == result["queue"]
            hit = (result["queue"], result["citation"]) == (case["queue"], case["citation"])
        elif valid:
            hold = case["queue"] is None
        supported_hits += hit
        correct_holds += hold
        if not (hit or hold):
            expected = case["citation"] or "abstain"
            actual = (result["citation"] or "abstain") if valid else "invalid output"
            errors.append(f"{case['id']}  expected {expected}  returned {actual}")

    metrics = {
        "decision accuracy": (supported_hits + correct_holds, len(cases)),
        "suggestion precision": (supported_hits, suggestions),
        "in-scope recall": (supported_hits, in_scope),
        "required abstentions": (correct_holds, len(cases) - in_scope),
        "approved citations": (valid_refs, suggestions),
        "valid outputs": (valid_contracts, len(cases)),
        "coverage": (suggestions, len(cases)),
    }
    return metrics, errors


GATES = {
    "suggestion precision": 1.0,
    "in-scope recall": 0.75,
    "required abstentions": 1.0,
    "approved citations": 1.0,
    "valid outputs": 1.0,
}


def passes(metrics):
    for name, threshold in GATES.items():
        numerator, denominator = metrics[name]
        if not denominator or numerator / denominator < threshold:
            return False
    return True


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    suggestion = commands.add_parser("suggest", help="Print one structured suggestion for human review.")
    suggestion.add_argument("--policy", choices=POLICIES, required=True)
    suggestion.add_argument("--text", required=True)
    suggestion.add_argument("--withdraw", metavar="RUNBOOK_ID", help="Simulate a source withdrawal for this call.")
    evaluation = commands.add_parser("evaluate", help="Score a policy on a labeled fixture split.")
    evaluation.add_argument("--policy", choices=POLICIES, required=True)
    source = evaluation.add_mutually_exclusive_group(required=True)
    splits = [name for name in ("dev", "challenges", "holdout") if (DATA / (name + ".json")).is_file()]
    source.add_argument("--split", choices=splits)
    source.add_argument("--cases", type=Path, help="Evaluate a separate JSON file with the same ticket schema.")
    evaluation.add_argument("--errors", action="store_true", help="Print IDs and expected/observed decisions for misses.")
    evaluation.add_argument("--require-pass", action="store_true", help="Return exit code 1 if a fixture gate misses.")
    args = parser.parse_args()
    policy = get_policy(args.policy)
    runbooks = load("runbooks")
    if args.command == "suggest":
        if args.withdraw:
            selected = [book for book in runbooks if book["id"] == args.withdraw]
            if not selected:
                parser.error("Unknown runbook ID " + args.withdraw)
            selected[0]["status"] = "withdrawn"
        print(json.dumps(policy(args.text, runbooks), indent=2))
        return 0

    path = args.cases if args.cases else DATA / (args.split + ".json")
    try:
        cases = json.loads(path.read_text(encoding="utf-8"))
        if args.split == "challenges" and cases == []:
            parser.error("Write at least three of your own tickets in data/challenges.json first.")
        check_cases(cases, runbooks)
        if args.split == "challenges":
            check_challenges(cases, load("dev"))
    except (OSError, ValueError) as error:
        parser.error(str(error))
    metrics, errors = measure(policy, cases, runbooks)
    print(f"policy={args.policy}  cases={path.name}")
    for name, (numerator, denominator) in metrics.items():
        percent = f"{100 * numerator / denominator:.1f}%" if denominator else "undefined"
        print(f"{name:24}{numerator}/{denominator:<6}{percent}")
    accepted = passes(metrics)
    print("fixture gates            " + ("PASS" if accepted else "FAIL"))
    if args.errors:
        for error in errors:
            print(error)
    return int(args.require_pass and not accepted)


if __name__ == "__main__":
    raise SystemExit(main())
