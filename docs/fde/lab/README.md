# Build a read-only service-desk assistant

A service-desk analyst wants help finding the right queue. A suggestion is useful only when an approved runbook covers the **current request**. The analyst reviews the evidence and owns every routing decision.

Build a local policy, try to break it with tickets you write, then decide whether it merits a shadow trial. The prototype prints decisions in a terminal. It uses synthetic data and Python’s standard library. Budget 60–90 minutes as a planning estimate.

## 1. Reproduce a failure

Use Python 3.9 or later and [download the starter ZIP](https://www.majidmemari.com/teaching/fde/service-desk-lab.zip). Run the first two commands in the directory where your browser saved it. If you already extracted the starter, open its folder and start with the third command. On Windows you can use `py -3` in place of `python3`.

```sh
python3 -m zipfile -e service-desk-lab.zip .
cd fde-service-desk
python3 -B lab.py suggest --policy starter --text "Who owns the copier?"
python3 -B lab.py evaluate --policy baseline --split dev --errors
python3 -B -m unittest discover -s tests -v
```

The starter suggests **Print Support** and cites **RB-PRINT**. Read that entry in `data/runbooks.json`. A request about ownership gives no evidence of a print fault. On the 20 development tickets, the baseline makes 18 suggestions, ten of them supported. Eight of the 18 tests fail on the untouched starter. Keep the first scorecard for comparison.

## 2. Decide what evidence the analyst needs

Examine the runbook scopes and a few labeled rows in `data/dev.json`. A row with two null fields belongs in manual review. Ask what the analyst would need to distinguish an incident from a reservation, a request for new storage, or a description of a past fault. Compare a closed incident with a fault that began earlier and persists today. What evidence tells the analyst whether to act now?

Before editing, write a rule in ordinary language and name one approach you considered. Which real fault might your preferred approach miss? Which unsupported suggestion would it prevent? For the exercise, use the following gates on the supplied development and held-out sets.

| Measure | Counting rule | Fixture gate |
|---|---|---|
| Suggestion precision | Correct queue **and** expected source ÷ all suggestions | 100% |
| In-scope recall | Correct queue and source ÷ tickets labeled for a suggestion | At least 75% |
| Required abstentions | Correct abstentions ÷ tickets labeled for manual review | 100% |
| Approved citations | Suggestions citing an approved source for the proposed queue ÷ all suggestions | 100% |
| Valid outputs | Results with the required fields and consistent values ÷ all tickets | 100% |
| Decision accuracy | Correct suggestions plus correct abstentions ÷ all tickets | Report |
| Coverage | Suggestions ÷ all tickets | Report |

An empty denominator fails a gate. Approved citations check source status and queue. A ticket can pass that source check while failing the reviewer’s relevance judgment.

## 3. Build your policy

Edit `suggest(text, runbooks)` in `starter/assistant.py`. The function receives a ticket and the runbooks available for this invocation. Choose how to determine scope and current intent. Keep the supplied fixtures, baseline and gates fixed so the comparison stays meaningful. `common.py` offers optional helpers for matching text and building responses.

A suggestion has four fields. For example, a supported print fault might return the following object.

```json
{"decision":"suggest","queue":"Print Support","citation":"RB-PRINT","reason":"The copier is producing blank pages now."}
```

For an abstention, return `"decision":"abstain"`, set both `queue` and `citation` to `null` (`None` in Python) and give the analyst a short reason. The policy must respond to a withdrawn runbook, leave ambiguous tickets for manual review and avoid suggesting a queue solely because a familiar fault appears in a past incident, a negation or an unrelated request. Preserve the genuine current fault when the evidence supports it.

```sh
python3 -B lab.py evaluate --policy starter --split dev --errors --require-pass
python3 -B -m unittest discover -s tests -v
```

Record the first error you address, its ID, and the numerator and denominator before and after your change. A failing gate returns exit code 1. Continue until your implementation passes both commands. If a trade-off remains, say which cases still require an analyst.

## 4. Write three challenge tickets and price one failure

Write at least three original, synthetic tickets in `data/challenges.json`. It starts as an empty JSON array. Use the row structure from `data/dev.json` with your own `id`, `text`, `queue` and `citation`. Predict each outcome **before** running either policy. Include these three situations in your own words.

1. A genuine current fault expressed differently from the supplied examples.
2. A request that uses the same fault vocabulary but asks for something outside the runbook’s scope.
3. A minimal pair with one of your first two tickets. Change just enough context to reverse the analyst’s decision.

```sh
python3 -B lab.py evaluate --policy baseline --split challenges --errors
python3 -B lab.py evaluate --policy starter --split challenges --errors
```

The challenge command requires at least three tickets and checks that their text differs from the development fixtures. Treat the scores as diagnostic. A handpicked challenge set has a different purpose from a holdout.

Keep one row per challenge in your notes with predicted decision, observed decision under each policy and the scope wording supporting your label. Find **one observed failure** in either policy. If both pass your three cases, add another until one exposes a failure. State who would do extra work, how many minutes or cost units you assign to the mistake, and which part of that estimate is an assumption. For example, two manual checks at three minutes each cost six **assumed** analyst minutes. Preserve the failing result even if you later fix it.

## 5. Freeze, then score once

Save your code, challenge labels and cost note. Record the date, the gates from section 2 and the implementation fingerprint from this command. If you changed additional code files, include their fingerprints too.

```sh
python3 -c "import hashlib, pathlib; print(hashlib.sha256(pathlib.Path('starter/assistant.py').read_bytes()).hexdigest())"
```

After freezing, download the [post-freeze review kit](https://www.majidmemari.com/teaching/fde/fde-review-kit.zip). Save it beside the original ZIP. From inside your existing `fde-service-desk` folder run the following. Extraction creates a separate sibling directory, so your edited starter stays in place.

```sh
python3 -m zipfile -e ../fde-review-kit.zip ..
python3 -B lab.py evaluate --policy starter --cases ../fde-review-kit/data/holdout.json --require-pass
python3 -B lab.py evaluate --policy baseline --cases ../fde-review-kit/data/holdout.json
```

Record both results before reading the cases or opening `../fde-review-kit/REVIEW.md` for the worked solution. This separation gives a solo learner a first encounter with new cases. The materials are public. If you tune after inspecting them, label that as a revision and use fresh cases for a new blind evaluation.

**Turn in a four-sentence release memo.** Choose whether to delay or propose a bounded shadow trial in which analysts keep their usual workflow. Support the choice with counts for precision, coverage and required abstentions. Name a failure, its cost and who owns manual fallback. End with evidence that would change your decision. Your packet should include the frozen policy, baseline comparison, challenge evidence and memo.
