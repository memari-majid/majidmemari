"""Reference implementation for comparing evidence and abstention behavior."""

from common import abstain, approved, first_match, propose, tokens


def suggest(text, runbooks):
    words = tokens(text)
    matches = []
    for book in approved(runbooks):
        subject = first_match(words, book["subjects"])
        symptom = first_match(words, book["symptoms"])
        if subject and symptom:
            matches.append((book, subject, symptom))

    if not matches:
        return abstain("No approved runbook matched both a subject and a symptom.")
    if len(matches) > 1:
        return abstain("Multiple approved runbooks matched. A reviewer must separate the issues.")

    book, subject, symptom = matches[0]
    return propose(book, f"Matched subject '{subject}' and symptom '{symptom}'.")
