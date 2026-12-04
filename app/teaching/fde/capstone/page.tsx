import Link from "next/link";
import { base, coaching, courseMetadata, source } from "@/lib/fde-course";
import PilotReview from "./PilotReview";
import s from "../course.module.css";
import c from "./capstone.module.css";

export const metadata = courseMetadata(
  "FDE Capstone | Service Desk Pilot",
  "Build and defend a service-desk pilot using a local Python lab, an evaluation report, and a handoff plan.",
  base + "/capstone",
);

const rubric = [
  {
    name: "Discovery and value",
    one: "Describe the routing problem and the expected benefit.",
    two: "Show the workflow map, current operator, eligible denominator, manual exception, and a worked value estimate with units and assumptions.",
  },
  {
    name: "Working system",
    one: "Describe how the policy proposes a queue or abstains.",
    two: "Provide repeatable commands and their output for one supported suggestion with an approved citation and one abstention. Show where the analyst decides.",
  },
  {
    name: "Evaluation",
    one: "Name a metric and report a score.",
    two: "Compare baseline and frozen candidate on the same unseen cases, with counts, denominators, one concrete failure and its cost. Distinguish the lab result from the separate score simulation.",
  },
  {
    name: "Pilot and handoff",
    one: "Name an owner and outline a fallback.",
    two: "Give the reviewer a one-page guide with access rules, a stop trigger, the switch to manual work, and the person responsible. Record a partner or solo replay, including any step that needed clarification.",
  },
  {
    name: "Decision follows from the evidence",
    one: "Recommend a stage and cite one relevant observation.",
    two: "In a short demo and memo, explain both live gates, a denominator, the uncertainty and one cost assumption. Defend waiting or a bounded shadow trial. Name the owner, next independent evidence, and condition for reconsidering.",
  },
];

export default function Capstone() {
  return (
    <article className={s.article + " " + c.capstone}>
      <p className={s.meta}>Capstone · 4–6 hours</p>
      <h1>Should the service desk pilot your assistant?</h1>
      <p>
        A fictional operations lead has one shift available for observation, one
        engineer and one reviewer. Decide how they should spend that shift.
        Bring a working local policy, evidence of where it fails and a decision
        the lead can act on. The analyst owns every routing decision.
      </p>
      <div className={s.links}>
        <a className={s.button} href={base + "/service-desk-lab.zip"} download>
          Download the Python lab
        </a>
        <a href={base + "/field-workbook.md"} download>Get the workbook</a>
        <a href={source + "/lab"}>Read the lab on GitHub</a>
      </div>
      <h2>Build your evidence packet</h2>
      <ol>
        <li>
          <strong>Write the discovery brief.</strong> Map how a ticket reaches
          the right queue. Identify a source of delay, the baseline you need and
          one exception that should stay manual. Working solo? Use the 12-ticket
          example in lesson 1 as your shift walkthrough. Label the observations
          simulated and list two questions you would ask an operator.
        </li>
        <li>
          <strong>Run the baseline.</strong> Unzip the lab, open README.md, and
          run the starter on the development cases. Record the command, split,
          and output. Trace one suggestion to the approved runbook and explain
          why its scope does or does not cover the ticket.
        </li>
        <li>
          <strong>Change and freeze one decision.</strong> Predict which cases
          should improve, then try your own difficult tickets and document a
          failure and its cost. Tune on development cases. Record your final
          policy, gate values and version before downloading the review kit. Use
          the commands in section 5 of the starter README to evaluate both
          policies on the same holdout. Open the kit’s worked solution after
          recording both results.
          <div className={s.links}>
            <a href={base + "/fde-review-kit.zip"} download>Download the post-freeze review kit</a>
          </div>
        </li>
        <li>
          <strong>Design the pilot.</strong> Name the users, access checks,
          events to record, and condition for returning to manual work. Use the
          model below to estimate weekly staff minutes. Record which quantities
          the service owner still needs to measure.
        </li>
        <li>
          <strong>Present and replay.</strong> In five minutes, show a supported
          suggestion, an abstention, one surprise and your recommended stage.
          Hand a teammate a one-page guide. Working solo, start in a clean
          directory and replay the guide without looking at earlier notes.
          Record which command, owner or failure instruction needed clarification.
        </li>
      </ol>

      <h2>Derive the live pilot gates</h2>
      <p>
        The desk estimates 500 eligible tickets per week. A supported suggestion
        saves one minute compared with manual routing. A wrong suggestion adds
        four minutes of correction. Checking any suggestion takes ten seconds.
        An abstention leaves ordinary handling time unchanged. These are estimates
        of incremental staff time for this fictional desk. Measure the manual
        baseline in shadow, then compare assisted and unassisted handling during
        a supervised live pilot to test them.
      </p>
      <p>
        Let <em>p</em> be the fraction of shown suggestions that are supported.
        Net minutes per suggestion are <strong>p − 4(1 − p) − 1/6 = 5p − 25/6</strong>.
        At break-even, p = 5/6, about 83.3%. The lead wants a cushion of 20
        seconds per suggestion to allow for underestimated review time.
        Requiring 5p − 25/6 ≥ 1/3 gives <strong>p ≥ 90%</strong>, about 6.7
        percentage points above break-even.
      </p>
      <p>
        One hour of weekly oversight is a fixed staff cost while the live pilot
        runs. The lead also wants 20 minutes of weekly savings left after that
        hour. At the precision floor, earning 80 minutes requires 240 suggestions
        at 1/3 minute each. That is 48% of 500 tickets. The lead rounds the
        proposed <strong>coverage floor to 50%</strong>, or 250 opportunities
        to assist. These policy choices depend on the desk’s volume, costs and
        tolerance for errors. Compare unrounded sample estimates with the targets
        and report uncertainty about the underlying precision separately.
      </p>
      <details>
        <summary>Check the model at 60% coverage</summary>
        <p>
          At 90% precision, 300 weekly suggestions yield 270 supported and 30
          wrong. Time saved before fixed oversight is 270 − 300/6 − 4 × 30 =
          100 minutes. Subtract the 60-minute oversight block once to get 40
          minutes. At 80% precision, 240 − 50 − 4 × 60 = −50 minutes before
          oversight and −110 minutes after. Holding review time fixed per
          suggestion does not make review a fixed weekly cost. It scales with
          the number shown.
        </p>
      </details>
      <PilotReview />

      <h2>Score the packet out of 10</h2>
      <p>
        Score each row from 0 to 2. Give 0 when the packet omits the evidence.
        Aim for 8/10 with 2 points each for the working system and evaluation.
        Either waiting or running a bounded shadow trial can earn 10/10.
      </p>
      <table className={s.table}>
        <thead>
          <tr><th scope="col">Dimension</th><th scope="col">Scoring anchors</th></tr>
        </thead>
        <tbody>
          {rubric.map(({ name, one, two }) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td><p><strong>1 point.</strong> {one}</p><p><strong>2 points.</strong> {two}</p></td>
            </tr>
          ))}
        </tbody>
      </table>
      <details>
        <summary>Compare two full-credit decision memos</summary>
        <p>
          <strong>Wait.</strong> “At 80, four of 39 suggestions were wrong.
          We cover 39/60 tickets. Our point estimate of 35/39 is below 90%,
          and the 95% interval of 76.4%–95.9% includes 90%. The four-minute
          correction estimate came from our
          planning exercise. The desk lead will keep manual routing
          until a reviewer has approved access. That reviewer can time corrections
          and independently label fresh cases. Revisit the shadow plan when the
          access check and revised cost estimate are available.”
        </p>
        <p>
          <strong>Run bounded shadow at 90.</strong> “We would like to learn
          whether the high-score band holds up. Our 19/20 supported suggestions
          put the point estimate above 90%, but the 95% interval of 76.4%–99.1%
          includes rates below that floor. Coverage was just 20/60. An hour of
          weekly oversight may consume much of the benefit. For one approved
          queue over two shifts, the reviewer will label fresh tickets before
          inspecting the frozen assistant’s hidden output. Operators keep routing
          manually. The desk lead stops the trial for an unauthorized citation,
          then checks fresh precision, coverage and measured review time before
          considering live exposure.”
        </p>
        <p>
          Each memo can earn two decision points with its supporting demo. The
          other eight points come from the same four artifacts for either choice.
          A bounded shadow at 80 can also earn full credit when the learner
          explains which errors that wider sample would help investigate.
        </p>
      </details>

      <h2>Rehearse the interview</h2>
      <p>
        Have a partner play the desk lead or record a solo walkthrough. After
        showing one case, have the lead ask, “We need twice as much
        coverage tomorrow. What would you change?” Name the constraint, evidence
        you would need, and role that could authorize a change. Replay your
        answer and mark where you cited an observation, an estimate, and a
        remaining uncertainty. Optional individual coaching is available for a
        second round of feedback.
      </p>
      <div className={s.links}><a href={coaching}>Practice with Majid on Leland</a></div>
      <nav className={s.pager} aria-label="Course navigation">
        <Link href={base + "/12"}>Return to lesson 12</Link>
        <Link href={base}>Course overview</Link>
      </nav>
    </article>
  );
}
