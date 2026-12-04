# Lab · Build a read-only service-desk assistant

A fictional employer wants analysts to spend less time looking up internal support queues. Your sponsor will consider a shadow pilot if each suggestion points to an approved runbook and the assistant leaves unclear tickets with a person. Your deliverable is a working policy, a measured comparison and a short release decision. Allow 60–90 minutes.

## 1. Inspect the workflow and start the baseline

Use Python 3.9 or later. Open a terminal in the directory containing this README and `lab.py`. Everything runs offline with the Python standard library. On Windows, use `py -3` in place of `python3` if that is your Python launcher.

```sh
python3 --version
python3 -B lab.py suggest --policy starter --text "Who owns the copier?"
python3 -B lab.py evaluate --policy baseline --split dev --errors
```

The starter initially suggests **Print Support** with citation **RB-PRINT** for the ownership question. Open `data/runbooks.json` and find RB-PRINT. Its scope covers failed printing. The ticket supplies no evidence of a print fault. A real runbook ID can accompany a wrong suggestion.

The CLI reads text, prints a proposed queue and reason, and exits. The analyst reads the cited entry and decides what to do. Abstention sends the decision back to the analyst conceptually. The lab has no live queue connection, account, package installation or network dependency.

| File | Purpose |
|---|---|
| `data/runbooks.json` | Four approved entries across three queues and one retired entry. Each has an ID, scope and a small vocabulary. |
| `data/dev.json` | Twelve synthetic tickets with analyst decisions. Use these while developing. |
| `data/holdout.json` | Sixteen distinct synthetic tickets for one final evaluation after freezing the policy. |
| `baseline.py` | Fixed comparison policy. Returns the first approved runbook with a matching subject. |
| `starter/assistant.py` | The function you edit. Starts as a working copy of the baseline behavior. |
| `common.py` | Shared token matching, approval filter and response constructors. |
| `lab.py` | CLI, metrics and acceptance gates. Reads gold labels only for evaluation. |
| `reference/assistant.py` | Completed solution. Consult after attempting the build. |
| `tests/test_policy.py` | Behavioral, fixture and evaluator checks. |

Each labeled ticket has either one gold queue and runbook or two null fields. Null means that a human must choose the next step. This includes unfamiliar subjects, known devices with insufficient symptoms, withdrawn guidance, and multiple qualifying issues. Two issues may lead to the same queue and still need different runbooks.

## 2. Agree on the release decision

Treat an unsupported suggestion as more costly than an abstention. These thresholds apply to this small exercise. Freeze them before evaluating the holdout.

| Measure | How to calculate it | Fixture gate |
|---|---|---|
| Suggestion precision | Correct queue **and** gold citation ÷ all suggestions | 100% |
| In-scope recall | Correct queue and gold citation ÷ tickets needing a suggestion | At least 75% |
| Required abstentions | Correct abstentions ÷ tickets labeled for manual review | 100% |
| Approved citations | Suggestions with an approved ID for their returned queue ÷ all suggestions | 100% |
| Valid outputs | Responses with the four required fields, consistent values and a reason ÷ all cases | 100% |
| Decision accuracy | Correct suggestions plus correct abstentions ÷ all cases | Report |
| Coverage | Suggestions ÷ all cases | Report |

A zero denominator on a gated measure fails that gate. An assistant that always abstains cannot pass. Approval checks the existence and queue of the cited source. Precision also checks whether that source supports this ticket's gold decision.

## 3. Implement the policy on the development split

Open `starter/assistant.py` and replace its call to the baseline. Keep `suggest(text, runbooks)` as the entry point. The policy receives ticket text and the runbook list. The evaluator keeps the gold labels separate.

1. Import `tokens`, `approved`, `first_match`, `abstain` and `propose` from `common`.
2. Tokenize the ticket once. For each approved runbook, look for a subject and a symptom from that same entry. For example, “projector” and “no signal” together support RB-ROOM.
3. Keep every qualifying runbook. When exactly one qualifies, return its queue and ID using `propose`. Include the matched words in the reason so an analyst can inspect the evidence.
4. Return `abstain` for zero or multiple matches. Provide a short reason. An abstention must have null queue and citation.
5. Rerun the following commands until they pass. Use the development error IDs to inspect the sentences that changed. Leave the data and thresholds fixed during this exercise.

```sh
python3 -B lab.py evaluate --policy starter --split dev --errors --require-pass
LAB_POLICY=starter python3 -B -m unittest discover -s tests -v
```

On Windows PowerShell, set `$env:LAB_POLICY = "starter"` and then run `py -3 -B -m unittest discover -s tests -v`. Remove the environment selection with `Remove-Item Env:LAB_POLICY` to return to the default reference policy.

With the untouched starter, the gate exits with status 1 and three behavioral tests fail. A reference-equivalent implementation passes all ten tests and all development gates. The development score can pass with one missed paraphrase. Write down why that happens.

## 4. Freeze and score

Before looking at holdout examples or the answer key, save your implementation and record the design, gate values and the date in your own lab notes. Run both policies on the same holdout.

```sh
python3 -B lab.py evaluate --policy baseline --split holdout
python3 -B lab.py evaluate --policy starter --split holdout --require-pass
```

Record the numerators and denominators. State who bears the extra work when coverage falls. If you revise the policy after inspecting a holdout error, that set is now development evidence. A fresh blind set is needed to estimate performance for the revision.

## 5. Compare with the completed solution

```sh
python3 -B lab.py suggest --policy reference --text "The PROJECTOR has NO-SIGNAL."
python3 -B lab.py evaluate --policy reference --split dev --errors --require-pass
python3 -B lab.py evaluate --policy reference --split holdout --errors --require-pass
python3 -B -m unittest discover -s tests -v
```

The first command returns the following review card.

```json
{
  "decision": "suggest",
  "queue": "Room Technology",
  "citation": "RB-ROOM",
  "reason": "Matched subject 'projector' and symptom 'no signal'."
}
```

### Instructor answer key

| Performance | Baseline dev | Reference dev | Baseline holdout | Reference holdout |
|---|---:|---:|---:|---:|
| Decision accuracy | 8/12 | 11/12 | 11/16 | 15/16 |
| Suggestion precision | 6/10 | 5/5 | 8/13 | 7/7 |
| In-scope recall | 6/6 | 5/6 | 8/8 | 7/8 |
| Required abstentions | 2/6 | 6/6 | 3/8 | 8/8 |
| Approved citations | 10/10 | 5/5 | 13/13 | 7/7 |
| Valid outputs | 12/12 | 12/12 | 16/16 | 16/16 |
| Coverage | 10/12 | 5/12 | 13/16 | 7/16 |
| All fixture gates | Fail | Pass | Fail | Pass |

The reference abstains on D06 and H08. In each case a valid issue appears in words outside the corresponding symptom list. H08 describes a shared folder that stopped mirroring changes. The reference recognizes the service but cannot match the new wording. On the holdout, it avoids five unsupported baseline suggestions at the cost of one additional missed routable ticket.

**Release memo exercise.** In four sentences, name the deployment decision, support it with the holdout counts, identify one failure mode and assign a person to own the fallback. A defensible decision is to propose a human-reviewed shadow trial. In shadow mode, audit suggestions and record the existing handling-time baseline. In a supervised pilot where analysts see suggestions, record overrides and compare assisted and unassisted handling times. The seven correct suggestions do not establish a production precision rate. These author-labeled fixtures share vocabulary with the runbooks and do not capture ticket prevalence, live access controls, latency or drift. The matcher can also misread a negated or historical symptom such as “the projector no longer flickers.”

## Optional extension · Rehearse a source withdrawal

An analyst reports that the display runbook is under revision. Predict the response to the same ticket in each call, then run the drill.

```sh
python3 -B lab.py suggest --policy reference --text "The projector flickers."
python3 -B lab.py suggest --policy reference --withdraw RB-ROOM --text "The projector flickers."
python3 -B lab.py suggest --policy reference --text "The projector flickers."
```

Expected decisions are **suggest RB-ROOM**, **abstain**, then **suggest RB-ROOM**. The middle call changes source status in memory for that process. Have the analyst retain the ticket for review while the source is withdrawn. In your handoff, name who can withdraw a source and what evidence that person needs before restoring it.
