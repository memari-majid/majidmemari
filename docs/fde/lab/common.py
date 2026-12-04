"""Policy primitives shared by the baseline, learner implementation and reference."""

import re


def tokens(text):
    """Normalize case and punctuation, and preserve whole-token boundaries."""
    return re.findall(r"[a-z0-9]+", text.casefold())


def first_match(words, phrases):
    for phrase in phrases:
        target = tokens(phrase)
        if target and any(words[i:i + len(target)] == target for i in range(len(words))):
            return phrase
    return None


def approved(runbooks):
    return [book for book in runbooks if book["status"] == "approved"]


def abstain(reason):
    return {"decision": "abstain", "queue": None, "citation": None, "reason": reason}


def propose(book, reason):
    return {
        "decision": "suggest",
        "queue": book["queue"],
        "citation": book["id"],
        "reason": reason,
    }
