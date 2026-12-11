# Independent review of the revised Forward Deployed Engineering course

Review Majid Memari’s free course, **Forward Deployed Engineering: From Discovery to Deployment**. Give Majid two verdicts. Could someone with basic Python and familiarity with tables finish it independently? Could that learner apply the skills to an unfamiliar customer workflow and defend a rollout decision? Use one concrete piece of learner work to support each verdict.

Start with the public course. The December 4 revision is pinned below for reproducibility. Record the date and version you actually inspect. Use a scratch directory for exercises and return your findings in the conversation. If a tool is unavailable, continue with the checks you can perform and identify the evidence you could not collect.

[Course overview](https://www.majidmemari.com/teaching/fde) · [Field workbook](https://www.majidmemari.com/teaching/fde/field-workbook.md) · [Source at revision e0803d2](https://github.com/memari-majid/majidmemari/tree/e0803d2161f2b870135b254a3ba386fb1c555c24)

## First pass as a solo learner

1. **Follow all 12 lessons.** For each, identify the skill taught, the artifact requested, and whether the instructions give you enough information to produce it. Write your own lesson 1 engagement brief and lesson 3 pilot charter before opening their worked examples. Score each with the published criteria. Carry one decision from the charter into the capstone and see whether the evidence still supports it.
2. **Attempt the routing lab before reading the solution.** Extract the starter, reproduce the baseline, design a candidate policy, and write three original challenge tickets. Predict their outcomes before running them. Keep one observed failure, its likely operational cost, and the assumptions behind that estimate. Freeze your candidate and its fingerprint before opening the post-freeze kit. Python 3.9+ is sufficient. [Starter ZIP](https://www.majidmemari.com/teaching/fde/service-desk-lab.zip)
3. **Test transfer.** In the inventory exercise, predict what should happen to a late update, a duplicate, and a reused ID with a changed payload. Run the stream twice against the same SQLite database. Compare balances, receipts, exceptions, and reconciliation results. Then change one assumption, such as receiving stock deltas instead of absolute balances. Explain what would break and what the customer should do. Try the optional model comparison if you have access to a model. Record the model and prompt used, an observed result, and what the development data can support. [Inventory exercise](https://www.majidmemari.com/teaching/fde/inventory) · [Model comparison](https://www.majidmemari.com/teaching/fde#model-comparison)

## Check the evidence

- **Held-out evaluation.** Extract the post-freeze kit beside the starter. From the extracted `fde-review-kit` directory, run the commands below. Record actual counts and denominators for the frozen candidate, baseline, and reference. A failed candidate gate is a valid review result. Compare against `REVIEW.md` only after recording your outputs. [Post-freeze kit](https://www.majidmemari.com/teaching/fde/fde-review-kit.zip)

  ```sh
  python3 -B ../fde-service-desk/lab.py evaluate --policy starter --cases data/holdout.json --require-pass
  python3 -B lab.py evaluate --policy baseline --split holdout
  python3 -B lab.py evaluate --policy reference --split holdout --errors --require-pass
  python3 -B -m unittest discover -s tests -v
  ```

- **Pilot decision.** Independently derive break-even precision and both live-exposure gates from the published assumptions. For simulator settings 70, 80, and 90, recompute precision, coverage, a 95% Wilson interval for precision, and net weekly minutes before and after fixed oversight. The simulator uses its own 60-ticket scenario. Score two short memos with the rubric, one proposing delay and one proposing a bounded shadow trial. Explain what further evidence would justify showing suggestions to live operators. [Capstone](https://www.majidmemari.com/teaching/fde/capstone)
- **Technical accuracy and usability.** Run the lesson 4 SQL. At a narrow viewport, try reaching its code block with Tab and scrolling it with the keyboard. Operate the capstone threshold selector and answer reveals, then check the downloads. Compare the course with two current first-party FDE role descriptions from different employers. Identify one responsibility the learner actually practiced and one still requiring field experience.

## Return to Majid

Lead with both verdicts. For each of the previous concerns — the lab revealing its answer, the capstone gates lacking a rationale, and solo learners lacking exemplars — give a status of **resolved**, **partly resolved**, or **still open**, with evidence. Include new findings even if they fall outside those concerns.

Rank the three highest-impact changes. Give each a lesson or URL, an observed failure or gap, the consequence for the learner, the smallest effective fix, and a check that would verify it. Attach a compact 12-row lesson table and your reproduction results. Distinguish executed tests from source inspection, identify any untested claims, and name one feature worth preserving.
