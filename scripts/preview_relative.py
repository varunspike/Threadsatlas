"""Make a copy of dist/ that works without a web server root (relative links),
for private previews such as a claude.ai artifact. Usage: python -I scripts/preview_relative.py <copy-of-dist>
Also renames _astro to assets (the artifact host reserves names starting with _)."""
import os, re, sys
root = sys.argv[1]
def fix_url(path, prefix):
    frag = ""
    if "#" in path:
        path, frag = path.split("#", 1); frag = "#" + frag
    if "?" in path:
        path, query = path.split("?", 1); frag = "?" + query + frag
    if path == "" or path.endswith("/"):
        path += "index.html"
    return prefix + path + frag
for dp, _, fs in os.walk(root):
    for f in fs:
        p = os.path.join(dp, f)
        rel = os.path.relpath(p, root)
        if f.endswith(".html"):
            depth = rel.count("/")
            prefix = "../" * depth
            s = open(p, encoding="utf-8").read()
            s = re.sub(r'(href|src)="/(?!/)([^"]*)"', lambda m: f'{m.group(1)}="{fix_url(m.group(2), prefix)}"', s)
            s = s.replace("`/threads/${", "`" + prefix + "threads/${").replace("}/`", "}/index.html`")
            s = s.replace("`/showcase/${", "`" + prefix + "showcase/${").replace("}/#dnm`", "}/index.html#dnm`")
            if rel == "index.html":
                # The preview host wraps the main page in its own document skeleton.
                s = re.sub(r"<!DOCTYPE html>|<!doctype html>", "", s)
                s = re.sub(r"</?(html|body)[^>]*>", "", s)
                s = re.sub(r"</?head>", "", s)
            open(p, "w", encoding="utf-8").write(s)
        elif f.endswith(".js") and ("_astro" in rel or "assets" in rel):
            # page scripts (gauge, showcase) run on pages one folder deep
            s = open(p, encoding="utf-8").read()
            s = s.replace("`/showcase/${", "`../showcase/${").replace("`/threads/${", "`../threads/${")
            s = s.replace("}/`", "}/index.html`").replace("}/#dnm`", "}/index.html#dnm`")
            s = s.replace('href="/threads/${', 'href="../threads/${').replace('}/#dnm"', '}/index.html#dnm"')
            open(p, "w", encoding="utf-8").write(s)
        elif f.endswith(".css"):
            s = open(p, encoding="utf-8").read()
            s = s.replace("url(/_astro/", "url(")
            open(p, "w", encoding="utf-8").write(s)
# rename _astro -> assets
src = os.path.join(root, "_astro")
if os.path.isdir(src):
    os.rename(src, os.path.join(root, "assets"))
    for dp, _, fs in os.walk(root):
        for f in fs:
            if f.endswith(".html"):
                p = os.path.join(dp, f)
                s = open(p, encoding="utf-8").read().replace("_astro/", "assets/")
                open(p, "w", encoding="utf-8").write(s)
