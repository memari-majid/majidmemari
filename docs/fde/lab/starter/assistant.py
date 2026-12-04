"""Edit this policy. An analyst owns every routing decision."""

from baseline import suggest as baseline_suggest


def suggest(text, runbooks):
    """Return a supported queue and citation, or a reason for manual review."""
    return baseline_suggest(text, runbooks)
