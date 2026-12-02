import pathlib
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
from xml.etree import ElementTree
root = pathlib.Path(__file__).resolve().parents[1]
errors = []
class Page(HTMLParser):
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for key in ("href", "src"):
            value = attrs.get(key, "")
            if not value or value.startswith(("#", "data:", "mailto:", "tel:")):
                continue
            url = urlsplit(value)
            if url.scheme or url.netloc:
                if url.hostname != "pronuvix.github.io" or url.scheme not in ("", "http", "https"):
                    continue
                target = root / unquote(url.path).lstrip("/")
            else:
                target = root / unquote(url.path).lstrip("/") if url.path.startswith("/") else self.path.parent / unquote(url.path)
            if target.is_dir():
                target /= "index.html"
            if not target.is_file():
                errors.append(f"{self.path.relative_to(root)}: missing {value}")
for path in root.rglob("*.html"):
    parser = Page()
    parser.path = path
    parser.feed(path.read_text(encoding="utf-8"))
ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9", "x": "http://www.w3.org/1999/xhtml"}
sitemap = ElementTree.parse(root / "sitemap.xml")
for entry in sitemap.findall("s:url", ns):
    urls = [entry.findtext("s:loc", default="", namespaces=ns)]
    urls.extend(link.get("href", "") for link in entry.findall("x:link", ns))
    for value in urls:
        url = urlsplit(value)
        target = root / unquote(url.path).lstrip("/")
        if target.is_dir():
            target /= "index.html"
        if url.scheme != "https" or url.netloc != "pronuvix.github.io" or not target.is_file():
            errors.append(f"sitemap.xml: invalid or missing target {value}")
# Every localized sitemap entry must publish the same alternate set as its peers.
alternate_sets = {}
for entry in sitemap.findall("s:url", ns):
    loc = entry.findtext("s:loc", default="", namespaces=ns)
    links = entry.findall("x:link", ns)
    alternates = {link.get("hreflang"): link.get("href") for link in links}
    if loc in alternate_sets:
        errors.append(f"sitemap.xml: duplicate location {loc}")
    if len(alternates) != len(links):
        errors.append(f"sitemap.xml: duplicate hreflang at {loc}")
    alternate_sets[loc] = alternates
for loc, alternates in alternate_sets.items():
    if not alternates:
        continue
    if set(alternates) != {"en", "pt-PT", "fr", "es", "x-default"}:
        errors.append(f"sitemap.xml: incomplete hreflang set at {loc}")
    if loc not in alternates.values():
        errors.append(f"sitemap.xml: missing self-reference at {loc}")
    for target in alternates.values():
        if alternate_sets.get(target) != alternates:
            errors.append(f"sitemap.xml: non-reciprocal hreflang {loc} -> {target}")
if errors:
    raise SystemExit("\n".join(errors))
print("Local HTML links, assets and sitemap targets verified.")
