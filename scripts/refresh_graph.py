"""Build a private, code-only Graphify index for this repository."""
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
PACKAGE = "graphifyy==0.9.130"


def main():
    uvx = shutil.which("uvx")
    if not uvx:
        raise SystemExit("Install uv (which provides uvx), then rerun this script.")
    with tempfile.TemporaryDirectory(prefix="baroque-graphify-") as scratch:
        work = Path(scratch)
        # Copy only the reviewed first-party runtime files. Never scan the
        # working tree wholesale, or follow symlinks into other directories.
        source = work / "src"
        source.mkdir()
        src = ROOT / "src"
        if src.is_symlink() or src.resolve().parent != ROOT:
            raise SystemExit("Refusing to index a redirected src directory.")
        for item in src.iterdir():
            if not item.is_symlink() and item.is_file() and item.suffix in {".mjs", ".js", ".css", ".html"}:
                shutil.copyfile(item, source / item.name)
        result = work / "result"
        env = dict(os.environ, GRAPHIFY_NO_AUTO_REFRESH="1", UV_CACHE_DIR=str(work / "uv-cache"))
        subprocess.run(
            [uvx, "--from", PACKAGE, "graphify", "extract", str(source),
             "--code-only", "--out", str(result)],
            cwd=work, env=env, check=True,
        )
        graph = result / "graphify-out" / "graph.json"
        data = json.loads(graph.read_text(encoding="utf-8"))
        if not data.get("nodes"):
            raise SystemExit("Graphify returned no nodes; verify source and language support.")
        destination = Path(tempfile.mkdtemp(prefix="baroque-code-graph-"))
        shutil.copyfile(graph, destination / graph.name)
        print(f"Private graph: {destination / graph.name}")
        print(f"Nodes: {len(data['nodes'])}; links: {len(data.get('links', []))}")


if __name__ == "__main__":
    main()
