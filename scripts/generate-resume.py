"""Generate a searchable one-page resume matching the portfolio's dark theme.

Requires reportlab and pypdf. Run from any directory with a Python environment
containing those packages. The --publish flag replaces the website PDF only
after the new candidate has passed structural checks.
"""
from argparse import ArgumentParser
from hashlib import sha256
from html import escape
from json import loads
from pathlib import Path
from shutil import copyfile

from pypdf import PdfReader
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parents[1]
DATA = loads((ROOT / "assets/resume/content.json").read_text(encoding="utf-8"))
FONTS = ROOT / "assets/resume/fonts"
for name, file in [("Mono", "JetBrainsMono-Bold.ttf"), ("Body", "SpaceGrotesk-Regular.ttf"), ("BodyBold", "SpaceGrotesk-Bold.ttf"), ("Brush", "CaveatBrush-Regular.ttf")]:
    pdfmetrics.registerFont(TTFont(name, str(FONTS / file)))
pdfmetrics.registerFontFamily("Body", normal="Body", bold="BodyBold", italic="Body", boldItalic="BodyBold")

W, H = A4
BG = colors.HexColor("#080808")
INK = colors.HexColor("#f1f1ef")
MUTED = colors.HexColor("#b9b9b9")
LINE = colors.HexColor("#555555")
MARGIN = 36
SIDE_X, SIDE_W, MAIN_X = 36, 148, 211
MAIN_W = W - MAIN_X - MARGIN


def generate(destination: Path):
    destination.parent.mkdir(parents=True, exist_ok=True)
    doc = canvas.Canvas(str(destination), pagesize=A4, pageCompression=1)
    doc.setTitle("Ye Thiha | Full-Stack Developer Resume")
    doc.setAuthor(DATA["full_name"])
    doc.setSubject("Software engineering student - selected projects and technical skills")
    doc.setCreator("Ye Thiha portfolio resume generator")
    doc.setFillColor(BG)
    doc.rect(0, 0, W, H, fill=1, stroke=0)

    def text(x, y, value, size=9, font="Body", color=INK):
        doc.setFillColor(color)
        doc.setFont(font, size)
        doc.drawString(x, y, value)

    def paragraph(value, x, y, width, size=9, leading=12, color=MUTED, font="Body"):
        style = ParagraphStyle("resume", fontName=font, fontSize=size, leading=leading, textColor=color, alignment=TA_LEFT, splitLongWords=False)
        block = Paragraph(escape(value), style)
        _, height = block.wrap(width, 1000)
        if y - height < 67:
            raise ValueError(f"Content overflows the one-page layout: {value[:60]}")
        block.drawOn(doc, x, y - height)
        return y - height

    def rule(x1, y, x2):
        doc.setStrokeColor(LINE)
        doc.setLineWidth(.5)
        doc.line(x1, y, x2, y)

    def pill(value, x, y, size=6.7):
        width = pdfmetrics.stringWidth(value, "Mono", size) + 15
        doc.setStrokeColor(LINE)
        doc.setLineWidth(.6)
        doc.roundRect(x, y - 4, width, 16, 8, stroke=1, fill=0)
        text(x + 7.5, y + .7, value, size, "Mono", MUTED)
        return width

    def link(label, url, x, y, size=8.1, font="Body", color=MUTED):
        text(x, y, label, size, font, color)
        width = pdfmetrics.stringWidth(label, font, size)
        doc.linkURL(url, (x, y - 2, x + width, y + size + 2), relative=0, thickness=0)
        return width

    def heading(value, x, y, width):
        text(x, y, value, 21, "Brush")
        rule(x, y - 7, x + width)
        return y - 22

    # Five narrow chapter strips echo the website without distracting from text.
    for i in range(5):
        x = W - MARGIN - 67 + i * 14
        doc.setFillColor(colors.HexColor(["#101010", "#181818", "#202020", "#151515", "#252525"][i]))
        doc.setStrokeColor(LINE)
        doc.setLineWidth(.4)
        doc.rect(x, H - 113, 10, 59, fill=1, stroke=1)
        doc.line(x, H - 95, x + 10, H - 79)

    pill("RESUME / PROLOGUE", MARGIN, H - 47)
    text(MARGIN, H - 87, DATA["name"], 31, "Mono")
    text(MARGIN, H - 109, DATA["title"], 8.2, "Mono", MUTED)
    text(MARGIN, H - 126, DATA["full_name"] + " / " + DATA["location"], 8.6, "Body", MUTED)
    link("ysurf.online", DATA["website"], MARGIN, H - 147)
    link(DATA["email"], "mailto:" + DATA["email"], 122, H - 147)
    link(DATA["phone"], "tel:+959765487538", 354, H - 147)
    link("github.com/Ye-Thihaa", DATA["github"], MARGIN, H - 163)
    link("linkedin.com/in/ye-thihaa", DATA["linkedin"], 198, H - 163)
    rule(MARGIN, H - 178, W - MARGIN)

    y = H - 205
    # Sidebar: concise, scannable facts from the previous resume and the site.
    sy = heading("Education", SIDE_X, y, SIDE_W)
    sy = paragraph(DATA["education"]["degree"], SIDE_X, sy, SIDE_W, 9, 12, INK, "BodyBold") - 7
    sy = paragraph(DATA["education"]["school"], SIDE_X, sy, SIDE_W, 8.8, 12) - 8
    text(SIDE_X, sy, DATA["education"]["period"], 8, "Mono", MUTED)
    text(SIDE_X, sy - 16, DATA["education"]["gpa"], 8.4, "BodyBold")
    sy -= 49
    sy = heading("Skills", SIDE_X, sy, SIDE_W)
    for group in DATA["skills"]:
        text(SIDE_X, sy, group["area"].upper(), 7.1, "Mono", MUTED)
        sy = paragraph(group["items"], SIDE_X, sy - 7, SIDE_W, 8.6, 11.6, INK) - 17
    sy = heading("Coursework", SIDE_X, sy + 1, SIDE_W)
    for course in DATA["coursework"]:
        sy = paragraph(course, SIDE_X, sy, SIDE_W, 8.1, 11.2) - 4
    sy = heading("Languages", SIDE_X, sy - 18, SIDE_W)
    for language in DATA["languages"]:
        sy = paragraph(language, SIDE_X, sy, SIDE_W, 8.4, 12) - 3
    # Vertical rail is the same thin outlined structure used across the site.
    doc.setStrokeColor(LINE)
    doc.setLineWidth(.5)
    doc.line(197, H - 198, 197, 73)

    my = heading("Profile", MAIN_X, y, MAIN_W)
    my = paragraph(DATA["profile"], MAIN_X, my, MAIN_W, 9, 12.2) - 25
    my = heading("Selected projects", MAIN_X, my, MAIN_W) - 1
    for index, project in enumerate(DATA["projects"]):
        width = pill(f"0{index + 1}", MAIN_X, my - 1, 6.6)
        text(MAIN_X + width + 9, my, project["title"], 11.2, "BodyBold")
        lx = MAIN_X + MAIN_W
        for item in reversed(project["links"]):
            tw = pdfmetrics.stringWidth(item["label"], "Mono", 6.5)
            lx -= tw
            link(item["label"], item["url"], lx, my + 1, 6.5, "Mono")
            lx -= 10
        my -= 15
        my = paragraph(project["context"], MAIN_X, my, MAIN_W, 7.3, 10) - 5
        for bullet in project["bullets"]:
            doc.setFillColor(MUTED)
            doc.circle(MAIN_X + 2, my - 5.5, 1, fill=1, stroke=0)
            my = paragraph(bullet, MAIN_X + 10, my, MAIN_W - 10, 8.7, 11.6) - 4
        my = paragraph(project["stack"], MAIN_X, my - 1, MAIN_W, 7.1, 9.8, MUTED, "Mono") - 17
    more = DATA["more_work"]
    if my < 94:
        raise ValueError(f"Insufficient space for additional work: y={my}")
    rule(MAIN_X, my + 5, MAIN_X + MAIN_W)
    link(more["title"], more["url"], MAIN_X, my - 9, 8.5, "BodyBold", INK)
    paragraph(more["description"], MAIN_X + 57, my - 1, MAIN_W - 57, 8.2, 11)

    rule(MARGIN, 53, W - MARGIN)
    text(MARGIN, 34, DATA["availability"], 7.5, "Mono", MUTED)
    text(W - 77, 34, "01 / 01", 6.8, "Mono", MUTED)
    doc.showPage()
    doc.save()
    reader = PdfReader(str(destination))
    assert len(reader.pages) == 1, "Expected a one-page resume"
    assert DATA["name"] in reader.pages[0].extract_text(), "Text extraction failed"
    assert "[TODO" not in reader.pages[0].extract_text(), "Unresolved resume placeholders"
    print(f"Generated {destination} ({destination.stat().st_size:,} bytes); sidebar y={sy:.1f}, main y={my:.1f}")


if __name__ == "__main__":
    parser = ArgumentParser()
    parser.add_argument("--publish", action="store_true")
    args = parser.parse_args()
    output = ROOT / "output/pdf/Ye-Thiha-Resume.pdf"
    generate(output)
    if args.publish:
        target = ROOT / "public/resume.pdf"
        copyfile(output, target)
        assert sha256(output.read_bytes()).digest() == sha256(target.read_bytes()).digest()
        print(f"Replaced website download: {target}")
