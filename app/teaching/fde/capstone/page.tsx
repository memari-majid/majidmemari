import Link from "next/link";
import { base, courseMetadata, source } from "@/lib/fde-course";
import PilotReview from "./PilotReview";
import s from "../course.module.css";

export const metadata = courseMetadata(
  "FDE Capstone | Service Desk Pilot",
  "Build and defend a service-desk pilot using a local Python lab, an evaluation report, and a handoff plan.",
  base + "/capstone",
);
const evidence = [
  [
    "Discovery and value",
    "A workflow map names the operator, routing decision, current baseline, eligible tickets, and business metric. The assumptions are explicit.",
  ],
  [
    "Working system",
    "A fresh checkout reproduces a suggestion with a cited approved runbook and a separate abstention. A reviewer remains responsible for routing.",
  ],
  [
    "Evaluation",
    "A baseline and candidate run on the same labeled cases. The report gives counts, denominators, at least one failure, and limitations of the sample.",
  ],
  [
    "Pilot and ownership",
    "A named role monitors each gate. The plan includes permissions, a human fallback, a rollback trigger, and a handoff rehearsal.",
  ],
  [
    "Customer communication",
    "A short demo and decision memo connect evidence to a specific next action. The operator can explain what to do when a suggestion is wrong.",
  ],
];
export default function Capstone() {
  return (
    <article className={s.article}>
      <p className={s.meta}>Capstone · 4–6 hours</p>
      <h1>Should the service desk pilot your assistant?</h1>
      <p>
        The operations lead will give you one shift to observe, one engineer for
        a pilot, and a reviewer who can inspect recommendations. Your job is to
        make a decision the team can defend. A well-supported decision to wait
        earns full credit.
      </p>
      <div className={s.links}>
        <a className={s.button} href={base + "/service-desk-lab.zip"} download>
          Download the Python lab
        </a>
        <a href={base + "/field-workbook.md"} download>
          Get the workbook
        </a>
        <a href={source + "/lab"}>Read the lab on GitHub</a>
      </div>
      <h2>Build your evidence packet</h2>
      <ol>
        <li>
          <strong>Write the discovery brief.</strong> Map how a ticket reaches
          the right queue today. Identify a source of delay and one exception
          that should stay manual. Use the synthetic scenario or your own
          fictional example.
        </li>
        <li>
          <strong>Run the baseline.</strong> Unzip the lab, open README.md, and
          run its starter on the development set. Record the exact command, data
          split, and outputs. Trace one suggestion back to the approved runbook.
        </li>
        <li>
          <strong>Change one engineering decision.</strong> Adjust retrieval,
          evidence filtering, or abstention. Predict which cases should improve.
          Use development cases for tuning, then evaluate once on the held-out
          set. Keep the reference solution for comparison after your attempt.
        </li>
        <li>
          <strong>Design the pilot.</strong> Name the users, the review
          boundary, the event fields you need, and the condition for turning
          suggestions off. Estimate staff time saved per week after review and
          correction costs. State which estimates still need customer
          measurement.
        </li>
        <li>
          <strong>Present a decision.</strong> Give a five-minute demo with a
          supported suggestion, an abstention, a surprising result, and your
          recommended next step. Hand a teammate a one-page runbook and see if
          they can reproduce your result.
        </li>
      </ol>
      <PilotReview />
      <h2>Test a rollout assumption</h2>
      <p>
        For a separate planning exercise, assume 500 eligible tickets a week,
        60% suggestion coverage, and one minute saved per correct suggestion.
        Reviewing each of the 300 suggestions costs 10 seconds. A wrong
        suggestion adds four minutes of correction time. Estimate net time at
        90% precision.
      </p>
      <details>
        <summary>See the worked estimate</summary>
        <p>
          270 correct suggestions save 270 minutes. Reviews consume 50 minutes.
          Thirty wrong suggestions cost 120 minutes, leaving 100 minutes per
          week. At 80% precision, 240 minutes saved minus 50 minutes of review
          and 240 minutes of correction gives a 50-minute weekly loss. Measure baseline handling time during shadow mode. Then compare assisted and unassisted handling times during a supervised pilot before claiming a time saving.
        </p>
      </details>
      <h2>Score the packet</h2>
      <p>
        Give each row 0 for missing, 1 for described, or 2 for demonstrated with
        an artifact someone else can inspect. Aim for 8 of 10 with a 2 in both
        working system and evaluation. Use the score to decide what to revise.
      </p>
      <table className={s.table}>
        <thead>
          <tr>
            <th>Dimension</th>
            <th>Evidence for full credit</th>
          </tr>
        </thead>
        <tbody>
          {evidence.map(([name, criterion]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{criterion}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>Rehearse the interview</h2>
      <p>
        Ask a partner to play the service-desk lead. Start with their current
        workflow, demo one case, and invite them to change a constraint midway
        through. If the business needs twice the coverage tomorrow, explain what
        additional evidence would change your decision and who owns the risk.
      </p>
      <nav className={s.pager} aria-label="Course navigation">
        <Link href={base + "/12"}>Return to lesson 12</Link>
        <Link href={base}>Course overview</Link>
      </nav>
    </article>
  );
}
