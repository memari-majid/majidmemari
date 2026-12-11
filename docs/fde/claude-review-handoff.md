# Claude handoff — independent FDE course review

Claude, review **Forward Deployed Engineering: From Discovery to Deployment** for Majid Memari. I want to know whether a self-directed learner could finish this course, handle a new customer problem, and defend an engineering and rollout decision. Identify the highest-value changes I should make. Return your review in the conversation. The assignment is an assessment of the published course; proposed edits belong in your report.

[Live course](https://www.majidmemari.com/teaching/fde) · [Capstone](https://www.majidmemari.com/teaching/fde/capstone) · [Public source repository](https://github.com/memari-majid/majidmemari)

## Start as a learner

Open the live course first. Assume basic Python, familiarity with tables, a terminal, and no special knowledge of service desks or FDE interviews. The course advertises about 11 hours for 12 lessons plus 4–6 hours for the capstone. Its recurring case is a fictional service desk. The assistant suggests a queue and cites an approved runbook. A human owns the routing decision.

Read all 12 lessons. For each, record the skill being taught, the artifact or decision the learner produces, and one judgment on whether the lesson prepares them to produce it. Try the exercise before revealing the model answer. Follow at least one artifact from discovery through the workbook to the capstone. Record exactly where you had to invent inputs, seek outside instruction, or guess what success looked like.

## Examine the engineering and teaching

- **Breadth and transfer.** Compare the curriculum with two current first-party FDE role descriptions from different employers. Cite both. Distinguish recurring responsibilities from employer-specific interview formats. Run the [inventory transfer exercise](https://www.majidmemari.com/teaching/fde/inventory), then test transfer with a change such as replacing absolute snapshots with deltas. Which decisions could a graduate make, and which would require teaching that the course omits?
- **Customer work.** Follow a vague request through workflow observation, ownership, scoping, a baseline, and acceptance criteria. Change one assumption halfway through, such as queue ownership or permission to use a runbook. Can the learner revise the integration, explain the effect to the customer, and identify an owner for follow-up?
- **Technical depth.** Run the SQL example. Trace an API success, an abstention, and a failure. Check data grain, permissions, citation validity, retries, observability, and rollback across lessons. Identify where learners implement a technique, where they practice it on paper, and whether the course description sets that expectation accurately. Verify primary references behind any disputed claim.
- **Assessment and evidence.** Recalculate the worked examples in scoping, evaluation, operations, and the capstone. Identify which claims synthetic fixtures support, which a shadow trial could test, and which require analysts to use visible suggestions. Apply the rubric to two defensible outcomes, including a recommendation to delay rollout. Check whether coaching or an external project partner is needed to finish independently.
- **Usability.** Walk the public path from the homepage or Teaching page through a lesson, its exercise and answer reveal, the downloads, and the capstone. Test a narrow viewport and keyboard navigation if your browser supports them. Name the specific control, URL, and consequence of each problem you observe.

## Reproduce the lab and capstone (revised course)

Use a disposable copy of the [published ZIP](https://www.majidmemari.com/teaching/fde/service-desk-lab.zip). Work from the extracted directory containing `lab.py`. Follow the learner instructions on development cases first. Record one concrete failure and its operational cost, then freeze your approach before opening the holdout or consulting the reference solution. Python 3.9+ and the standard library are sufficient.

After freezing your learner policy, download the [post-freeze review kit](https://www.majidmemari.com/teaching/fde/fde-review-kit.zip). Follow the starter README’s scoring instructions for your saved candidate. Run the following independent checks from the extracted **fde-review-kit** directory:

```sh
python3 -B lab.py evaluate --policy baseline --split holdout
python3 -B lab.py evaluate --policy reference --split holdout --errors --require-pass
python3 -B -m unittest discover -s tests -v
```

The revised reference has 18 tests. On its 22 held-out tickets, the published baseline reports 13 correct decisions and the reference reports 21, including nine supported suggestions and twelve required abstentions. Inspect any discrepancy with the revision you run. Compare a fresh synthetic challenge with your own expected decision and report the operational cost of an error.

The capstone simulator uses a separate illustrative set of 60 tickets. Change the threshold to 70, 80, and 90. Independently calculate precision and coverage at each setting, then make a pilot decision before opening the explanation. Check that the interface, worked estimate, and rubric support the decision your evidence warrants.

## Locate the sources

Use the public repository or the local checkout at `/Users/majid/Documents/GitHub/majidmemari`. The launch commit was `1c9547a`. Record the revision you actually reviewed, the date, and any material difference between source and live content.

| Material | Repository path |
| --- | --- |
| Twelve lesson texts, exercises, answers, and readings | `content/fde/lessons.json` |
| Course overview, lesson renderer, capstone, and interactive calculator | `app/teaching/fde/` |
| Workbook and downloadable ZIP | `public/teaching/fde/` |
| Python starter, reference, fixtures, tests, and answer key | `docs/fde/lab/` |
| Download packager | `docs/fde/package_lab.py` |

## Return a decision I can act on

1. Lead with your verdict on the course as a first FDE course and as preparation for independent field work. Give the strongest evidence for each judgment.
2. Rank the three most consequential improvements. For each finding give the **location, learner impact, observed evidence, smallest effective revision, and a way to verify the fix**. Distinguish a reproducible error from a curriculum recommendation. Include any additional blockers even if there are more than three.
3. Include a compact 12-row lesson coverage table, the lab and simulator results you observed, and any checks you could not perform.
4. Identify one element worth preserving. If you recommend new material, name the skill, propose a concrete exercise, and say where it fits. Prioritize what would change a learner’s performance.
