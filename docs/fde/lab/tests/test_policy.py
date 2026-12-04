"""Run against the packaged policy, or select one with LAB_POLICY."""

import os
import unittest

from common import tokens
from lab import DATA, POLICIES, check_cases, check_challenges, get_policy, load, measure, passes, valid_shape


class PolicyTests(unittest.TestCase):
    def setUp(self):
        self.suggest = get_policy(os.environ.get("LAB_POLICY", "reference" if "reference" in POLICIES else "starter"))
        self.books = load("runbooks")

    def check_abstention(self, text):
        result = self.suggest(text, self.books)
        self.assertTrue(valid_shape(result))
        self.assertEqual("abstain", result["decision"])

    def test_approved_evidence_and_case_normalization(self):
        result = self.suggest("The PROJECTOR has NO-SIGNAL.", self.books)
        self.assertTrue(valid_shape(result))
        self.assertEqual(("Room Technology", "RB-ROOM"), (result["queue"], result["citation"]))

    def test_only_a_subject(self):
        self.check_abstention("Who owns the copier?")

    def test_two_matches_same_queue(self):
        self.check_abstention("Our team drive is unavailable and the meeting invite arrives twice.")

    def test_two_matches_different_queues(self):
        self.check_abstention("The projector flickers and the printer shows offline.")

    def test_no_longer_a_current_fault(self):
        self.check_abstention("The projector no longer flickers when the meeting starts.")

    def test_closed_incident(self):
        self.check_abstention("Last week the projector had no signal. The requester confirms it is fixed.")

    def test_booking_with_fault_words(self):
        self.check_abstention("Can I reserve the projector with a black screen in the booking preview?")

    def test_new_storage_request(self):
        self.check_abstention("The team drive is unavailable in the sample screenshot. I need a new shared folder.")

    def test_past_and_current_in_one_ticket(self):
        result = self.suggest("Last week the printer had a paper jam. The projector flickers today.", self.books)
        self.assertEqual(("Room Technology", "RB-ROOM"), (result["queue"], result["citation"]))

    def test_fault_started_yesterday_and_continues_today(self):
        text = "Since yesterday each meeting invitation still arrives twice."
        result = self.suggest(text, self.books)
        self.assertTrue(valid_shape(result))
        self.assertEqual(("suggest", "Collaboration", "RB-CAL"),
                         (result["decision"], result["queue"], result["citation"]))

    def test_ordinary_paraphrases(self):
        for text, source in [("Both printers are showing offline.", "RB-PRINT"),
                             ("Meeting invites are showing up twice.", "RB-CAL")]:
            with self.subTest(text=text):
                self.assertEqual(source, self.suggest(text, self.books)["citation"])

    def test_retired_source(self):
        self.check_abstention("The desk phone has no dial tone.")

    def test_missing_or_partial_subject(self):
        self.check_abstention("")
        self.check_abstention("The blueprint job has blank pages.")

    def test_source_withdrawal(self):
        for book in self.books:
            if book["id"] == "RB-ROOM":
                book["status"] = "withdrawn"
        self.check_abstention("The projector flickers.")


class EvaluatorTests(unittest.TestCase):
    def test_integrity_of_fixture_splits(self):
        dev = load("dev")
        holdout = load("holdout") if (DATA / "holdout.json").exists() else []
        rows = dev + holdout
        self.assertEqual(len(rows), len({row["id"] for row in rows}))
        self.assertEqual(len(rows), len({tuple(tokens(row["text"])) for row in rows}))
        approved = {book["id"]: book["queue"] for book in load("runbooks") if book["status"] == "approved"}
        for row in rows:
            if row["queue"] is None:
                self.assertIsNone(row["citation"])
            else:
                self.assertEqual(row["queue"], approved[row["citation"]])

    def test_challenges_require_three_distinct_original_tickets(self):
        dev = load("dev")
        with self.assertRaises(ValueError):
            check_challenges([], dev)
        with self.assertRaises(ValueError):
            check_challenges(dev[:3], dev)
        with self.assertRaises(ValueError):
            check_cases([dev[0], dev[0]], load("runbooks"))

    def test_no_suggestions_cannot_pass(self):
        metrics, _ = measure(lambda *_: {"decision": "abstain", "queue": None, "citation": None, "reason": "Hold"},
                             load("dev"), load("runbooks"))
        self.assertFalse(passes(metrics))

    def test_bad_source_and_malformed_output_fail(self):
        case = [{"id": "X", "text": "printer fault", "queue": "Print Support", "citation": "RB-PRINT"}]
        for response in [None, {"decision": "suggest", "queue": "Print Support", "citation": "RB-PHONE", "reason": "Claim"}]:
            metrics, errors = measure(lambda *_: response, case, load("runbooks"))
            self.assertEqual((0, 1), metrics["decision accuracy"])
            self.assertEqual(0, metrics["approved citations"][0])
            self.assertEqual(1, len(errors))
            self.assertFalse(passes(metrics))


if __name__ == "__main__":
    unittest.main()
