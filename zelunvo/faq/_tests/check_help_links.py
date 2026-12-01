import unittest
from html.parser import HTMLParser
from pathlib import Path


ROOT = Path(__file__).resolve().parents[3]
LANGUAGES = {"pt": "pt-PT", "en": "en", "fr": "fr", "es": "es"}


class Page(HTMLParser):
    def __init__(self, route):
        super().__init__()
        self.lang = None
        self.main_links = {}
        self.in_main = False
        self.in_details = False
        self.link = None
        self.feed((ROOT / route.lstrip("/") / "index.html").read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "html":
            self.lang = attrs.get("lang")
        elif tag == "main":
            self.in_main = True
        elif tag == "details":
            self.in_details = True
        elif tag == "a" and self.in_main and not self.in_details:
            self.link = attrs.get("href")
            if self.link:
                self.main_links[self.link] = ""

    def handle_data(self, data):
        if self.link:
            self.main_links[self.link] += data

    def handle_endtag(self, tag):
        if tag == "main":
            self.in_main = False
        elif tag == "details":
            self.in_details = False
        elif tag == "a":
            self.link = None


class FAQHelpLinksTest(unittest.TestCase):
    def test_faq_has_visible_localized_guide_and_support_links(self):
        for locale, lang in LANGUAGES.items():
            with self.subTest(locale=locale):
                faq_route = f"/zelunvo/faq/{locale}/"
                guide_route = f"/zelunvo/guide/{locale}/"
                support_route = f"/zelunvo/support/{locale}/"
                faq = Page(faq_route)

                for route in (guide_route, support_route):
                    self.assertTrue(faq.main_links.get(route, "").strip(), route)
                    self.assertEqual(Page(route).lang, lang, route)

                support = Page(support_route)
                self.assertIn(faq_route, support.main_links)
                self.assertIn(f"/zelunvo/privacy/{locale}/", support.main_links)


if __name__ == "__main__":
    unittest.main()
