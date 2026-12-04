"""FDE transfer exercise. Run python3 inventory_lab.py --help for options."""
import argparse
import sqlite3
from contextlib import closing

# Each tuple is (producer, delivery ID, SKU, source revision, absolute units).
EVENTS = [
    ("WH", "W1", "A", 1, 20),
    ("WH", "W3", "A", 3, 14),
    ("WH", "W2", "A", 2, 17),
    ("WH", "W3", "A", 3, 14),
    ("WH", "W4", "B", 1, 8),
    ("WH", "W5", "B", 2, 6),
    ("WH", "W5", "B", 2, 9),
    ("WH", "W6", "A", 4, 12),
    ("WH", "W7", "C", 1, 4),
    ("WH", "W8", "B", 3, 5),
]
# Fictional retailer count at the agreed end-of-window cutoff.
RETAILER = [("A", 12), ("B", 4), ("D", 2)]
SCHEMA = """
CREATE TABLE IF NOT EXISTS receipts(
    producer TEXT, delivery TEXT, sku TEXT, revision INTEGER, units INTEGER,
    PRIMARY KEY(producer, delivery), UNIQUE(producer, sku, revision)
);
CREATE TABLE IF NOT EXISTS projection(
    producer TEXT, sku TEXT, revision INTEGER, units INTEGER,
    PRIMARY KEY(producer, sku)
);
CREATE TABLE IF NOT EXISTS exceptions(
    producer TEXT, delivery TEXT, sku TEXT, revision INTEGER, units INTEGER, reason TEXT,
    PRIMARY KEY(producer, delivery, sku, revision, units)
);
"""
# Starter query: compare its output with a hand count of every SKU in either system.
RECONCILE = """
SELECT p.sku, p.units, r.units
FROM projection AS p JOIN retailer AS r ON p.sku = r.sku
WHERE p.producer = 'WH' AND p.units <> r.units ORDER BY p.sku
"""


def apply_event(db, event):
    """Starter: replace last-arrival-wins with your own replay-safe policy."""
    producer, delivery, sku, revision, units = event
    db.execute(
        "INSERT OR REPLACE INTO projection VALUES (?, ?, ?, ?)",
        (producer, sku, revision, units),
    )
    return "overwrote"


def main(handler, reconcile_sql=RECONCILE):
    parser = argparse.ArgumentParser(description=__doc__)
    stream = parser.add_mutually_exclusive_group()
    stream.add_argument("--through", type=int, choices=range(1, len(EVENTS) + 1),
                        default=len(EVENTS), help="stop after this many original arrivals")
    stream.add_argument("--reused-revision", action="store_true",
                        help="keep all ten arrivals and append W3B for A revision 3")
    parser.add_argument("--db", default=":memory:", help="optional local SQLite file to replay across runs")
    args = parser.parse_args()
    arrivals = EVENTS[:args.through]
    if args.reused_revision:
        arrivals.append(("WH", "W3B", "A", 3, 14))
    with closing(sqlite3.connect(args.db)) as db:
        db.executescript(SCHEMA)
        for event in arrivals:
            with db:
                db.execute("BEGIN IMMEDIATE")
                outcome = handler(db, event)
            print(*event, outcome)
        print("Warehouse projection (SKU, revision, units):",
              db.execute("SELECT sku,revision,units FROM projection ORDER BY sku").fetchall())
        print("Receipts:", db.execute("SELECT COUNT(*) FROM receipts").fetchone()[0])
        print("Exceptions:", db.execute("SELECT delivery,reason FROM exceptions ORDER BY delivery").fetchall())
        if args.through == len(EVENTS):
            db.execute("CREATE TEMP TABLE retailer(sku TEXT PRIMARY KEY, units INTEGER)")
            db.executemany("INSERT INTO retailer VALUES (?,?)", RETAILER)
            print("Reconcile (SKU, warehouse, retailer):", db.execute(reconcile_sql).fetchall())


if __name__ == "__main__":
    main(apply_event)
