"use client";

import { useState } from "react";
import s from "../course.module.css";

// Fixed synthetic review set. Confidence is a model score, not a calibrated probability.
const bands = [
  { min: 90, correct: 19, wrong: 1 },
  { min: 80, correct: 16, wrong: 3 },
  { min: 70, correct: 13, wrong: 8 },
];
export default function PilotReview() {
  const [threshold, setThreshold] = useState(80);
  const selected = bands.filter((band) => band.min >= threshold);
  const correct = selected.reduce((sum, b) => sum + b.correct, 0);
  const wrong = selected.reduce((sum, b) => sum + b.wrong, 0);
  const proposed = correct + wrong;
  return (
    <section className={s.panel}>
      <h2>Try the pilot decision</h2>
      <p>
        On a separate fictional review set of 60 tickets, a higher threshold
        sends more cases straight to the human reviewer. The draft pilot gate
        requires at least 90% correct among suggestions and suggestions on at
        least half of the tickets.
      </p>
      <label htmlFor="threshold">
        <strong>Minimum score for showing a suggestion</strong>
      </label>{" "}
      <select
        id="threshold"
        value={threshold}
        onChange={(e) => setThreshold(Number(e.target.value))}
      >
        {bands.map((b) => (
          <option key={b.min} value={b.min}>
            {b.min} / 100
          </option>
        ))}
      </select>
      <div aria-live="polite">
        <p>
          <strong>{proposed} suggestions</strong> · {correct} correct · {wrong}{" "}
          wrong · {60 - proposed} abstentions
        </p>
        <p>
          Suggestion precision {((100 * correct) / proposed).toFixed(1)}% ·
          coverage {((100 * proposed) / 60).toFixed(1)}%
        </p>
      </div>
      <details>
        <summary>Review the trade-off</summary>
        <p>
          At 90 the system meets the precision target but covers only 20 of 60
          tickets. At 80 it covers 39, with 35 correct. Precision is 89.7%, just
          below the gate. At 70, precision drops to 80%. None passes both gates.
          Keep the pilot in shadow mode, inspect errors by queue, and collect a
          fresh evaluation set before relaxing any threshold.
        </p>
      </details>
    </section>
  );
}
