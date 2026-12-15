# Demo session guide — momenTUM

Everything for the live demo: what to say, what to click, what to admit, and
what to answer. Written for two presenters. Course language is English, so the
spoken parts below are in English.

Companion files:
- `momenTUM-demo-intro.pptx` — the 10 slide intro deck (source text in
  `momenTUM-demo-intro.md`)
- `demo-checklist.md` — the one page to actually hold during the session
- `survey-1.md` — the evaluation instrument we refer to in part 5
- `../demovideo.mov` — the fallback if the laptop refuses to cooperate

---

## 0. Timing

| Block | Who | Minutes | Content |
| ----- | --- | ------- | ------- |
| 1. Intro slides | A | 4 | Slides 1 to 7: problem, gap, two mechanics, principles |
| 2. Live demo | B (clicks), A (narrates) | 7 | Sign-up to profile, see part 3 |
| 3. How it is built | A | 2 | Slides 8 and 9: stack, tools, what is real and what is not |
| 4. Evaluation | B | 2 | Slide 10: survey split, what this round answers, what needs weeks |
| 5. Limits and questions | both | 1 | Slide 11, then Q&A |

**If the slot is only 8 minutes:** slides 1, 4, 6 (problem, mechanics,
principles), then the short demo path (3.1, 3.4, 3.5, 3.7, 3.9), then slide 11.
Drop the group safety details and the second account.

One person clicks, the other talks. Never both. The person clicking stays
silent and slow — a demo that moves faster than the audience reads is a video,
not a demo.

---

## 1. The opening sentence

Say exactly this, then stop:

> "momenTUM is a website for every student who is new to TUM. It gives you a
> small fixed group and one small social step at a time, because the first
> weeks decide whether you build momentum or lose it. It is a student project,
> not an official TUM product."

Then the problem. Three sentences, no more:

> "Starting at university is the moment when loneliness hits hardest, because
> there is no network yet. TUM already offers a lot — orientation days,
> Welcome@TUM, TUMi, buddy programs — but those are either four days long, one
> huge event, or only for specific groups. And almost all of them expect you to
> walk up to strangers on your own, which is exactly the part lonely students
> cannot do."

> "So the gap we fill is: ongoing, low-threshold, small-group support for every
> new student, at every campus."

Sources are on the literature slide: Sawir et al. (2008), the WHO WMH-ICS study
(Auerbach et al., 2018), DZHW/FU Berlin/TK (2018). **Do not quote percentages
from memory.** If you want a number on stage, look it up in
`Conceptualization.docx` the evening before and read it off the slide.

---

## 2. Before you start the demo (do this 15 minutes early)

1. `./start.command` in the project folder, wait for `http://localhost:3000`.
   If anything looks odd: `./start.command clean`.
2. Chrome or Edge, open DevTools, device toolbar on, **iPhone 14 / 390px wide**.
   It is a mobile-first site; shown full width on a beamer it looks wrong and
   people will comment on that instead of on the idea.
3. Zoom the browser so the phone frame fills the projector (usually 150 to
   175%). Check from the back row of the room.
4. **Start from zero.** Either `/profile` → "Delete account", or DevTools →
   Application → Clear site data. The demo starts on the landing page as a
   stranger. Do this again right before you present, not only now.
5. Prepare a second tab, already signed in with a **Weihenstephan** account
   (part 3.8). That state cannot be produced quickly on stage.
6. Bookmarks bar with `/`, `/signin`, `/today`, `/quests`, `/group`,
   `/profile`, `/privacy`, `/support`, so you never type a URL on stage.
7. Do Not Disturb on. Close Slack, Mail, WhatsApp. Hide the bookmarks of your
   private browser profile.
8. Have `../demovideo.mov` open in a background window, paused at second 0.
9. Memorise one demo address: `anna.mueller@tum.de`. Short, obviously fake,
   and it is the placeholder in the sign-in field anyway.

---

## 3. The demo path

Each step: **what you click** → *what you say* → the decision behind it. The
decisions are the part the course cares about, so never click without saying
why the screen looks the way it does.

### 3.1 Landing page `/`

Click: scroll down slowly to "What momenTUM will never do".

Say:
> "This is what a new student sees first: the problem, the two mechanics, and
> then a list of promises — we will not pressure you, we will not ask for
> proof, we will not track where you are, and we do not want to keep you
> hooked. Those four lines are our design principles, and we put them on the
> public page on purpose: if we ever break one of them, it is visible."

Decision: the last promise — *"the goal is that you stop needing the app"* — is
the opposite of what an engagement-driven app would write. It is also our
success criterion.

### 3.2 Sign-in `/signin` — verification and consent

Click, in this order:
1. Type `anna.mueller@gmail.com` → "Send code" → **error**.
2. Correct to `anna.mueller@tum.de`, leave the tick box empty → "Send code" →
   **error**.
3. Click the `/privacy` link, scroll it, come back.
4. Tick the box → "Send code" → the six digit code appears **on the screen**.

Say:
> "Two gates, and both are deliberate. First: only verified TUM students get
> in, so we check the address — `@tum.de` or `@mytum.de`. That is our cheapest
> trust mechanism; the group mechanic only works if everyone knows the others
> are really students. Second: nothing is stored about a student before the
> privacy notice is ticked. You cannot click past it."
>
> "And here we are honest with you: there is no mail server yet, so the code is
> printed on the screen instead of being mailed. With Supabase this becomes one
> magic link, and only two files change."

Decision: chair addresses like `@mw.tum.de` are rejected on purpose — widening
that is one line in `isTumEmail()`.

### 3.3 Onboarding `/welcome`

Click: name `Anna`, campus **Garching**, a degree program, language English,
then pick **Volleyball, Coffee, Bouldering**.

Say:
> "Five fields, and every one of them earns its place. Campus and interests are
> the matching input. Language belongs to the account, not to the device.
> Notice what we do not ask: no phone number, no address, no location, no
> photo."

### 3.4 Today `/today` — the core screen

Click: nothing yet. Let the screen sit for three seconds.

Say:
> "This is the whole product in one screen: how far you have come, one step for
> today, and one thing your group is doing this week. Nothing else."

Then:
1. Point at the **momentum card**: level, XP, progress bar.
2. Point at **today's sidequest** — one, not a list.
3. Click **Swap** once, then once more.
   > "Swapping is unlimited and it costs nothing. The moment a swap costs XP,
   > the app has started pressuring people."
4. Click **Accept**, then **Mark as done**, and show the XP moving.
   > "You tick it off yourself. No photo, no GPS, no proof. People lie to
   > fitness apps; the honesty system is not naivety, it is the only version
   > that does not feel like surveillance — and we want behaviour change, not
   > bookkeeping."
5. Point at the group quest: *"Have lunch together at the Mensa, Thursday
   12:30, in front of the Mensa on your campus"* and the *"x of 6 joined"* line.
   > "Time and place are part of the quest, because 'meet up some time' is the
   > sentence that never happens."
6. Point at the quiet link at the bottom: *"Not feeling great today?"*

Admit, before someone asks:
> "The 'joined' count of the other five is simulated in this prototype — they
> come from a fixed pool. With the backend that line is a query."

### 3.5 Quests `/quests` — the difficulty ladder

Click: filter **Easy**, then **Medium**, then **Bold**. Then scroll to the
bottom and press **Show more quests** twice. Then find a quest with a norm note.

Say:
> "Three difficulties. Easy: sit next to someone new in your lecture. Medium:
> ask someone from your lecture for a coffee. Bold: ask a group playing
> volleyball if you can join."
>
> "And now the decision we argued about the longest: **nothing is locked.**
> Bold is selectable in minute one. Every gamified app would gate it behind a
> level, and we deliberately did not, because a locked quest tells a student
> 'you are not ready' — and the student who needs us most is the one who would
> read that as 'as always, not for me'. The daily suggestion walks up from Easy
> on its own; the choice stays with the student."
>
> "Second thing: the list never ends. Our hand-written quests come first, after
> that new ones are built from sentence templates and a list of places. So
> finishing quests pulls new ones in instead of emptying the app."
>
> "And this grey line here is a norm note: 'small talk in a queue is normal
> here, and so is a short answer'. That is for international students, who told
> us that the hard part is not the language, it is not knowing what is normal."

### 3.6 Group `/group` — trust and safety

Click, slowly:
1. The members list with names and interests.
2. The week quest with time and place.
3. The chat link block.
4. **Report** on one member → the reason field opens → cancel.
5. **Block** → the member disappears from the list → **Unblock**.
6. Point at **Leave the group** and "match me with a new group".

Say:
> "Trust and safety is the focus of the chair, so this page is where we spent
> the most thought. Four to six people, same campus, overlapping interests.
> Small on purpose: big enough that a quest still happens if two people cannot
> come, small enough that your absence is noticed in a friendly way."
>
> "You can report someone with a reason, you can block someone, and you can
> leave without explaining yourself to anybody. If you leave and ask for a new
> group, the people you just left are excluded from the match."
>
> "And there is a state most apps do not build: if nobody in the group has
> taken a quest for two weeks, the page says so — 'that happens, it is nobody's
> fault' — and offers you a fresh group. A dead group is worse than no group,
> because it reads as 'even here nobody wants to meet me'."

Admit:
> "Reports are stored on the device in this version. There is no moderation
> inbox yet, and that is one reason we test this in interviews rather than
> letting real students loose in a group."

### 3.7 Profile `/profile` — the strongest 30 seconds you have

Click:
1. **Calm mode** on → go to `/today` → XP, level and progress bar are gone, the
   quests are identical → back, calm mode off.
2. Point at "Steps so far", including **bold quests completed**.
3. Click **Export quest log**, open the downloaded JSON in a text editor.
4. Point at sign out / reset progress / **delete account**.

Say:
> "Calm mode. One toggle, and the entire game layer disappears — the quests do
> not change. We built it because gamification supports motivation but is never
> the point, and we are prepared for the survey to tell us that the XP are
> off-putting. If it does, calm mode stops being a setting and becomes the
> default."
>
> "This export is what our evaluation runs on. One line per quest: difficulty,
> status, date, plus a fresh random id. No name, no address, not even the quest
> text. The student hands it to us — or does not. That stays their decision."
>
> "And delete account really deletes: the quest rows, the group, today's pick."

### 3.8 The honest edge case — switch to the Weihenstephan tab

Say:
> "One more screen, because it is the honest one. This account is at Campus
> Weihenstephan, where we do not have enough students for a group yet. So
> instead of faking a group, the app says 'your group is still forming, your
> sidequests work in the meantime' — and it lists the offers that already
> exist: the student council, TUMi, the ZHS sports courses, the counseling
> services."
>
> "We are not competing with what TUM already has. When we have nothing to
> offer, we send people there."

### 3.9 One switch, two languages

Click: the language switch → German → `/today` → `/quests`.

Say:
> "Every string exists twice, and so does every quest text. English is the
> default, because a student who cannot read German must not be locked out of
> an app whose whole purpose is not being alone."

### 3.10 Close the demo on `/support`

Say:
> "And this page is always one tap away from the Today screen. momenTUM makes
> no therapeutic claims — we are a nudge to have lunch with people, not a
> treatment. So the real services are in the app at all times. The web
> addresses are still empty on purpose: we fill each one in only after checking
> it, because sending someone who is not doing well to a guessed link would be
> worse than showing none."

---

## 4. How it is built (slides 8 and 9, two minutes)

- **Website, not an app.** App stores cost money, time and a review. momenTUM
  is one link that works on every phone and can be installed to the home screen
  later — the PWA manifest is already in place.
- **Next.js + React, hosted on Vercel's free plan.** `main` is production,
  every branch gets a preview URL, every push rebuilds. Total cost: zero.
- **Supabase (free, EU region) is planned, not built.** Accounts, session, quest
  rows and the group live in the browser today.
- **But the shapes are already right.** `lib/types.ts` mirrors the planned
  tables: `users`, `groups`, `group_members`, `quests`, `quest_completions`,
  `reports`. `lib/storage.ts` is the only file that touches localStorage, so
  the backend swap touches four files, not the whole app.
- **A trick worth 20 seconds:** every generated quest has a stable id like
  `gen-easy-12` that encodes exactly how it was built, so a quest can be
  rebuilt from its id alone. That is why XP and history work with no database.
  Group quest ids carry the week (`group-mensa:w3`), so the same quest can come
  round again later and still be counted separately.
- **Why that is enough right now:** usability tests and a Wizard of Oz run
  (groups formed and quests sent by us, by hand) do not need a backend, and
  every hour we do not spend on auth is an hour spent on the quest wording,
  which is the part students actually react to.
- **The absences are the argument** (slide 9). No Angular, no CSS framework,
  no state library, no Figma: three runtime dependencies in total, each
  omission for a reason, and the one we admit is the missing test framework.
  Say the reason, not the list — "a UI kit brings a look we would then have to
  override" lands, "we used plain CSS" does not.
- **GenAI is documented.** Claude Code wrote large parts of the code against
  our concept; `GENAI_LOG.md` lists every session, what it produced, and which
  decisions stayed ours. Two we insisted on: no level lock for Bold quests, and
  empty counseling links until we verify them.

---

## 5. Evaluation (slide 10, two minutes)

The honest framing, and it is the stronger one: **we are evaluating a
prototype, not running a field study.** Say what this round can answer, say what
it cannot, and show that the app is already instrumented for the part we are
not doing. A team that knows the limits of its own method looks better than a
team that promises a four week study two people cannot staff.

> "The questionnaire is split in half on purpose. Part 1 and 2 are answered
> **before** the participant sees momenTUM, so the problem-space answers are not
> coloured by our solution. Then we hand over the phone and say one sentence:
> 'sign up and use it for a few minutes, I will not help you.' Then part 3. That
> split is what lets us say: this is what students told us the problem was, this
> is what we built, this is what they said about it."

> "What this round answers is comprehension, reach and trust. Five to six
> sessions, ten minutes each. Does it read without a pitch — item 13 asks
> 'in one sentence, what is this app for', and if people answer 'a to-do app' or
> 'a dating app' then the Today screen has a wording problem. Which rung of the
> ladder would you actually step on, and which one felt like too much. Would you
> sit down with four to six strangers, and what would have to be true for that
> to feel safe. And whether the XP motivate or put you off."

> "What it cannot answer is the part that needs weeks: whether students take on
> bolder quests over time, whether groups keep meeting after their quests end,
> whether anyone feels less lonely. We are two people with one semester, so we
> are not going to pretend otherwise. What we did instead is build the
> measurement in: the quest log carries difficulty and date per quest, group
> completions carry the week they belong to. The instrument exists, the weeks do
> not — so we report those three as designed, not as measured."

Keep ready if someone pushes:

- **"Why not just run a small field test anyway?"** Because a two week test with
  four people tells us nothing we could defend. We would rather have five clean
  comprehension interviews than a study with a sample of three. Also the
  prerequisite is missing: a moderation path for reports, which we would not
  put real first-semester students in a group without.
- **"So how do you know the concept works at all?"** We do not, yet, and that is
  the point of item 22: "if momenTUM existed on Monday, what would you do" — with
  an honest "install it and probably forget about it" option. Stated intention
  is a weak signal and we will label it as one.
- **"What would the real study look like?"** The one we designed and are not
  running: 15 to 30 new students over one to two weeks, re-asking items 2, 4, 5,
  6, 8, 9 and 13 to 22, read next to the quest log — possibly Wizard of Oz, with
  groups formed by hand. It belongs in the report as future work, with the
  sample size and the items named, so the next team can just run it.

**Cheap sample, if you want one more data point:** the people in the room are
sitting there anyway. Put a QR code to part 3 of the questionnaire on the last
slide and let them fill it in while you answer questions. Say out loud what that
sample is worth — fellow HCAD students are not new students, and item 2 records
that — but five more answers on items 13 to 21 cost you nothing.

**Sample caveat to state yourself:** counts, never percentages, at this size.
Most participants are past their first semester, so they answer the
problem-space half from memory, which is biased towards the stories they have
already told themselves. That sentence goes in the report too.

---

## 6. Say these limits yourself, before anyone asks

Credibility is cheaper to buy here than to defend later.

1. No mail server — the verification code is printed on screen.
2. No backend — group mates are a fixed pool, the "joined" counts are
   simulated, reports stay on the device, no moderation inbox.
3. Counseling links are intentionally empty until each one is verified by hand.
4. Student councils cannot add their own campus events yet; we type them in.
5. No real users yet. Everything on the screens is our own seed data.
6. The matching is a sort by shared interests, not a clever algorithm, and we
   do not know yet whether shared interests are even the right matching
   criterion. Item 18 of the survey is partly there to find out.

---

## 7. Q&A — likely questions and honest answers

**"What stops people from just ticking everything off?"**
Nothing, and that is a choice. Proof would mean photos or GPS, which would turn
a well-being app into surveillance and would scare off exactly the anxious
students we built it for. We want behaviour change, not bookkeeping — and a
student who fake-completes quests simply gets nothing out of the app, which
would show up in a longer study as groups that never meet.

**"Why is Bold not locked behind a level?"**
Because a lock says "you are not ready yet", and our target user reads that as
"as always, not for me". Difficulty grows through the daily suggestion, not
through gates. Survey items 15 and 16 test whether our ladder matches reality —
if nobody picks Bold, our wording is too bold, not our users too timid.

**"Are XP and levels not pressure — the opposite of what you promise?"**
That is the honest tension in the design, yes. Our answer today is calm mode:
one toggle removes the whole game layer. Survey item 19 asks explicitly whether
the XP are motivating, irrelevant or off-putting, and if "off-putting" scores,
calm mode becomes the default.

**"What happens if a group goes badly, or someone is creepy?"**
Report with a reason, block, and leave without explaining yourself; leaving
excludes those people from your next match. Groups that have been inactive for
two weeks offer a fresh group by themselves. What is missing is the human side:
a moderation inbox and a rule for what happens after a report. We would not put
real first-semester students into a group without that, which is one reason the
evaluation stays in the lab this round.

**"Where is the AI in a Human-Centered AI Design project?"**
Straight answer: there is no model in the product right now, and that is
deliberate. The two places it would help are matching and personalising quest
wording — both sit in the trust-critical path, and we did not want a black box
deciding who a lonely first-semester student is put in a room with before we
know whether the simple version works at all. What AI did do is build it: that
is documented in `GENAI_LOG.md`. We are happy to be pushed on this one.

**"Why a website and not a real app?"**
Zero cost, one link, no store review, works on every phone, and it can be
installed to the home screen — the PWA manifest is already there. Nothing about
the concept needs native APIs; we take no location data and send no push
notifications.

**"Is this GDPR-safe with real students?"**
No location, no photos, no proof of any kind, and nothing is stored before the
privacy notice is ticked. In this version no data leaves the browser at all;
the privacy notice says that our host sees the requests, including IP
addresses. Study data is deleted after the evaluation, and the export the
student hands us carries a fresh random id instead of a name. We still want to
check with you whether the chair has its own rules for user studies.

**"Why would students use this rather than the offers TUM already has?"**
We do not think they should choose. Existing offers are short, large, or for
specific groups; what is missing is something ongoing and small for everyone.
And when we have nothing to offer — a campus with too few students — the app
lists those offers instead.

**"Who writes the quests, and does it scale?"**
Hand-written ones from the concept first, then templates that combine sentences
with places, so the list never runs out. The intended long-term source is the
student councils adding their own campus events; that is in the data model
(`addedBy`) but not built.

**"What is your success criterion?"**
Uncomfortable but true: that students stop needing us. Concretely, groups that
keep meeting after their quests end, and bolder solo quests over time — both of
which this round of evaluation cannot show, only the next one can. What we can
show now is whether students understand it and would try it.

---

## 8. If something breaks

| Problem | What you do |
| ------- | ----------- |
| Dev server will not start | `./start.command clean`, and keep talking while it builds |
| Page errors after a click | Reload. Second time: switch to `demovideo.mov` and narrate over it |
| State is wrong / someone else's progress | `/profile` → Reset progress, or Delete account and sign up again |
| No internet in the room | Everything runs on localhost. Only the Vercel link needs the net — do not plan the demo around it |
| Projector cannot show the phone frame | Full browser window at 390px wide, dragged narrow, works too |
| You are 5 minutes over | Jump straight to slide 11, say the limits, and offer the rest in Q&A |

Never debug on stage for more than 15 seconds. Switch to the video, finish the
story, and fix it afterwards.

---

## 9. The last sentence

> "The first weeks decide whether you build momentum or lose it. momenTUM is
> four to six people, one small step a day, and a promise that nothing here is
> compulsory. What we would most like from you today: tell us whether the Bold
> quests are written too boldly, and what you would want to know about five
> strangers before you walk to the Mensa with them."

Then stop talking and let them ask.
