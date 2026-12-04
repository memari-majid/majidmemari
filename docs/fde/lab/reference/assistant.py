"""A conservative hand-written policy for this small service desk vocabulary."""

import re

from common import abstain, approved, first_match, propose, tokens


# A resolved incident and a negated symptom cannot support a current fault.
RESOLVED = ("no longer", "does not flicker", "is fixed", "was fixed", "is resolved")
HISTORICAL = ("last week", "used to", "yesterday")


def current_clauses(text):
    for clause in re.split(r"[.!?;\n]|\bbut\b", text, flags=re.IGNORECASE):
        words = tokens(clause)
        if first_match(words, RESOLVED):
            continue
        if first_match(words, HISTORICAL) and "still" not in words:
            continue
        if words:
            yield words


def suggest(text, runbooks):
    ticket = tokens(text)
    clauses = list(current_clauses(text))
    matches = []
    for book in approved(runbooks):
        for clause in clauses:
            subject = first_match(clause, book["subjects"])
            symptom = first_match(clause, book["symptoms"])
            if subject and symptom:
                excluded = first_match(ticket, book["excluded_intents"])
                if excluded:
                    return abstain(f"The request may be outside {book['id']} scope ('{excluded}').")
                matches.append((book, subject, symptom))
                break

    if not matches:
        return abstain("The available text does not establish a current fault covered by an approved runbook.")
    if len(matches) > 1:
        return abstain("Multiple approved runbooks matched. A reviewer must separate the issues.")

    book, subject, symptom = matches[0]
    return propose(book, f"Matched subject '{subject}' and symptom '{symptom}'.")
