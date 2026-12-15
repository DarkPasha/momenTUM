"""Builds text/implementation-status.png — one graphic for the status round.

    python3 -m venv venv && ./venv/bin/pip install Pillow
    ./venv/bin/python text/make-status-graphic.py

2400 x 1350 px (16:9, sharp on a beamer and on a slide at 2x). Colors are the
ones from app/globals.css, so the graphic matches the app and the deck.
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parent / "implementation-status.png"

W, H = 2400, 1350
MARGIN = 110

BLUE = (0x00, 0x65, 0xBD)
NAVY = (0x10, 0x23, 0x3A)
ORANGE = (0xC2, 0x56, 0x0B)
GREEN = (0x0B, 0x6E, 0x5B)
BG = (0xF3, 0xF6, 0xFA)
WHITE = (0xFF, 0xFF, 0xFF)
MUTED = (0x5B, 0x6B, 0x80)
PALE = (0xC8, 0xD6, 0xE8)

FACE = "/System/Library/Fonts/Avenir Next.ttc"
REGULAR, MEDIUM, DEMI, BOLD = 7, 5, 2, 0


def font(size, index=REGULAR):
    return ImageFont.truetype(FACE, size, index=index)


image = Image.new("RGB", (W, H), BG)
draw = ImageDraw.Draw(image)


def wrap(text, fnt, width):
    lines, line = [], ""
    for word in text.split():
        probe = f"{line} {word}".strip()
        if draw.textlength(probe, font=fnt) <= width or not line:
            line = probe
        else:
            lines.append(line)
            line = word
    if line:
        lines.append(line)
    return lines


# --- header ------------------------------------------------------------------
draw.rounded_rectangle([MARGIN, 104, MARGIN + 8, 150], 4, fill=BLUE)
draw.text((MARGIN + 30, 102), "momenTUM  ·  IMPLEMENTATION STATUS", font=font(28, DEMI), fill=BLUE)
draw.text((MARGIN, 168), "A running website, not a mockup", font=font(76, BOLD), fill=NAVY)
draw.text(
    (MARGIN, 272),
    "No Figma, no dummy database: the design system lives in code and the data shapes are already the planned tables.",
    font=font(30, REGULAR),
    fill=MUTED,
)

# --- three columns -----------------------------------------------------------
COLUMNS = [
    (
        GREEN,
        "BUILT",
        [
            "Design system in code — TUM blue, badges, mobile first at 390px",
            "Nine screens: landing, sign-in, onboarding, today, quests, group, profile, support, privacy",
            "English and German, every string and every quest text",
            "A quest stream that never runs out, three difficulties, none locked",
            "Deployed on Vercel at momentumvercel — every push rebuilds",
            "Installable to the home screen, the PWA manifest is in place",
        ],
    ),
    (
        BLUE,
        "WORKS WITHOUT A BACKEND",
        [
            "TUM address check and the consent gate before anything is stored",
            "Six digit code printed on screen instead of mailed",
            "Group matching by campus and shared interests, 4 to 6 members",
            "Block, report, leave, re-match, and the inactive-group case",
            "Progress per account in the browser — one file touches storage",
            "Calm mode, anonymous quest log export, delete account",
        ],
    ),
    (
        ORANGE,
        "NOT BUILT YET",
        [
            "Supabase: auth, Postgres, Row Level Security",
            "A mail server, so the code becomes one magic link",
            "A moderation inbox for reports — today they stay on the device",
            "Counseling links, verified by hand before we show them",
            "Student councils adding their own campus events",
            "Accounts across devices — today progress lives in one browser",
        ],
    ),
]

GAP = 40
CARD_W = (W - 2 * MARGIN - 2 * GAP) // 3
CARD_TOP = 370
BAND = 96
LINE, ITEM_GAP = 38, 24

# The cards are as tall as the longest column needs, so no card ends in a
# block of empty white.
body = font(26, REGULAR)
wrapped = [[wrap(item, body, CARD_W - 110) for item in items] for _, _, items in COLUMNS]
CARD_H = BAND + 44 + max(
    sum(len(lines) * LINE + ITEM_GAP for lines in column) for column in wrapped
) - ITEM_GAP + 44

for index, (accent, label, items) in enumerate(COLUMNS):
    x = MARGIN + (CARD_W + GAP) * index
    draw.rounded_rectangle([x, CARD_TOP, x + CARD_W, CARD_TOP + CARD_H], 26, fill=WHITE)
    draw.rounded_rectangle([x, CARD_TOP, x + CARD_W, CARD_TOP + BAND + 26], 26, fill=accent)
    draw.rectangle([x, CARD_TOP + BAND - 10, x + CARD_W, CARD_TOP + BAND], fill=accent)
    draw.rectangle([x, CARD_TOP + BAND, x + CARD_W, CARD_TOP + BAND + 26], fill=WHITE)
    draw.text((x + 34, CARD_TOP + 30), label, font=font(27, BOLD), fill=WHITE)

    y = CARD_TOP + BAND + 44
    for lines in wrapped[index]:
        draw.ellipse([x + 36, y + 13, x + 50, y + 27], fill=accent)
        for line_index, line in enumerate(lines):
            draw.text((x + 68, y + line_index * LINE), line, font=body, fill=NAVY)
        y += len(lines) * LINE + ITEM_GAP

# --- footer ------------------------------------------------------------------
FOOT = CARD_TOP + CARD_H + 60
draw.rounded_rectangle([MARGIN, FOOT, W - MARGIN, FOOT + 112], 22, fill=NAVY)
draw.text(
    (MARGIN + 40, FOOT + 26),
    "Frontend complete · backend planned · ready to run Wizard of Oz",
    font=font(32, DEMI),
    fill=WHITE,
)
tail = "Nothing on screen is a real student yet."
draw.text(
    (W - MARGIN - 40 - draw.textlength(tail, font=font(28, REGULAR)), FOOT + 31),
    tail,
    font=font(28, REGULAR),
    fill=PALE,
)

image.save(OUT)
print("wrote", OUT, image.size)
