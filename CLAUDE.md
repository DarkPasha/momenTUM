# momenTUM

Student project for the TUM practical course **Human-Centered AI Design (HCAD), WiSe 2026/27**. Team of two. Course language is **English**: all code, comments, UI copy, commit messages and course documents are in English. (The team chats in German.)

## The idea

momenTUM is a web app that helps **every student who is new to TUM** (first-semester bachelor students, new master's students, international students; all campuses: Munich, Garching, Heilbronn, Weihenstephan) step out of their comfort zone and build social connections during their first weeks, one small quest at a time.

Focus theme of the course: mental health and well-being. momenTUM targets loneliness and, secondarily, physical inactivity.

**Tagline:** "The first weeks decide whether you build momentum or lose it."

### Problem (why)
- Loneliness and mental strain are common at the start of university, especially when students have no network yet.
- Existing TUM offers are either short (orientation days / Erstiwoche: 4 days to 1 week), huge one-time events (Welcome@TUM), or only for specific groups (TUMi and buddy programs mainly for international students; mentoring only in some degree programs).
- Almost all of them require students to approach others on their own, which is exactly what lonely students find hardest.
- Gap momenTUM fills: ongoing, low-threshold, small-group support for every new student, at every campus.

### Two core mechanics
1. **Group quests**: users are matched into a small fixed group (4 to 6 new students, same campus, overlapping interests). Each week the group gets one shared challenge (e.g. lunch together at the Mensa, a campus tour, a sports session such as volleyball). Purpose: a safe space where nobody is alone.
2. **Solo sidequests**: random daily/weekly challenges the user does alone, with increasing difficulty:
   - Easy: "Sit next to someone new in your lecture", "Say hi to someone in the Mensa line"
   - Medium: "Ask someone from your lecture to grab a coffee", "Join a study group in the library"
   - Bold: "Ask a group playing volleyball if you can join", "Invite two people from your lecture to lunch"
   Purpose: build the confidence to connect on one's own. Long-term goal: students no longer need the app.

### Design principles (non-negotiable)
- **Low pressure.** Every quest is optional and can be skipped or swapped. Never shame, never push notifications that guilt-trip.
- **Gradual.** Difficulty grows slowly, but nothing is locked behind a level: students pick what they feel up to, and the daily suggestion walks up from Easy on its own.
- **Honesty system.** Users tick quests off themselves. No photo proof, no location proof.
- **Extra credits / XP** for completed quests, levels and a progress bar ("momentum"). Gamification supports motivation but is never the point.
- **Trust and safety** (focus of the chair): only verified TUM students, small groups, report/block function, minimal data.
- Not an official TUM product. Do not use the official TUM logo. The name is a student-project wordplay.

## Tech stack (zero cost)
- **Frontend:** React / Next.js, built as a **PWA** (installable web app, no App Store).
- **Backend:** **Supabase** free plan (auth, Postgres, storage). Create the project in an **EU region**. Note: free projects pause after 1 week of inactivity.
- **Hosting:** Vercel (or Netlify) free plan.
- **Auth:** email magic link, restricted to `@tum.de` and `@mytum.de` addresses. No passwords.
- Keep secrets in `.env.local`, never commit them.

## Data model (first draft)
- `users`: id, display name, campus, degree program, interests, language (`en` | `de`), calm_mode, open_to_buddy, level, xp, consent_at, created_at
- `groups`: id, name, campus, formed_at (the weekly quest counts from here), chat_url
- `group_members`: group_id, user_id
- `quests`: id, title, description/tip, norm note (how this kind of contact works in Germany), type (`solo` | `group`), difficulty (`easy` | `medium` | `bold`), xp; group quests also carry a suggested time and place
- `reports`: reporter_id, member_id, reason, created_at
- `quest_completions`: user_id (or group_id), quest_id, status (`accepted` | `completed` | `skipped` | `swapped`), timestamp

`quest_completions` is the key table for evaluation (do users take on bolder quests over time?). Use Row Level Security so users only see their own data and their group's.

## Privacy (real students, real data)
- Collect only what is needed. **No location data.**
- Informed consent before any test: what is stored, why, when it is deleted. The notice lives at `/privacy` and the sign-in page cannot be completed without ticking it.
- Delete study data after the evaluation.
- Check with the course supervisors whether the chair has rules for user studies.
- No therapeutic claims. Counseling contacts are in the profile at all times and on `/support`, reachable from a quiet link on the Today screen (`lib/support.ts` - the web addresses still have to be verified by us).

## Visual design (from the mockup)
- Font: Plus Jakarta Sans.
- Colors: TUM blue `#0065BD` (group quests, primary), dark navy `#10233A` (text, momentum card), orange `#C2560B` (solo sidequests, primary action), light background `#F3F6FA`, white cards with rounded corners (16 to 20px).
- Difficulty badges: Easy green `#0B6E5B`, Medium orange `#C2560B`, Bold navy `#10233A`. No badge is ever greyed out - no quest is locked.
- Screens: "Today" (momentum card, the one sidequest of the day with Accept/Swap, the group quest of the week with members joined), "Sidequests" (list filtered by difficulty), "Group" (members, weekly quest with time and place, chat link, block/report/leave) and "Profile" (data, settings, counseling contacts, log export). Bottom nav: Today, Quests, Group, Profile. Outside the nav: `/privacy` and `/support`.
- Mobile first (390px wide), accessible: real buttons, 44px touch targets, sufficient contrast.
- The whole interface exists in English and German (`lib/i18n.tsx`); the language is part of the account.

## Course timeline
- 26.10.: Conceptualization session
- 02.11.: Requirement engineering session
- **15.11.: Concept 1 due** (problem space, context, goodness criteria, solution space)
- **15.12.: First prototype + evaluation**
- Then iteration 2 based on feedback.

## Evaluation plan
- Usability tests with 5 to 8 students (a clickable Figma prototype is enough at first).
- Small field test: 15 to 30 new students for 1 to 2 weeks, short questionnaire before and after.
- Hypotheses / success metrics:
  - Do users complete bolder sidequests over time?
  - Do groups keep meeting after their quests end?
  - Do users feel less lonely after a few weeks?
- First prototype may be "Wizard of Oz" (groups formed and quests sent manually) before building the full backend.

## Working rules for Claude
- The course requires documenting where and how GenAI was used. When you generate substantial code or text, note it so the team can log it (e.g. in `GENAI_LOG.md`).
- Prefer simple, readable code the team can explain in the course. No over-engineering.
- Do not invent statistics or sources. Research numbers used so far: Sawir et al. (2008), Auerbach et al. (2018, WHO WMH-ICS), DZHW/FU Berlin/TK (2018).
