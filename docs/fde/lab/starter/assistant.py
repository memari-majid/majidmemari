"""Learner-owned policy. Replace this working baseline during the exercise."""

from baseline import suggest as baseline_suggest


def suggest(text, runbooks):
    # Keep this function signature and the four output fields from common.py.
    # 1. Normalize text once and examine approved runbooks.
    # 2. Match one subject AND one symptom in the same runbook.
    # 3. Suggest only when exactly one runbook qualifies. Otherwise abstain.
    return baseline_suggest(text, runbooks)
