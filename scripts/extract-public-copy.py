"""Extract rendered text from a static Next.js page for a copy audit."""

from html.parser import HTMLParser
from pathlib import Path
import sys


class TextOnly(HTMLParser):
    def __init__(self):
        super().__init__()
        self.hidden = 0
        self.lines = []

    def handle_starttag(self, tag, attrs):
        if tag in {"script", "style"}:
            self.hidden += 1

    def handle_endtag(self, tag):
        if tag in {"script", "style"}:
            self.hidden -= 1

    def handle_data(self, data):
        value = " ".join(data.split())
        if not self.hidden and value:
            self.lines.append(value)


parser = TextOnly()
parser.feed(Path(sys.argv[1]).read_text(encoding="utf-8"))
Path(sys.argv[2]).write_text("\n".join(parser.lines) + "\n", encoding="utf-8")
