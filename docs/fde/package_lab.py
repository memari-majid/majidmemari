"""Build the downloadable lab from the public source files."""
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

source = Path(__file__).resolve().parent / "lab"
target = source.parents[2] / "public/teaching/fde/service-desk-lab.zip"
target.parent.mkdir(parents=True, exist_ok=True)
with ZipFile(target, "w") as archive:
    for path in sorted(source.rglob("*")):
        if path.is_file() and path.suffix in {".py", ".md", ".json"}:
            name = "fde-service-desk/" + path.relative_to(source).as_posix()
            info = ZipInfo(name)
            info.external_attr = 0o644 << 16
            archive.writestr(info, path.read_bytes(), compress_type=ZIP_DEFLATED)
