# Post-freeze review kit

Use this after recording the results of your frozen policy. This kit contains an independently runnable baseline and reference policy, the development and holdout fixtures, and the worked analysis. Open a terminal in the extracted `fde-review-kit` directory. Use Python 3.9 or later. On Windows, `py -3` can replace `python3`.

## Reproduce the comparison

```sh
python3 -B lab.py evaluate --policy baseline --split dev
python3 -B lab.py evaluate --policy reference --split dev --require-pass
python3 -B lab.py evaluate --policy baseline --split holdout
python3 -B lab.py evaluate --policy reference --split holdout --errors --require-pass
python3 -B -m unittest discover -s tests -v
```

The baseline misses the gates on both splits. The reference passes both gates and all 18 tests. To score your own frozen implementation, run this sibling-directory command from the review-kit folder. It executes the learner’s code with the independent case file.

```sh
python3 -B ../fde-service-desk/lab.py evaluate --policy starter --cases data/holdout.json --require-pass
```

| Performance | Baseline dev | Reference dev | Baseline holdout | Reference holdout |
|---|---:|---:|---:|---:|
| Decision accuracy | 12/20 | 19/20 | 13/22 | 21/22 |
| Suggestion precision | 10/18 | 9/9 | 10/19 | 9/9 |
| In-scope recall | 10/10 | 9/10 | 10/10 | 9/10 |
| Required abstentions | 2/10 | 10/10 | 3/12 | 12/12 |
| Approved citations | 18/18 | 9/9 | 19/19 | 9/9 |
| Valid outputs | 20/20 | 20/20 | 22/22 | 22/22 |
| Coverage | 18/20 | 9/20 | 19/22 | 9/22 |

## What changed a decision

Read `reference/assistant.py` alongside `data/runbooks.json`. This implementation considers candidate fault evidence within clauses, uses a short list of resolved and historical phrases, and checks the runbook’s structured `excluded_intents` against the request. The runbook owner maintains these examples alongside the prose scope. Subject and symptom phrases come from that same entry. An unclear issue or multiple qualifying runbooks sends the case to a person.

In development case D13, “no longer flickers” describes a resolved fault. The baseline suggests Room Technology because it sees “projector.” In D19, the ticket also mentions an old fault, but a separate clause identifies a projector that flickers this morning. In D20 the team drive became unavailable yesterday and remains unavailable today. Its start date and its present status both belong to the same fault. Cases D15 and D16 use plausible fault vocabulary inside reservation and new-storage requests.

On the holdout, the reference avoids nine unsupported suggestions and misses one routable ticket the baseline handled. H08 describes a folder that stopped mirroring edits, a paraphrase missing from the symptom vocabulary. The reference sends it to an analyst. Real ticket prevalence, handling times, reviewer agreement and impact are unmeasured.

These rules still misread ordinary speech. “The projector flickers only in the training video” produces a false suggestion. “The projector won’t stop blinking” produces an abstention despite a likely display fault. Scope exclusions expressed in different words can slip through. The code cannot interpret arbitrary scope prose, authenticate users, change ticket routing or generate a calibrated score.

## Interpret the evidence

Nine correct suggestions out of nine gives a point estimate of 100%. A 95% Wilson interval is about 70%–100% under an independent binomial sampling assumption. These author-written tickets are a convenience sample. More varied, independently labeled cases are needed to estimate precision at a real desk.

**Example release memo.** I would run one shift in shadow, keeping the analyst’s ordinary decisions independent of the prototype. On 22 held-out tickets the reference suggested nine times, all nine were supported, and it deferred all 12 cases labeled for manual review. The service-desk analyst owns the missed folder-sync report and every fallback, and my exercise estimate assigns three additional lookup minutes to that miss. I would revisit live exposure after prospective review measures both unsupported suggestions and handling time on representative tickets.

A delay can also be well supported. State the uncovered harm, what evidence you need to justify exposure and who will collect it. Keep assumed costs separate from observed counts.

## Optional source-withdrawal drill

Predict how source withdrawal affects the very same ticket, then run these commands.

```sh
python3 -B lab.py suggest --policy reference --text "The projector flickers."
python3 -B lab.py suggest --policy reference --withdraw RB-ROOM --text "The projector flickers."
python3 -B lab.py suggest --policy reference --text "The projector flickers."
```

You should see **suggest RB-ROOM**, **abstain**, then **suggest RB-ROOM**. The middle process changes source status in memory. Name the person who would withdraw real guidance, the fallback while it is withdrawn and the evidence required to restore it.
