"""Check every public course overview from the Teaching directory on a running site."""
import argparse
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit
from urllib.request import Request, urlopen


class CoursePage(HTMLParser):
    def __init__(self):
        super().__init__()
        self.sections = []
        self.jumps = []
        self.course_links = []
        self.canonical = ""
        self.mains = 0
        self.titles = 0
        self.nav = ""
        self.ids = []
        self.source_links = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if tag == "a":
            href = attrs.get("href", "")
            host = urlsplit(href).hostname or ""
            if host == "github.com" or host.endswith((".github.com", ".githubusercontent.com")):
                self.source_links.append(href)
        if tag == "nav":
            self.nav = attrs.get("aria-label", "")
        if tag == "section" and attrs.get("id") in ("outcomes", "curriculum", "resources"):
            self.sections.append(attrs["id"])
        if tag == "main":
            self.mains += 1
        if tag == "h1":
            self.titles += 1
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonical = attrs.get("href", "")
        if tag == "a" and self.nav == "Teaching resources":
            self.course_links.append(attrs["href"])
        if tag == "a" and self.nav == "On this page":
            self.jumps.append(attrs["href"])

    def handle_endtag(self, tag):
        if tag == "nav":
            self.nav = ""


def read(url):
    page = CoursePage()
    request = Request(url, headers={"User-Agent": "CourseOverviewCheck/1.0"})
    with urlopen(request, timeout=20) as response:
        page.feed(response.read().decode("utf-8"))
    return page


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("origin", help="Local or deployed origin, e.g. http://localhost:3000")
    origin = parser.parse_args().origin
    courses = read(urljoin(origin, "/teaching")).course_links
    if not courses or len(courses) != len(set(courses)):
        raise SystemExit("The Teaching directory needs distinct overview links.")
    expected = ["outcomes", "curriculum", "resources"]
    for course in courses:
        page = read(urljoin(origin, course))
        if page.source_links:
            raise SystemExit(f"{course}: a public preview links to a source repository")
        if (page.mains, page.titles) != (1, 1):
            raise SystemExit(f"{course}: expected one main landmark and one page title")
        if urlsplit(page.canonical).path != course:
            raise SystemExit(f"{course}: canonical URL points elsewhere")
        if page.sections != expected or page.jumps != ["#" + value for value in expected]:
            raise SystemExit(f"{course}: overview sections or navigation differ from the template")
        if any(page.ids.count(section) != 1 for section in expected):
            raise SystemExit(f"{course}: expected one destination for each section link")
        print(f"PASS {course}")
    print(f"Verified {len(courses)} public overviews.")


if __name__ == "__main__":
    main()
