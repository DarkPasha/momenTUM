# Intro deck — slide text

Source text for `momenTUM-demo-intro.pptx` (10 slides, 16:9). Edit this file
when you change the deck, so the wording stays reviewable in git. Regenerate
with `text/make-intro-deck.py`, or edit the pptx
directly and copy the text back here.

Rule for the deck: the slides carry claims, the talking carries the story. No
slide has more than six lines. Everything that needs a sentence is in
`demo-session-guide.md`, not on a slide.

---

## 1 — Title

**momenTUM**
The first weeks decide whether you build momentum or lose it.

Human-Centered AI Design, WiSe 2026/27 · Prototype demo
A student project. Not an official TUM product.

---

## 2 — The problem

- Starting at university is when loneliness hits hardest: there is no network yet.
- Mental strain in the first weeks is common, not an exception.
- Students skip things they want to do because they would have to go alone.

Sources: Sawir et al. (2008) · Auerbach et al. (2018, WHO WMH-ICS) · DZHW / FU Berlin / TK (2018)

---

## 3 — TUM already offers a lot. It still does not fit.

| Offer | Why it does not close the gap |
| --- | --- |
| Orientation days / Erstiwoche | 4 days to 1 week, then it is over |
| Welcome@TUM | One huge event, easy to disappear in |
| TUMi, buddy programs | Mainly for international students |
| Mentoring | Only in some degree programs |

**Missing:** ongoing, low-threshold, small-group support for every new student,
at every campus — without having to approach strangers on your own.

---

## 4 — Two mechanics

**Group quests** — a fixed group of 4 to 6 new students, same campus,
overlapping interests. One shared challenge per week, with a time and a place.
*A safe space where nobody is alone.*

**Solo sidequests** — one small challenge a day, done alone, growing slowly in
difficulty.
*Builds the confidence to connect without us.*

---

## 5 — The difficulty ladder

- **Easy** — "Sit next to someone new in your lecture"
- **Medium** — "Ask someone from your lecture to grab a coffee"
- **Bold** — "Ask a group playing volleyball if you can join"

Every difficulty is open from minute one. Nothing is locked behind a level —
a lock would tell the students who need us most that they are not ready.

---

## 6 — What momenTUM will never do

- **Pressure you** — every quest is optional, skippable and swappable, for free.
- **Ask for proof** — you tick quests off yourself. No photos, no location.
- **Track you** — no location data, ever. No data leaves the browser today.
- **Keep you hooked** — the goal is that you stop needing the app.

Trust and safety: verified TUM students only, groups of 4 to 6, report, block,
leave without explaining yourself.

---

## 7 — What you are about to see

1. Landing page — the promises, in public
2. Sign-in — TUM address only, consent before anything is stored
3. Onboarding — campus, language, interests
4. Today — momentum, one sidequest, the group quest of the week
5. Quests — three difficulties, none of them locked, a list that never ends
6. Group — members, safety, the inactive-group case
7. Profile — calm mode, and the anonymous quest log our evaluation runs on
8. Both languages, and the counseling contacts

---

## 8 — How it is built

- **Website, not an app** — one link, every phone, installable later (PWA). No store, no cost.
- **Next.js + React on Vercel free** — `main` is production, every push rebuilds.
- **Supabase (free, EU) planned, not built** — accounts, progress and group live in the browser.
- **The shapes are already right** — `lib/types.ts` mirrors the planned tables; one file touches storage, so the backend swap touches four files.
- **Enough for now** — usability tests and a Wizard of Oz run need no backend.
- **GenAI documented** — every session in `GENAI_LOG.md`, including the decisions we kept.

---

## 9 — Three runtime dependencies, and a list of deliberate absences

**What we used**
- Next.js 16 — routing, build, static prerendering
- React 19 — the screens and their state
- TypeScript, strict — the data model and both string tables
- ESLint — the Next.js rule set
- next/font — Plus Jakarta Sans, self-hosted: no request to Google from a student's browser
- GitHub + Vercel — private repo, preview per branch, every push rebuilds

**What we left out, and why**
- Angular — too much framework for nine screens
- Tailwind, MUI, Bootstrap — the design is our own mockup; a kit brings a look we would have to override
- Redux, Zustand — React Context plus localStorage behind one file is enough
- Figma — clicking the mockup in code was not slower than drawing it
- Database, ORM — Supabase is planned, not built
- Test framework — our honest gap: we test by hand

Every page is statically prerendered: no server code runs in production, which
is why the deployment needs no configuration and costs nothing.

---

## 10 — What this evaluation can show — and what it cannot

**The questionnaire is split in half.** Problem-space questions before the
participant sees momenTUM, prototype questions after — so we can separate the
problem from our answer.

**What this round answers** — 5 to 6 sessions, about 10 minutes each
- Does it read without a pitch?
- Which rung would you actually step on — and which one was too much?
- Would you sit down with 4 to 6 strangers, and what would make that safe?
- Are the XP motivating, irrelevant or off-putting?

**What only time can answer** — bolder quests over time · groups that keep
meeting · loneliness before and after. The app already produces that data: the
quest log carries difficulty and date per quest, group completions carry the
week. The instrument is built. The weeks are not in this course — so we report
it as designed, not as measured.

Counts, never percentages. Small sample, mostly students past their first
semester who answer the problem half from memory — that goes in the report.

---

## 11 — What is not built, and what we want from you

**Not built yet:** mail server (the code is on screen), backend (fixed member
pool, simulated join counts), moderation inbox for reports, verified counseling
links, student councils adding their own events.

**Questions for you:**
- Are the Bold quests written too boldly?
- What would you want to know about five strangers before walking to the Mensa with them?
- Should matching stay interest-based — or is "everyone is new too" the stronger signal?
