import unittest
from html.parser import HTMLParser
from pathlib import Path


class HeadDescriptions(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_head = False
        self.descriptions = []

    def handle_starttag(self, tag, attrs):
        if tag == "head":
            self.in_head = True
        if self.in_head and tag == "meta":
            attributes = dict(attrs)
            if attributes.get("name", "").lower() == "description":
                self.descriptions.append(attributes.get("content", "").strip())

    def handle_endtag(self, tag):
        if tag == "head":
            self.in_head = False


class LearnDescriptionsTest(unittest.TestCase):
    def test_each_locale_has_one_unique_description_in_the_head(self):
        learn = Path(__file__).resolve().parents[1]
        descriptions = set()
        for locale in ("en", "pt", "fr", "es"):
            with self.subTest(locale=locale):
                page = HeadDescriptions()
                page.feed((learn / locale / "index.html").read_text(encoding="utf-8"))
                self.assertEqual(len(page.descriptions), 1)
                description = page.descriptions[0].casefold()
                self.assertTrue(description)
                self.assertNotIn(description, descriptions)
                descriptions.add(description)


if __name__ == "__main__":
    unittest.main()
