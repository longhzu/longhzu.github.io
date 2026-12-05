import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from parse_results import parse_google


print(json.dumps(parse_google(), ensure_ascii=False, indent=2))
