import re
import unittest
from pathlib import Path


class DownloadTitlesTest(unittest.TestCase):
    def test_localized_pages_have_distinct_titles(self):
        downloads = Path(__file__).resolve().parents[1]
        titles = {}
        for locale in ("en", "pt", "fr", "es"):
            page = (downloads / locale / "index.html").read_text(encoding="utf-8")
            head = page.partition("</head>")[0]
            title = re.search(r"<title>\s*(.*?)\s*</title>", head)
            self.assertIsNotNone(title, f"{locale} has no page title")
            self.assertTrue(title[1], f"{locale} has an empty page title")
            titles[locale] = title[1].casefold()

        self.assertEqual(len(set(titles.values())), len(titles), titles)


if __name__ == "__main__":
    unittest.main()
