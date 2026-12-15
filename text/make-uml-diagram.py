"""Builds text/uml-domain-model.png — the UML class diagram of the project.

    python3 -m venv venv && ./venv/bin/pip install Pillow
    ./venv/bin/python text/make-uml-diagram.py

Everything in it comes from lib/types.ts, which is the file that mirrors the
planned Supabase tables. The stereotype over each class name is the table it
becomes; the two orange classes are the ones that only exist in the browser.
Keep this script and lib/types.ts in step: if a field moves, change both.
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parent / "uml-domain-model.png"

W, H = 2800, 1850
BLUE = (0x00, 0x65, 0xBD)
NAVY = (0x10, 0x23, 0x3A)
ORANGE = (0xC2, 0x56, 0x0B)
GREEN = (0x0B, 0x6E, 0x5B)
BG = (0xF3, 0xF6, 0xFA)
WHITE = (0xFF, 0xFF, 0xFF)
MUTED = (0x5B, 0x6B, 0x80)
LINE = (0x33, 0x45, 0x5C)

FACE = "/System/Library/Fonts/Avenir Next.ttc"
REGULAR, MEDIUM, DEMI, BOLD, ITALIC = 7, 5, 2, 0, 4


def font(size, index=REGULAR):
    return ImageFont.truetype(FACE, size, index=index)


image = Image.new("RGB", (W, H), BG)
draw = ImageDraw.Draw(image)

NAME, STEREO, ATTR, ROLE, MULT = font(31, BOLD), font(21, MEDIUM), font(23, REGULAR), font(21, MEDIUM), font(20, DEMI)
ROW = 34
HEAD = 96

boxes = {}


def klass(key, x, y, w, title, stereotype, attrs, accent=NAVY):
    """One UML class: header band with the stereotype and the name, then the
    attribute compartment."""
    h = HEAD + len(attrs) * ROW + 24
    draw.rectangle([x, y, x + w, y + h], fill=WHITE, outline=LINE, width=3)
    draw.rectangle([x, y, x + w, y + HEAD], fill=accent)
    draw.text((x + 22, y + 16), stereotype, font=STEREO, fill=(0xD8, 0xE4, 0xF2))
    draw.text((x + 22, y + 45), title, font=NAME, fill=WHITE)
    for index, attr in enumerate(attrs):
        draw.text((x + 22, y + HEAD + 14 + index * ROW), attr, font=ATTR, fill=NAVY)
    boxes[key] = (x, y, x + w, y + h)
    return boxes[key]


# --- title -------------------------------------------------------------------
draw.rounded_rectangle([110, 96, 118, 150], 4, fill=BLUE)
draw.text((140, 92), "momenTUM  ·  UML CLASS DIAGRAM", font=font(26, DEMI), fill=BLUE)
draw.text((110, 150), "Domain model — the whole project in one picture", font=font(62, BOLD), fill=NAVY)
draw.text(
    (110, 228),
    "Taken from lib/types.ts. The stereotype over each class is the Supabase table it becomes; orange classes exist only in the browser.",
    font=font(25),
    fill=MUTED,
)

# --- the classes -------------------------------------------------------------
CA, CB, CC, CD = 110, 850, 1590, 2330
COL = 620

klass("account", CA, 310, COL, "Account", "«users»", [
    "+ id: string",
    "+ email: string  {tum.de | mytum.de}",
    "+ displayName: string",
    "+ campus: Campus",
    "+ degreeProgram: string",
    "+ interests: string[]",
    "+ language: Lang",
    "+ calmMode: boolean",
    "+ openToBuddy: boolean",
    "+ verifiedAt: ISO date",
    "+ consentAt: ISO date",
])

klass("completion", CB, 310, COL, "Completion", "«quest_completions»", [
    "+ questId: string",
    "+ status: QuestStatus",
    "+ at: ISO timestamp",
])

klass("daily", CB, 680, COL, "DailyPick", "«browser only»", [
    "+ date: YYYY-MM-DD",
    "+ questId: string",
], accent=ORANGE)

klass("quest", CC, 310, COL, "Quest", "«quests»", [
    "+ id: string",
    "+ title: Text",
    "+ tip: Text",
    "+ norm: Text [0..1]",
    "+ type: QuestType",
    "+ difficulty: Difficulty",
    "+ xp: number",
])

klass("groupquest", CC, 730, COL, "GroupQuest", "«quests»", [
    "+ type: \"group\"",
    "+ when: Text",
    "+ where: Text",
    "+ addedBy: Text [0..1]",
])

klass("groupstate", CA, 1060, COL, "GroupState", "«browser only»", [
    "+ chatUrl: string [0..1]",
    "+ blocked: string[]",
    "+ lastActivityAt: ISO date",
    "+ leftAt: ISO date [0..1]",
], accent=ORANGE)

klass("group", CB, 1060, COL, "Group", "«groups»", [
    "+ id: string",
    "+ name: Text",
    "+ campus: Campus",
    "+ formedAt: ISO date",
    "/ week: number",
])

klass("member", CC, 1060, COL, "GroupMember", "«group_members»", [
    "+ id: string",
    "+ displayName: string",
    "+ about: Text",
    "+ interests: string[]",
])

klass("report", CB, 1400, COL, "Report", "«reports»", [
    "+ memberId: string",
    "+ reason: string",
    "+ at: ISO timestamp",
])

# --- the value types, as a sidebar ------------------------------------------
draw.text((CD, 318), "ATTRIBUTE TYPES", font=font(22, DEMI), fill=BLUE)
y = 360
for title, values in [
    ("Campus", ["Munich", "Garching", "Heilbronn", "Weihenstephan"]),
    ("QuestType", ["solo", "group"]),
    ("Difficulty", ["easy", "medium", "bold"]),
    ("QuestStatus", ["accepted", "completed", "skipped", "swapped"]),
    ("Lang", ["en", "de"]),
]:
    h = 78 + len(values) * 32
    draw.rectangle([CD, y, CD + 360, y + h], fill=WHITE, outline=LINE, width=3)
    draw.text((CD + 18, y + 12), "«enumeration»", font=font(19, MEDIUM), fill=MUTED)
    draw.text((CD + 18, y + 36), title, font=font(26, BOLD), fill=NAVY)
    for index, value in enumerate(values):
        draw.text((CD + 18, y + 74 + index * 32), value, font=font(22), fill=NAVY)
    y += h + 26

draw.rectangle([CD, y, CD + 360, y + 110], fill=WHITE, outline=LINE, width=3)
draw.text((CD + 18, y + 12), "«type»", font=font(19, MEDIUM), fill=MUTED)
draw.text((CD + 18, y + 36), "Text", font=font(26, BOLD), fill=NAVY)
draw.text((CD + 18, y + 72), "Record<Lang, string>", font=font(21), fill=NAVY)


# --- relationship drawing ----------------------------------------------------
def polyline(points, dash=False):
    for (x1, y1), (x2, y2) in zip(points, points[1:]):
        if not dash:
            draw.line([x1, y1, x2, y2], fill=LINE, width=3)
            continue
        length = max(abs(x2 - x1), abs(y2 - y1))
        steps = max(int(length / 22), 1)
        for step in range(0, steps, 2):
            a, b = step / steps, min((step + 1) / steps, 1)
            draw.line(
                [x1 + (x2 - x1) * a, y1 + (y2 - y1) * a, x1 + (x2 - x1) * b, y1 + (y2 - y1) * b],
                fill=LINE,
                width=3,
            )


def diamond(x, y, direction, size=15):
    """Filled diamond, drawn at the whole end of a composition."""
    dx, dy = direction
    draw.polygon(
        [
            (x, y),
            (x + dx * size - dy * size * 0.62, y + dy * size - dx * size * 0.62),
            (x + dx * size * 2, y + dy * size * 2),
            (x + dx * size + dy * size * 0.62, y + dy * size + dx * size * 0.62),
        ],
        fill=LINE,
    )


def triangle(x, y, direction, size=20):
    """Hollow triangle, drawn at the parent end of a generalization."""
    dx, dy = direction
    draw.polygon(
        [
            (x, y),
            (x + dx * size - dy * size * 0.8, y + dy * size - dx * size * 0.8),
            (x + dx * size + dy * size * 0.8, y + dy * size + dx * size * 0.8),
        ],
        fill=WHITE,
        outline=LINE,
        width=3,
    )


def arrow(x, y, direction, size=18):
    """Open arrow head, drawn at the target end of a dependency."""
    dx, dy = direction
    draw.line([x, y, x - dx * size - dy * size * 0.6, y - dy * size - dx * size * 0.6], fill=LINE, width=3)
    draw.line([x, y, x - dx * size + dy * size * 0.6, y - dy * size + dx * size * 0.6], fill=LINE, width=3)


def label(x, y, text, fnt=ROLE, color=MUTED, anchor="la"):
    draw.text((x, y), text, font=fnt, fill=color, anchor=anchor)


def edges(key):
    return boxes[key]


# Account 1 -- 0..* Completion  (one student, many quest rows)
ax = edges("account")
cx = edges("completion")
polyline([(ax[2], 400), (cx[0], 400)])
label(ax[2] + 12, 368, "1", MULT, LINE)
label(cx[0] - 12, 368, "0..*", MULT, LINE, anchor="ra")
label((ax[2] + cx[0]) / 2, 412, "records", anchor="ma")

# Completion * -- 1 Quest
qx = edges("quest")
polyline([(cx[2], 400), (qx[0], 400)])
label(cx[2] + 12, 368, "*", MULT, LINE)
label(qx[0] - 12, 368, "1", MULT, LINE, anchor="ra")
label((cx[2] + qx[0]) / 2, 412, "refers to", anchor="ma")

# Account 1 -- 0..1 DailyPick
dx = edges("daily")
polyline([(ax[2], 760), (dx[0], 760)])
label(ax[2] + 12, 728, "1", MULT, LINE)
label(dx[0] - 12, 728, "0..1", MULT, LINE, anchor="ra")
label(dx[0], cx[3] + 96, "one sidequest per day, swappable")

# DailyPick ..> Quest  (it stores a quest id, not a quest)
polyline([(dx[2], 760), (dx[2] + 60, 760), (dx[2] + 60, 450), (qx[0] - 6, 450)], dash=True)
arrow(qx[0], 450, (1, 0))
label(qx[0] + 10, qx[3] + 16, "«refers to»")

# GroupQuest --|> Quest
gq = edges("groupquest")
polyline([(1900, gq[1]), (1900, qx[3] + 20)])
triangle(1900, qx[3], (0, 1))

# Account 1 -- 0..1 GroupState
gs = edges("groupstate")
polyline([(420, ax[3]), (420, gs[1])])
label(432, ax[3] + 40, "1", MULT, LINE)
label(432, gs[1] - 70, "0..1", MULT, LINE)
label(444, ax[3] + 110, "is matched into")

# GroupState 0..1 -- 1 Group
gr = edges("group")
polyline([(gs[2], 1150), (gr[0], 1150)])
label(gs[2] + 12, 1118, "0..1", MULT, LINE)
label(gr[0] - 12, 1118, "1", MULT, LINE, anchor="ra")

# Group <>-- 4..6 GroupMember
gm = edges("member")
polyline([(gr[2], 1150), (gm[0], 1150)])
diamond(gr[2], 1150, (1, 0))
label(gm[0] - 12, 1118, "4..6", MULT, LINE, anchor="ra")
label((gr[2] + gm[0]) / 2 + 14, 1162, "has", anchor="ma")

# Group 1 -- 1 GroupQuest per week (derived from formedAt)
mid = (gq[3] + gr[1]) / 2
polyline([(1160, gr[1]), (1160, mid), (1990, mid), (1990, gq[3])])
label(1172, mid + 10, "1", MULT, LINE)
label(2002, mid + 10, "1 per week", MULT, LINE)

# GroupState <>-- 0..* Report
rp = edges("report")
polyline([(420, gs[3]), (420, 1500), (rp[0], 1500)])
diamond(420, gs[3], (0, 1))
label(rp[0] - 12, 1468, "0..*", MULT, LINE, anchor="ra")

# Report * -- 1 GroupMember  (a report is always about one member)
polyline([(rp[2], 1500), (rp[2] + 60, 1500), (rp[2] + 60, 1220), (gm[0], 1220)])
label(rp[2] + 12, 1462, "*", MULT, LINE)
label(gm[0] - 12, 1188, "1", MULT, LINE, anchor="ra")

# --- legend ------------------------------------------------------------------
LY = 1700
draw.rounded_rectangle([110, LY, W - 110, LY + 110], 20, fill=WHITE)
draw.text((150, LY + 18), "NOTATION", font=font(20, DEMI), fill=BLUE)
draw.text(
    (W - 150, LY + 18),
    "Browser today, Supabase later: of the classes above, only where they are stored changes.",
    font=font(21),
    fill=MUTED,
    anchor="ra",
)

LEGEND_Y = LY + 70
x = 150
legend_font = font(21)
for kind, meaning in [
    ("line", "association, read with the multiplicities at both ends"),
    ("composition", "composition: the part does not exist without the whole"),
    ("generalization", "generalization: a GroupQuest is a Quest with a time and a place"),
    ("dependency", "dependency: holds the id of a quest, not the quest itself"),
]:
    if kind == "line":
        draw.line([x, LEGEND_Y, x + 58, LEGEND_Y], fill=LINE, width=3)
    elif kind == "composition":
        diamond(x, LEGEND_Y, (1, 0), size=11)
        draw.line([x + 22, LEGEND_Y, x + 58, LEGEND_Y], fill=LINE, width=3)
    elif kind == "generalization":
        draw.line([x, LEGEND_Y, x + 36, LEGEND_Y], fill=LINE, width=3)
        triangle(x + 58, LEGEND_Y, (-1, 0), size=15)
    else:
        for seg in range(0, 54, 20):
            draw.line([x + seg, LEGEND_Y, x + seg + 11, LEGEND_Y], fill=LINE, width=3)
        arrow(x + 58, LEGEND_Y, (1, 0), size=12)
    draw.text((x + 76, LEGEND_Y - 13), meaning, font=legend_font, fill=NAVY)
    x += 76 + draw.textlength(meaning, font=legend_font) + 56

image.save(OUT)
print("wrote", OUT, image.size)
