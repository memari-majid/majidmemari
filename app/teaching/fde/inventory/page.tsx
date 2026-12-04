import Link from "next/link";
import { base, courseMetadata } from "@/lib/fde-course";
import s from "../course.module.css";

export const metadata = courseMetadata(
  "Inventory reconciliation | FDE transfer exercise",
  "Use ten warehouse events to build and test a replay-safe inventory projection with Python and SQLite.",
  base + "/inventory",
);
export default function InventoryLab() {
  return (
    <article className={s.article}>
      <p className={s.meta}>
        Transfer exercise after lesson 5 · Allow 45–60 minutes
      </p>
      <h1>When the warehouse sends the same update twice</h1>
      <p>
        The retailer sees four units of item B. The warehouse says five. An
        operator asks if they should release the last unit for sale. Design the
        integration and the message the operator sees while the difference is
        investigated.
      </p>
      <p>
        Use Python 3.9+ with SQLite. Save the starter in a new folder. The ten
        synthetic arrivals are listed at the top of the file in delivery order.
        All writes in this exercise go to a local practice database.
      </p>
      <div className={s.links}>
        <a href={base + "/inventory_lab.py"} download>
          Download the inventory starter
        </a>
      </div>
      <h2>Agree on the write contract</h2>
      <p>
        The warehouse publishes absolute inventory snapshots. A producer gives
        each delivery a stable ID and each SKU a strictly increasing revision
        within that producer. Transport may retry a delivery or deliver it late.
        A retry of the same intent must leave the resulting stock level and the
        number of recorded receipts unchanged. An acknowledged delivery can
        still be resent when a network response is lost.
      </p>
      <p>
        Before coding, choose the identity of an operation and the ordering key
        for stock updates. Explain who investigates when an ID reappears with a
        different payload. A supplier’s revision numbers belong to that supplier
        and SKU. A revision gap can temporarily hide changes; an absolute
        snapshot can restore the latest balance. If the payload instead meant
        “subtract three,” which gaps would you have to recover first?
      </p>
      <h2>Prove where the starter fails</h2>
      <pre tabIndex={0} aria-label="Starter commands">
        <code>
          {
            "python3 inventory_lab.py --through 3\npython3 inventory_lab.py --through 7\npython3 inventory_lab.py"
          }
        </code>
      </pre>
      <ol>
        <li>
          At the third arrival, decide whether the warehouse projection should
          show the 14 units in revision 3 or the 17 units in revision 2. Use
          arrival four to explain why a final balance alone can hide a defect.
        </li>
        <li>
          At the seventh arrival, compare the two payloads for W5. Write the
          business consequence of accepting the second one. Predict how a retry
          after a client timeout should behave.
        </li>
        <li>
          Write your expected list of discrepancies at the final cutoff. Cover a
          mismatched count, a warehouse-only SKU, and a retailer-only SKU. How
          should the operator interpret an absent row?
        </li>
      </ol>
      <h2>Implement, replay, and reconcile</h2>
      <p>
        Replace <code>apply_event</code> and the reconciliation query in your
        copy. SQLite opens one transaction for each arrival. Put the receipt,
        stock update, and any exception record inside that transaction so a
        crash cannot leave an acknowledged update half applied. Decide when to
        advance the projection, record a late event, return the previous result,
        or quarantine a conflicting message.
      </p>
      <pre tabIndex={0} aria-label="Replay commands">
        <code>
          {
            "python3 inventory_lab.py --db my-trial.sqlite\npython3 inventory_lab.py --db my-trial.sqlite"
          }
        </code>
      </pre>
      <p>
        Start with a fresh database for each design. Save the outputs of both
        runs. Check that a repeated stream creates no new stock effects or
        duplicate exception records. For the final drill, keep the original W3
        delivery. The command below replays all ten arrivals and appends W3B as
        the eleventh. W3B reports the same warehouse, SKU A, revision 3, and 14
        units as W3. Only the delivery ID differs.
      </p>
      <pre tabIndex={0} aria-label="Reused revision drill command">
        <code>
          python3 inventory_lab.py --db my-trial.sqlite --reused-revision
        </code>
      </pre>
      <p>
        Compare receipts, balances, and exceptions before and after W3B. Which
        contract did the producer break, and what evidence should the operator
        retain? Repeat the drill to see what happens when W3B itself is retried.
      </p>
      <h2>Write the owner’s decision</h2>
      <p>
        Give the retail inventory owner a three-sentence status message. Include
        the affected SKU, both balances or missing-source status, the cutoff, a
        reversible action within the owner’s authority, and the evidence
        required to clear the exception. A correction to either source system
        requires its own owner and authorization.
      </p>
      <details>
        <summary>Compare your implementation and handoff</summary>
        <p>
          The model uses (producer, delivery ID) for replay detection and
          (producer, SKU, revision) for ordering. On the first run it applies
          seven snapshots, records one late snapshot, skips one exact duplicate,
          and quarantines the changed W5 payload. It retains eight accepted
          receipts and one exception. Replaying the stream leaves those counts
          and all three balances unchanged.
        </p>
        <p>
          The final warehouse balances are A 12, B 5, and C 4. The independent
          retailer count has A 12, B 4, and D 2. A union of keys followed by two
          left joins exposes B (5 versus 4), C (4 versus missing), and D
          (missing versus 2). Leave absence visible as missing. Ask which system
          owns the SKU and whether each extract covers the same cutoff.
        </p>
        <p>
          Example handoff: “At the end-of-window cutoff, B shows five units at
          the warehouse and four at the retailer. Please hold the disputed fifth
          unit from sale while the warehouse owner checks the W5 conflict and
          the retailer checks its count. Release it after both owners reconcile
          the difference and record the agreed adjustment.”
        </p>
        <p>
          Save the solution beside the starter and run{" "}
          <code>python3 inventory_solution.py --db reference.sqlite</code>{" "}
          twice. Then run{" "}
          <code>
            python3 inventory_solution.py --db reference.sqlite
            --reused-revision
          </code>
          . W3B is quarantined as a reused revision. The database still holds
          eight accepted receipts, with A at 12, B at 5, and C at 4. The
          original W5 exception and the new W3B exception each appear once,
          including after you run the drill again.
        </p>
        <a href={base + "/inventory_solution.py"} download>
          Download the worked implementation
        </a>
      </details>
      <h2>Take the design further</h2>
      <p>
        Switch the contract from absolute balances to deltas and describe your
        recovery after revision 2 goes missing. A production integration also
        needs a retention window for replay keys, a policy for messages arriving
        after that window, and an owner for reconciliation when a source is
        unavailable.
      </p>
      <div className={s.links}>
        <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">
          AWS on retry-safe APIs
        </a>
        <a href="https://sqlite.org/lang_upsert.html">
          SQLite UPSERT reference
        </a>
      </div>
      <nav className={s.pager} aria-label="Course navigation">
        <Link href={base + "/05"}>Return to the API lesson</Link>
        <Link href={base + "/06"}>Continue to prototyping</Link>
      </nav>
    </article>
  );
}
