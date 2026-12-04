"use client";

import { useState } from "react";
import s from "../course.module.css";
import c from "./capstone.module.css";

const precisionFloor = 0.9;
const bands = [
  { minimum: 90, correct: 19, wrong: 1 },
  { minimum: 80, correct: 16, wrong: 3 },
  { minimum: 70, correct: 13, wrong: 8 },
];

function precisionInterval(correct: number, proposed: number) {
  const p = correct / proposed;
  const z = 1.96;
  const denominator = 1 + z ** 2 / proposed;
  const center = (p + z ** 2 / (2 * proposed)) / denominator;
  const radius =
    (z / denominator) *
    Math.sqrt((p * (1 - p)) / proposed + z ** 2 / (4 * proposed ** 2));
  return [center - radius, center + radius];
}

const percent = (value: number) => (value * 100).toFixed(1) + "%";
const signedMinutes = (minutes: number) =>
  (minutes < 0 ? "−" : "+") + Math.round(Math.abs(minutes));

export default function PilotReview() {
  const [threshold, setThreshold] = useState(80);
  const selected = bands.filter((band) => band.minimum >= threshold);
  const correct = selected.reduce((sum, band) => sum + band.correct, 0);
  const wrong = selected.reduce((sum, band) => sum + band.wrong, 0);
  const proposed = correct + wrong;
  const eligible = bands.reduce((sum, band) => sum + band.correct + band.wrong, 0);
  const precision = correct / proposed;
  const coverage = proposed / eligible;
  const [low, high] = precisionInterval(correct, proposed);
  let intervalReading = "includes 90%. Population precision could fall on either side of the floor.";
  if (high < precisionFloor) {
    intervalReading = "lies entirely below 90%. Under the sampling assumptions, the evidence favors a population precision below the floor.";
  } else if (low > precisionFloor) {
    intervalReading = "lies entirely above 90%. Under the sampling assumptions, the evidence favors a population precision above the floor.";
  }
  const weeklyMinutes = (500 / eligible) * (correct - 4 * wrong - proposed / 6);

  return (
    <section className={s.panel} aria-labelledby="threshold-heading">
      <h2 id="threshold-heading">Choose a threshold to investigate</h2>
      <p>
        This development set represents 60 fictional tickets grouped into invented
        score bands. A reviewer judged each proposed queue and citation. Higher
        scores rank first. A score of 80 has no calibrated probability attached. The downloadable Python lab returns a
        suggestion or an abstention and produces no numeric score.
      </p>
      <label htmlFor="threshold" className={c.label}>
        Minimum score to suggest a queue
      </label>
      <select
        id="threshold"
        className={c.select}
        value={threshold}
        onChange={(e) => setThreshold(Number(e.target.value))}
      >
        {bands.map((band) => (
          <option key={band.minimum} value={band.minimum}>
            {band.minimum} / 100
          </option>
        ))}
      </select>
      <div className={c.results} aria-live="polite" aria-atomic="true">
        <p>
          <strong>{proposed} suggestions</strong> on {eligible} tickets · {correct} supported
          · {wrong} wrong · {eligible - proposed} abstentions
        </p>
        <p>
          The precision point estimate is {correct}/{proposed} = {percent(precision)},{" "}
          {precision < precisionFloor ? "below" : "at or above"} the 90% target.
          Observed coverage is {proposed}/{eligible} = {percent(coverage)},{" "}
          {coverage < 0.5 ? "below" : "at or above"} the 50% target.
        </p>
        <p>
          The approximate 95% Wilson interval for population precision is{" "}
          {percent(low)}–{percent(high)} and {intervalReading}
        </p>
        <p>
          The model projects <strong>{signedMinutes(weeklyMinutes)} minutes</strong> saved weekly{" "}
          before fixed oversight, {signedMinutes(weeklyMinutes - 60)} minutes after.
          Values use unrounded rates and are rounded to the nearest minute.
        </p>
      </div>
      <details>
        <summary>Reproduce the three settings</summary>
        <p>
          The 90–100 band contains 19 supported suggestions and one wrong one.
          The 80–89 band adds 16 supported and three wrong. The 70–79 band adds
          13 supported and eight wrong. There are no lower scores in this
          fixture. Include every band at or above the selected threshold.
        </p>
        <p>
          At 80, use 35 supported, four wrong, and 39 reviewed. Multiply
          (35 − 4 × 4 − 39/6) minutes by 500/60 tickets to project about
          104 minutes per week before fixed oversight. The other two settings
          project +97 minutes at 90 and −83 minutes at 70.
        </p>
        <p>
          The interval estimates sampling uncertainty among suggestions for one
          fixed threshold if cases were independent and representative. These
          invented cases share examples across thresholds. The intervals cannot
          establish a production rate or rank two settings reliably.
        </p>
        <a href="https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm">
          NIST’s Wilson interval formula
        </a>
      </details>
      <h3>Decide what happens next</h3>
      <p>
        At 80, one additional supported suggestion among the same 39 would move
        the point estimate from 35/39 to 36/39, crossing 90%. At 90, the higher
        estimate rests on just 20 suggestions. Either threshold merits a fresh
        study. Choose the one that addresses the desk’s most consequential
        uncertainty, then explain what result would change your recommendation.
      </p>
      <p>
        <strong>Wait</strong> if access, staffing or the labeling rule is
        unresolved. Identify the owner and the specific evidence that would
        reopen the decision. <strong>Bounded shadow</strong> means an authorized
        reviewer checks hidden outputs while operators route tickets as usual.
        Freeze one threshold, the gate definitions and the sampling plan first.
        Choose a limited queue and window, an owner, and a stop condition.
      </p>
      <p>
        <strong>Supervised live</strong> means operators can see suggestions
        before deciding. First test the frozen policy on fresh representative
        tickets with independent labels. Compare the observed precision and
        coverage with the agreed targets. Inspect the precision interval to see
        which population rates remain plausible, then check access and fallback.
        Collect more cases if uncertainty would change the decision.
        Agree on exposure and rollback with the desk lead. If you tune after
        reading those results, use another untouched set for confirmation.
      </p>
    </section>
  );
}
