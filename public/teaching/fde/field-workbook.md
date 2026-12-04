# Forward Deployed Engineering field workbook

Copy this file for each engagement. Work from the fictional service-desk case in the course. Label every figure as measured, assumed, or proposed. Keep your notes and design decisions together so a peer can reproduce them.

## 01 · Role and ownership
Who is the operator? Who sponsors the pilot? Who can stop it? Draw the path from the original request to an accepted handoff. Identify one choice an FDE can make and one that the customer owns.

## 02 · Discovery notes
Record a concrete ticket walkthrough, the current workaround, the waiting time, the handoffs, the consequence of a mistake, and one unresolved question. Separate what somebody said from your hypothesis. For a solo exercise, label the walkthrough simulated.

## 03 · Scope and value
Eligible workflow:
Excluded cases:
Baseline metric, denominator and observation window:
Proposed pilot gate and decision owner:
Expected weekly benefit after review and correction costs:
Assumptions that could reverse the decision:

## 04 · Data contract
List source, field, grain, key, access rule, freshness, and owner. Show one example of a late update and one duplicate. Write a query to validate row counts and one to inspect a failed join.

## 05 · Integration contract
Write an example request, success response, abstention response, and error response. Define timeout, retry behavior and how a repeated request is recognized. Document how the human operator resumes when a dependency is unavailable.

## 06 · Architecture decision
Sketch input → validation → retrieval → suggestion → review. Mark ownership and trust boundaries. Compare two designs on latency, maintenance, rollback and operating cost. Record the assumption that would make you switch.

## 07 · Grounded retrieval
For one ticket, record query, candidate runbooks, evidence excerpt, runbook version, permission scope, queue decision and reason for abstention if appropriate.

## 08 · Evaluation record
Write the exact command, dataset version, split, baseline, candidate and acceptance rule before looking at holdout results.

| Slice | Total | Suggested | Correct suggestions | Wrong suggestions | Abstained | Precision | Coverage |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| All | | | | | | | |
| Difficult cases | | | | | | | |

Describe one regression and its operational cost. Report an undefined metric as unavailable when its denominator is zero.

## 09 · Review and privacy
List data that must stay out of logs, who can see recommendations, when the assistant must abstain, who handles a disputed recommendation, and what evidence confirms the control worked.

## 10 · Operations
Record the event name, counters, latency objective, cost estimate, alert owner and response. Rehearse a dependency outage. Note what the operator sees and how to return to manual work.

## 11 · Rollout and handoff
Define shadow cohort, opt-in pilot, expansion gate, stop condition, rollback owner and next review date. Record one operator objection and one reproducible product-feedback item.

## 12 · Interview and decision memo
In five sentences, describe the customer problem, the design choice, the evidence, the remaining risk and the decision. Prepare a demo of one correct suggestion and one abstention. Follow your runbook in a fresh directory, or invite a peer to try it. Record which steps required information outside the runbook.

## Capstone evidence index
Link the discovery brief, design record, working code, evaluation results, pilot plan and demo notes. Use the course rubric to score the first attempt and identify one revision.

## Transfer exercise · Inventory writes
Open the [inventory exercise](https://www.majidmemari.com/teaching/fde/inventory). Record the delivery key, the ordering key, both payloads for the conflict, the three discrepancies at the shared cutoff, and your operator handoff. Attach the output of two runs against the same local SQLite file.
