"""Validate every file in threads/ against schema/thread.schema.yaml.
Usage:  pip install pyyaml jsonschema  &&  python validate.py
"""
import glob, os, sys
import yaml
from jsonschema import Draft202012Validator

schema = yaml.safe_load(open("schema/thread.schema.yaml"))
Draft202012Validator.check_schema(schema)
validator = Draft202012Validator(schema)

failed = 0
for path in sorted(glob.glob("threads/*.yaml")):
    data = yaml.safe_load(open(path))
    errors = sorted(validator.iter_errors(data), key=lambda e: list(e.path))
    slug = data.get("core", {}).get("slug")
    if slug != os.path.splitext(os.path.basename(path))[0]:
        errors.append(type("E", (), {"path": ["core", "slug"], "message": "slug must match file name"})())
    if errors:
        failed += 1
        print(f"FAIL {path}")
        for e in errors:
            print("   ", "/".join(map(str, e.path)) or "(root)", "-", e.message)
    else:
        print(f"ok   {path}")
# roadmap.yaml: planned threads must use a known family and not already have a page.
families = set(schema["$defs"]["core"]["properties"]["family"]["enum"])
names = {yaml.safe_load(open(p))["core"]["name"].split(" (")[0].lower() for p in glob.glob("threads/*.yaml")}
for item in (yaml.safe_load(open("roadmap.yaml")) or {}).get("planned", []):
    if item.get("family") not in families:
        failed += 1
        print(f"FAIL roadmap.yaml: {item.get('name')} has unknown family {item.get('family')}")
    elif item.get("name", "").lower() in names:
        failed += 1
        print(f"FAIL roadmap.yaml: {item['name']} already has a page; remove it from the roadmap")
print("ok   roadmap.yaml" if not failed else "")

# industries.yaml: every thread must be a page slug or a planned name from the roadmap.
slugs = {os.path.splitext(os.path.basename(p))[0] for p in glob.glob("threads/*.yaml")}
planned_names = {i["name"] for i in (yaml.safe_load(open("roadmap.yaml")) or {}).get("planned", [])}
before = failed
for ind in (yaml.safe_load(open("industries.yaml")) or {}).get("industries", []):
    for t in ind.get("threads", []):
        if t not in slugs and t not in planned_names:
            failed += 1
            print(f"FAIL industries.yaml: {ind['id']} lists '{t}', which is neither a page nor in roadmap.yaml")
if failed == before:
    print("ok   industries.yaml")
sys.exit(1 if failed else 0)
