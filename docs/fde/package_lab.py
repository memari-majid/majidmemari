"""Build reproducible starter and post-freeze review downloads from the lab source."""

from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


SOURCE = Path(__file__).resolve().parent / "lab"
OUTPUT = SOURCE.parents[2] / "public/teaching/fde"
SHARED = ("lab.py", "common.py", "baseline.py", "tests/test_policy.py", "data/dev.json", "data/runbooks.json")


def package(filename, folder, files):
    with ZipFile(OUTPUT / filename, "w") as archive:
        for name in sorted(files):
            info = ZipInfo(folder + "/" + name)
            info.external_attr = 0o644 << 16
            archive.writestr(info, (SOURCE / name).read_bytes(), compress_type=ZIP_DEFLATED)


if __name__ == "__main__":
    OUTPUT.mkdir(parents=True, exist_ok=True)
    package("service-desk-lab.zip", "fde-service-desk", SHARED + (
        "README.md", "starter/__init__.py", "starter/assistant.py", "data/challenges.json",
    ))
    package("fde-review-kit.zip", "fde-review-kit", SHARED + (
        "REVIEW.md", "reference/__init__.py", "reference/assistant.py", "data/holdout.json",
    ))
