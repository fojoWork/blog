import json
import subprocess
import sys
from pathlib import Path

ProjRoot = Path(__file__).resolve().parent.parent
BlogDir = ProjRoot / "blogs"
JsonPath = ProjRoot / "blogs.json"

if len(sys.argv) < 3:
    print("\nCommand requires 2 arguments: python3 AddBlog.py <name> <filepath>\n")
    sys.exit(1)

blog_name = sys.argv[1]
source_path = Path(sys.argv[2])
dest_path = BlogDir / source_path.name

BlogDir.mkdir(parents=True, exist_ok=True)

try:
    subprocess.run(["mv", str(source_path), str(dest_path)], check=True)
except subprocess.CalledProcessError as move_err:
    print(f"!Move Error: {move_err}")
    sys.exit(1)

try:
    if JsonPath.exists():
        with JsonPath.open("r", encoding="utf-8") as file:
            data = json.load(file)
    else:
        data = {}

    data[blog_name] = f"blogs/{source_path.name}"

    with JsonPath.open("w", encoding="utf-8") as file:
        json.dump(data, file, indent=2)

    print("Blog uploaded smoothly\n")
except (OSError, json.JSONDecodeError) as file_err:
    print(f"Failed to update blogs.json: {file_err}")
