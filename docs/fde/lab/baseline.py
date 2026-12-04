"""First matching approved subject. This deliberately weak policy is fixed."""

from common import abstain, approved, first_match, propose, tokens


def suggest(text, runbooks):
    words = tokens(text)
    for book in approved(runbooks):
        subject = first_match(words, book["subjects"])
        if subject:
            return propose(book, f"Matched subject '{subject}'.")
    return abstain("No approved runbook subject matched.")
