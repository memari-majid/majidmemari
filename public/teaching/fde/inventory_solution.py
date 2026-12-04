"""Worked solution. Save beside inventory_lab.py, then run with Python 3.9+."""
from inventory_lab import main


RECONCILE = """
WITH keys AS (
  SELECT sku FROM projection WHERE producer = 'WH'
  UNION SELECT sku FROM retailer
)
SELECT k.sku, p.units AS warehouse, r.units AS retailer
FROM keys AS k
LEFT JOIN projection AS p ON p.sku = k.sku AND p.producer = 'WH'
LEFT JOIN retailer AS r ON r.sku = k.sku
WHERE p.units IS NULL OR r.units IS NULL OR p.units <> r.units
ORDER BY k.sku
"""


def apply_event(db, event):
    producer, delivery, sku, revision, units = event
    prior = db.execute(
        "SELECT sku, revision, units FROM receipts WHERE producer=? AND delivery=?",
        (producer, delivery),
    ).fetchone()
    if prior == (sku, revision, units):
        return "duplicate"

    # The producer contract assigns exactly one delivery ID per SKU revision.
    prior_revision = db.execute(
        "SELECT delivery FROM receipts WHERE producer=? AND sku=? AND revision=?",
        (producer, sku, revision),
    ).fetchone()
    if prior is not None or prior_revision is not None:
        reason = "changed payload" if prior is not None else "reused revision"
        db.execute("INSERT OR IGNORE INTO exceptions VALUES (?,?,?,?,?,?)", (*event, reason))
        return "quarantined"

    db.execute("INSERT INTO receipts VALUES (?,?,?,?,?)", event)
    changed = db.execute(
        """INSERT INTO projection VALUES (?,?,?,?)
           ON CONFLICT(producer,sku) DO UPDATE SET
             revision=excluded.revision, units=excluded.units
           WHERE excluded.revision > projection.revision""",
        (producer, sku, revision, units),
    )
    return "applied" if changed.rowcount else "recorded late"


if __name__ == "__main__":
    main(apply_event, RECONCILE)
