"""Builds text/momenTUM-demo-intro.pptx from the slide text in
text/momenTUM-demo-intro.md.

The deck is generated instead of hand-drawn so the wording stays reviewable in
git and the project colors stay exactly the ones from app/globals.css.

    python3 -m venv venv && ./venv/bin/pip install python-pptx
    ./venv/bin/python text/make-intro-deck.py
"""

from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.util import Emu, Inches, Pt

# --- The project palette (same values as app/globals.css) --------------------
BLUE = RGBColor(0x00, 0x65, 0xBD)      # group quests, primary
NAVY = RGBColor(0x10, 0x23, 0x3A)      # text, momentum card
ORANGE = RGBColor(0xC2, 0x56, 0x0B)    # solo sidequests
GREEN = RGBColor(0x0B, 0x6E, 0x5B)     # easy badge
BG = RGBColor(0xF3, 0xF6, 0xFA)        # light background
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
MUTED = RGBColor(0x5B, 0x6B, 0x80)

FONT = "Abadi"  # the font of our earlier course deck; Plus Jakarta Sans is not installed
OUT = Path(__file__).resolve().parent / "momenTUM-demo-intro.pptx"

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
BLANK = prs.slide_layouts[6]

MARGIN = Inches(0.85)
WIDTH = prs.slide_width - 2 * MARGIN


def rect(slide, left, top, width, height, fill, line=None):
    from pptx.enum.shapes import MSO_SHAPE

    shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
    shape.adjustments[0] = 0.06
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill
    if line is None:
        shape.line.fill.background()
    else:
        shape.line.color.rgb = line
        shape.line.width = Pt(1)
    shape.shadow.inherit = False
    return shape


def textbox(slide, left, top, width, height):
    box = slide.shapes.add_textbox(left, top, width, height)
    frame = box.text_frame
    frame.word_wrap = True
    frame.margin_left = frame.margin_right = Emu(0)
    frame.margin_top = frame.margin_bottom = Emu(0)
    return frame


def write(frame, lines, first=True):
    """lines: (text, size, color, bold, space_before) or (runs, ...) with runs
    as a list of (text, bold) pairs."""
    for text, size, color, bold, space in lines:
        para = frame.paragraphs[0] if first else frame.add_paragraph()
        first = False
        para.space_before = Pt(space)
        para.line_spacing = 1.15
        runs = text if isinstance(text, list) else [(text, bold)]
        for content, run_bold in runs:
            run = para.add_run()
            run.text = content
            run.font.name = FONT
            run.font.size = Pt(size)
            run.font.color.rgb = color
            run.font.bold = run_bold
    return frame


def canvas(slide, color=BG):
    bg = slide.background.fill
    bg.solid()
    bg.fore_color.rgb = color


def content_slide(title, kicker=None):
    slide = prs.slides.add_slide(BLANK)
    canvas(slide)
    frame = textbox(slide, MARGIN, Inches(0.6), WIDTH, Inches(1.0))
    lines = []
    if kicker:
        lines.append((kicker.upper(), 12, BLUE, True, 0))
    lines.append((title, 30, NAVY, True, 2 if kicker else 0))
    write(frame, lines)
    # thin accent rule under the title
    rule = rect(slide, MARGIN, Inches(1.62), Inches(1.5), Pt(3), BLUE)
    rule.adjustments[0] = 0
    return slide


def bullet_slide(title, bullets, kicker=None, note=None, size=20):
    slide = content_slide(title, kicker)
    frame = textbox(slide, MARGIN, Inches(2.1), WIDTH, Inches(4.0))
    lines = []
    for index, bullet in enumerate(bullets):
        runs = bullet if isinstance(bullet, list) else [(bullet, False)]
        lines.append(([("•  ", False)] + runs, size, NAVY, False, 0 if index == 0 else 14))
    write(frame, lines)
    if note:
        foot = textbox(slide, MARGIN, Inches(6.3), WIDTH, Inches(0.8))
        write(foot, [(note, 13, MUTED, False, 0)])
    return slide


# --- 1. Title ----------------------------------------------------------------
slide = prs.slides.add_slide(BLANK)
canvas(slide, NAVY)
frame = textbox(slide, MARGIN, Inches(2.15), WIDTH, Inches(3.0))
write(
    frame,
    [
        ("momenTUM", 66, WHITE, True, 0),
        ("The first weeks decide whether you build momentum or lose it.", 24, RGBColor(0xC8, 0xD6, 0xE8), False, 16),
    ],
)
bar = rect(slide, MARGIN, Inches(4.5), Inches(1.1), Pt(5), ORANGE)
bar.adjustments[0] = 0
frame = textbox(slide, MARGIN, Inches(5.1), WIDTH, Inches(1.4))
write(
    frame,
    [
        ("Human-Centered AI Design, WiSe 2026/27  ·  Prototype demo", 16, WHITE, False, 0),
        ("A student project. Not an official TUM product.", 14, RGBColor(0x8F, 0xA6, 0xC2), False, 8),
    ],
)

# --- 2. The problem ----------------------------------------------------------
bullet_slide(
    "Starting at university is when it hurts most",
    [
        "Loneliness hits hardest at the start, because there is no network yet.",
        "Mental strain in the first weeks is common, not an exception.",
        "Students skip things they want to do because they would have to go alone.",
    ],
    kicker="The problem",
    note="Sources: Sawir et al. (2008)  ·  Auerbach et al. (2018, WHO WMH-ICS)  ·  DZHW / FU Berlin / TK (2018)",
)

# --- 3. The gap --------------------------------------------------------------
slide = content_slide("TUM already offers a lot. It still does not fit.", kicker="The gap")
rows = [
    ("Orientation days / Erstiwoche", "4 days to 1 week, then it is over"),
    ("Welcome@TUM", "One huge event, easy to disappear in"),
    ("TUMi, buddy programs", "Mainly for international students"),
    ("Mentoring", "Only in some degree programs"),
]
top = Inches(2.05)
for index, (offer, why) in enumerate(rows):
    y = top + Inches(0.72) * index
    frame = textbox(slide, MARGIN, y, Inches(4.6), Inches(0.6))
    write(frame, [(offer, 18, NAVY, True, 0)])
    frame = textbox(slide, MARGIN + Inches(4.9), y, Inches(6.6), Inches(0.6))
    write(frame, [(why, 18, MUTED, False, 0)])
card = rect(slide, MARGIN, Inches(5.25), WIDTH, Inches(1.25), WHITE, line=BLUE)
frame = textbox(slide, MARGIN + Inches(0.4), Inches(5.5), WIDTH - Inches(0.8), Inches(0.9))
write(
    frame,
    [
        ([("Missing: ", True), ("ongoing, low-threshold, small-group support for every new student, at every", False)], 19, NAVY, False, 0),
        ("campus — without having to approach strangers on your own.", 19, NAVY, False, 2),
    ],
)

# --- 4. Two mechanics --------------------------------------------------------
slide = content_slide("Two mechanics", kicker="Our answer")
half = (WIDTH - Inches(0.5)) / 2
for index, (accent, label, title, body, italic) in enumerate(
    [
        (BLUE, "GROUP QUEST", "A small fixed group",
         "4 to 6 new students, same campus, overlapping interests. One shared challenge per week, with a time and a place.",
         "A safe space where nobody is alone."),
        (ORANGE, "SOLO SIDEQUEST", "One step at a time",
         "One small challenge a day, done alone, growing slowly in difficulty. Swap or skip it, always for free.",
         "Builds the confidence to connect without us."),
    ]
):
    left = MARGIN + (half + Inches(0.5)) * index
    rect(slide, left, Inches(2.1), half, Inches(3.5), WHITE)
    stripe = rect(slide, left, Inches(2.1), Inches(0.14), Inches(3.5), accent)
    stripe.adjustments[0] = 0
    frame = textbox(slide, left + Inches(0.5), Inches(2.5), half - Inches(1.0), Inches(2.8))
    write(
        frame,
        [
            (label, 12, accent, True, 0),
            (title, 26, NAVY, True, 6),
            (body, 17, NAVY, False, 12),
            (italic, 16, accent, True, 14),
        ],
    )

# --- 5. The ladder -----------------------------------------------------------
slide = content_slide("Easy, Medium, Bold — and nothing is locked", kicker="The difficulty ladder")
ladder = [
    (GREEN, "EASY", "“Sit next to someone new in your lecture”"),
    (ORANGE, "MEDIUM", "“Ask someone from your lecture to grab a coffee”"),
    (NAVY, "BOLD", "“Ask a group playing volleyball if you can join”"),
]
for index, (color, label, quest) in enumerate(ladder):
    y = Inches(2.15) + Inches(0.95) * index
    badge = rect(slide, MARGIN, y, Inches(1.6), Inches(0.52), color)
    frame = badge.text_frame
    frame.word_wrap = False
    para = frame.paragraphs[0]
    para.alignment = PP_ALIGN.CENTER
    run = para.add_run()
    run.text = label
    run.font.name = FONT
    run.font.size = Pt(14)
    run.font.bold = True
    run.font.color.rgb = WHITE
    frame = textbox(slide, MARGIN + Inches(2.0), y + Inches(0.08), WIDTH - Inches(2.0), Inches(0.5))
    write(frame, [(quest, 20, NAVY, False, 0)])
card = rect(slide, MARGIN, Inches(5.3), WIDTH, Inches(1.3), WHITE, line=ORANGE)
frame = textbox(slide, MARGIN + Inches(0.4), Inches(5.55), WIDTH - Inches(0.8), Inches(0.9))
write(
    frame,
    [
        ([("Every difficulty is open from minute one.", True), (" A lock would tell the students who need us", False)], 19, NAVY, False, 0),
        ("most that they are not ready. The daily suggestion walks up from Easy on its own.", 19, NAVY, False, 2),
    ],
)

# --- 6. Promises -------------------------------------------------------------
bullet_slide(
    "What momenTUM will never do",
    [
        [("Pressure you", True), (" — every quest is optional, skippable and swappable, for free.", False)],
        [("Ask for proof", True), (" — you tick quests off yourself. No photos, no check-ins.", False)],
        [("Track you", True), (" — no location data, ever. Today no data leaves the browser at all.", False)],
        [("Keep you hooked", True), (" — the goal is that you stop needing the app.", False)],
    ],
    kicker="Design principles",
    note="Trust and safety: verified TUM students only, groups of 4 to 6, report, block, and leaving without explaining yourself.",
)

# --- 7. Demo path ------------------------------------------------------------
slide = content_slide("What you are about to see", kicker="Live demo")
steps = [
    "Landing page — the promises, in public",
    "Sign-in — TUM address only, consent before anything is stored",
    "Onboarding — campus, language, interests",
    "Today — momentum, one sidequest, the group quest of the week",
    "Quests — three difficulties, none locked, a list that never ends",
    "Group — members, safety, and the inactive-group case",
    "Profile — calm mode, and the anonymous log our evaluation runs on",
    "Both languages, and the counseling contacts",
]
column = (WIDTH - Inches(0.6)) / 2
for index, step in enumerate(steps):
    left = MARGIN + (column + Inches(0.6)) * (index // 4)
    y = Inches(2.15) + Inches(0.85) * (index % 4)
    disc = rect(slide, left, y, Inches(0.5), Inches(0.5), BLUE)
    disc.adjustments[0] = 0.5
    para = disc.text_frame.paragraphs[0]
    para.alignment = PP_ALIGN.CENTER
    run = para.add_run()
    run.text = str(index + 1)
    run.font.name = FONT
    run.font.size = Pt(15)
    run.font.bold = True
    run.font.color.rgb = WHITE
    frame = textbox(slide, left + Inches(0.75), y + Inches(0.04), column - Inches(0.75), Inches(0.7))
    write(frame, [(step, 17, NAVY, False, 0)])

# --- 8. Build ----------------------------------------------------------------
bullet_slide(
    "How it is built",
    [
        [("Website, not an app", True), (" — one link, every phone, installable later (PWA). No store, no cost.", False)],
        [("Next.js + React on Vercel free", True), (" — main is production, every push rebuilds.", False)],
        [("Supabase (free, EU) planned, not built", True), (" — accounts, progress and group live in the browser.", False)],
        [("The shapes are already right", True), (" — lib/types.ts mirrors the planned tables, one file touches storage.", False)],
        [("Enough for now", True), (" — usability tests and a Wizard of Oz run need no backend.", False)],
        [("GenAI documented", True), (" — every session in GENAI_LOG.md, including the decisions we kept.", False)],
    ],
    kicker="Tech",
    size=18,
)

# --- 9. Tools ----------------------------------------------------------------
slide = content_slide("Three runtime dependencies, and a list of deliberate absences", kicker="Tools")
half = (WIDTH - Inches(0.5)) / 2
top = Inches(2.05)
height = Inches(4.15)

rect(slide, MARGIN, top, half, height, WHITE)
stripe = rect(slide, MARGIN, top, Inches(0.14), height, BLUE)
stripe.adjustments[0] = 0
frame = textbox(slide, MARGIN + Inches(0.5), top + Inches(0.3), half - Inches(1.0), height - Inches(0.6))
write(
    frame,
    [
        ("WHAT WE USED", 12, BLUE, True, 0),
        ([("•  ", False), ("Next.js 16", True), (" — routing, build, static prerendering", False)], 16, NAVY, False, 14),
        ([("•  ", False), ("React 19", True), (" — the screens and their state", False)], 16, NAVY, False, 10),
        ([("•  ", False), ("TypeScript, strict", True), (" — the data model and both string tables", False)], 16, NAVY, False, 10),
        ([("•  ", False), ("ESLint", True), (" — the Next.js rule set", False)], 16, NAVY, False, 10),
        ([("•  ", False), ("next/font", True), (" — Plus Jakarta Sans, self-hosted: no request to Google from a student's browser", False)], 16, NAVY, False, 10),
        ([("•  ", False), ("GitHub + Vercel", True), (" — private repo, preview per branch, every push rebuilds", False)], 16, NAVY, False, 10),
    ],
)

left = MARGIN + half + Inches(0.5)
rect(slide, left, top, half, height, WHITE)
stripe = rect(slide, left, top, Inches(0.14), height, ORANGE)
stripe.adjustments[0] = 0
frame = textbox(slide, left + Inches(0.5), top + Inches(0.3), half - Inches(1.0), height - Inches(0.6))
write(
    frame,
    [
        ("WHAT WE LEFT OUT, AND WHY", 12, ORANGE, True, 0),
        ([("•  ", False), ("Angular", True), (" — too much framework for nine screens", False)], 16, NAVY, False, 14),
        ([("•  ", False), ("Tailwind, MUI, Bootstrap", True), (" — the design is our own mockup; a kit brings a look we would have to override", False)], 16, NAVY, False, 10),
        ([("•  ", False), ("Redux, Zustand", True), (" — React Context plus localStorage behind one file is enough", False)], 16, NAVY, False, 10),
        ([("•  ", False), ("Figma", True), (" — clicking the mockup in code was not slower than drawing it", False)], 16, NAVY, False, 10),
        ([("•  ", False), ("Database, ORM", True), (" — Supabase is planned, not built", False)], 16, NAVY, False, 10),
        ([("•  ", False), ("Test framework", True), (" — our honest gap: we test by hand", False)], 16, NAVY, False, 10),
    ],
)

foot = textbox(slide, MARGIN, Inches(6.45), WIDTH, Inches(0.8))
write(
    foot,
    [("Every page is statically prerendered: no server code runs in production, which is why the deployment needs no configuration and costs nothing.", 14, MUTED, False, 0)],
)

# --- 10. Evaluation -----------------------------------------------------------
slide = content_slide("What this evaluation can show — and what it cannot", kicker="Evaluation")
frame = textbox(slide, MARGIN, Inches(2.05), WIDTH, Inches(1.0))
write(
    frame,
    [
        ([("The questionnaire is split in half.", True), (" Problem-space questions before the participant sees", False)], 18, NAVY, False, 0),
        ("momenTUM, prototype questions after — so we can separate the problem from our answer.", 18, NAVY, False, 2),
    ],
)
half = (WIDTH - Inches(0.5)) / 2
top = Inches(3.05)
height = Inches(2.9)

rect(slide, MARGIN, top, half, height, WHITE)
stripe = rect(slide, MARGIN, top, Inches(0.14), height, BLUE)
stripe.adjustments[0] = 0
frame = textbox(slide, MARGIN + Inches(0.5), top + Inches(0.3), half - Inches(1.0), height - Inches(0.6))
write(
    frame,
    [
        ("WHAT THIS ROUND ANSWERS", 12, BLUE, True, 0),
        ("5 to 6 sessions, about 10 minutes each", 16, NAVY, True, 6),
        ("•  Does it read without a pitch?", 15, NAVY, False, 12),
        ("•  Which rung would you actually step on — and which one was too much?", 15, NAVY, False, 8),
        ("•  Would you sit down with 4 to 6 strangers, and what would make that safe?", 15, NAVY, False, 8),
        ("•  Are the XP motivating, irrelevant or off-putting?", 15, NAVY, False, 8),
    ],
)

left = MARGIN + half + Inches(0.5)
rect(slide, left, top, half, height, WHITE)
stripe = rect(slide, left, top, Inches(0.14), height, ORANGE)
stripe.adjustments[0] = 0
frame = textbox(slide, left + Inches(0.5), top + Inches(0.3), half - Inches(1.0), height - Inches(0.6))
write(
    frame,
    [
        ("WHAT ONLY TIME CAN ANSWER", 12, ORANGE, True, 0),
        ("Bolder quests over time · groups that keep meeting · loneliness before and after", 15, NAVY, False, 8),
        ("The app already produces that data: the quest log carries difficulty and date per quest, group completions carry the week.", 15, NAVY, False, 10),
        ("The instrument is built. The weeks are not in this course — so we report it as designed, not as measured.", 15, ORANGE, True, 10),
    ],
)

foot = textbox(slide, MARGIN, Inches(6.25), WIDTH, Inches(0.8))
write(
    foot,
    [("Counts, never percentages. Small sample, mostly students past their first semester who answer the problem half from memory — that goes in the report.", 14, MUTED, False, 0)],
)

# --- 11. Limits and questions ------------------------------------------------
slide = content_slide("What is not built — and what we want from you", kicker="Honest limits")
half = (WIDTH - Inches(0.5)) / 2
rect(slide, MARGIN, Inches(2.1), half, Inches(3.9), WHITE)
frame = textbox(slide, MARGIN + Inches(0.45), Inches(2.45), half - Inches(0.9), Inches(3.2))
write(
    frame,
    [
        ("NOT BUILT YET", 12, ORANGE, True, 0),
        ("•  No mail server — the code is printed on screen", 17, NAVY, False, 12),
        ("•  No backend — fixed member pool, simulated join counts", 17, NAVY, False, 10),
        ("•  Reports stay on the device, no moderation inbox", 17, NAVY, False, 10),
        ("•  Counseling links empty until we verify each one", 17, NAVY, False, 10),
        ("•  Student councils cannot add their own events yet", 17, NAVY, False, 10),
        ("•  No real users — everything you saw is our seed data", 17, NAVY, False, 10),
    ],
)
left = MARGIN + half + Inches(0.5)
rect(slide, left, Inches(2.1), half, Inches(3.9), NAVY)
frame = textbox(slide, left + Inches(0.45), Inches(2.45), half - Inches(0.9), Inches(3.2))
write(
    frame,
    [
        ("QUESTIONS FOR YOU", 12, RGBColor(0x7F, 0xB2, 0xE5), True, 0),
        ("•  Are the Bold quests written too boldly?", 17, WHITE, False, 12),
        ("•  What would you want to know about five strangers before walking to the Mensa with them?", 17, WHITE, False, 10),
        ("•  Should matching stay interest-based — or is “everyone is new too” the stronger signal?", 17, WHITE, False, 10),
    ],
)

prs.save(OUT)
print("wrote", OUT)
