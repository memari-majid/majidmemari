"use client";

import { useState } from "react";

const settings = [
  { label: "Suggest only the strongest matches", suggestions: 20, supported: 19 },
  { label: "Suggest strong and moderate matches", suggestions: 39, supported: 35 },
];

export function PilotDemo() {
  const [selected, setSelected] = useState(0);
  const { suggestions, supported } = settings[selected];
  return (
    <div id="demo" className="scroll-mt-24 space-y-3 border-l-2 border-teal-700 pl-4">
      <h3>Would you show this suggestion to an operator?</h3>
      <p>In this fictional service desk, an assistant suggests a queue for incoming tickets. A reviewer checks the proposed queue against the routing guide. Choose how often the assistant should speak up.</p>
      <fieldset className="space-y-1">
        <legend className="font-semibold">When should the assistant suggest a queue?</legend>
        {settings.map(({ label }, index) => (
          <label key={label} className="flex min-h-11 cursor-pointer items-center gap-3">
            <input type="radio" name="suggestion-setting" checked={selected === index} onChange={() => setSelected(index)} />
            {label}
          </label>
        ))}
      </fieldset>
      <p aria-live="polite" aria-atomic="true" className="rounded bg-teal-50 p-3">
        The assistant suggested a queue on <strong>{suggestions} of 60 tickets</strong>. The reviewer
        supported {supported} suggestions and rejected {suggestions - supported}. The other {60 - suggestions} tickets stayed with the operator.
      </p>
      <p>Which setting would you pilot if a wrong queue delayed a customer by a day? The extra tickets covered and the cost of each mistake both matter.</p>
    </div>
  );
}
