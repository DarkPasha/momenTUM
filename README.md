# momenTUM

Website that helps new TUM students build social connections in their first
weeks, one small quest at a time. Student project for the TUM course
**Human-Centered AI Design (HCAD), WiSe 2026/27**. Not an official TUM product.

> The first weeks decide whether you build momentum or lose it.

## Why a website and not an app

Distribution through app stores would cost us time, money and a review process.
momenTUM is a normal website: one link, works on every phone, and it can be
installed to the home screen later (PWA manifest is already in place).

## Getting started

Double click `start.command` in Finder, or run it in a terminal:

```bash
./start.command
```

It installs what is missing, starts the server and opens the site in your
browser. Stop it with Ctrl+C. If the site is already running it just opens the
browser again. `./start.command clean` throws away the build cache first.

The long way is the same thing by hand:

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Script          | What it does                     |
| --------------- | -------------------------------- |
| `npm run dev`   | Development server               |
| `npm run build` | Production build                 |
| `npm start`     | Serves the production build      |
| `npx eslint .`  | Lint                             |

Requires Node 20 or newer (installed here with `brew install node`).
`npm install` is only needed the first time and after someone adds a package.

### If something looks broken

Next.js keeps a build cache in `.next`. After renaming an export, switching
branches or killing the server hard, that cache can get out of step and you
see errors that do not match the code ("Cannot read properties of undefined").
Then:

```bash
./start.command clean
```

The `.next` folder is not in git, so deleting it is always safe.

### Keep the project out of iCloud

The project lives in `~/Projects/momenTUM`. It used to sit in `~/Documents`,
which iCloud synchronises, and that broke the dev server: iCloud left copies
like `CURRENT 3` in the build cache and Turbopack refused to start ("Loading
persistence directory failed"). Do not move it back into `~/Documents`,
`~/Desktop` or any other synced folder. Git is our backup, not iCloud.
`start.command` still removes such copies before each start, just in case.

## Putting it online

The site is hosted on the free Hobby plan at Vercel. `main` is the production
deploy, every other branch gets its own preview URL, and every `git push`
rebuilds. There is nothing to configure: no environment variables yet, because
accounts and quest progress still live in the browser.

Setting it up once, in the Vercel dashboard:

1. vercel.com, "Continue with GitHub".
2. "Add New Project", pick `momenTUM`. The repository can stay private.
3. "Deploy". Framework, build command and output folder are detected.

Run `npm run build` before you hand the link to anyone: the dev server is more
forgiving about type errors than the production build, so a page that works on
localhost can still fail to deploy. The Hobby plan does not allow commercial
use, which a course project is not.

One thing for the privacy notice: Vercel is a US company and its server logs
see IP addresses. No answers and no quest data leave the browser, but `/privacy`
should say that the hosting provider sees the requests.

## Routes

| Route      | Screen                                                              |
| ---------- | ------------------------------------------------------------------- |
| `/`        | Public landing page explaining the idea                             |
| `/privacy` | Privacy notice, linked from the consent box on the sign-in page     |
| `/signin`  | TUM address + consent, then a six digit code                        |
| `/welcome` | Onboarding: name, campus, degree program, language, interests       |
| `/today`   | Momentum card, the sidequest of the day, the group quest of the week |
| `/quests`  | All solo sidequests, filtered by difficulty                         |
| `/group`   | Members, weekly quest with time and place, chat link, safety        |
| `/profile` | Data, settings, steps so far, counseling contacts, account          |
| `/support` | Counseling contacts, reached from the Today screen and the profile  |

## Project structure

```
app/
  layout.tsx          Font, metadata, PWA manifest, Auth + Language provider
  globals.css         Design system: colors, radii, components
  page.tsx            Public landing page
  privacy/page.tsx    Privacy notice (read before sign-in)
  signin/page.tsx     TUM address, consent tick box, code
  welcome/page.tsx    Onboarding after the first verification
  (app)/layout.tsx    Mobile column, navigation, account guard, providers
  (app)/today|quests|group|profile|support/page.tsx
components/
  BottomNav.tsx       Today / Quests / Group / Profile
  RequireAccount.tsx  Sends students without an account to the sign-in page
  LanguageSwitch.tsx  English / Deutsch, before and after sign-in
  InterestPicker.tsx  Interest chips, used in onboarding and on the profile
  InterestsCard.tsx   Interests on the profile, with edit and save
  MomentumCard.tsx    Level, XP, progress bar (hidden in calm mode)
  QuestCard.tsx       One quest with Accept / Mark as done / Skip / Swap
  DifficultyBadge.tsx Easy green, Medium orange, Bold navy
  SupportCard.tsx     Counseling contacts
  OffersCard.tsx      The offers that already exist at TUM
lib/
  types.ts            Shapes that mirror the planned Supabase tables
  data.ts             Quests, group quests, interests, the member pool
  quests.ts           The endless quest stream (see below)
  i18n.tsx            Every interface string in English and German
  support.ts          Counseling contacts and existing TUM offers
  auth.tsx            Accounts, session, the TUM address check
  progress.tsx        XP, level, quest status, the sidequest of the day
  group.tsx           Matching, weekly quest, block / report / leave
  dates.ts            Day key and "how many days ago"
  storage.ts          The only file that touches localStorage (6 stores)
                      Quest rows, group and daily pick are per account
```

## Quests never run out

Every difficulty is selectable from the first minute: nothing is locked behind
a level. Our hand-written quests from `lib/data.ts` come first, and after those
`lib/quests.ts` keeps building new ones from sentence templates plus a list of
places ("Say hi to someone {place}" x "in the Mensa line"). So finishing quests
always pulls new ones into the list instead of emptying it.

Each generated quest has a stable id (`gen-easy-12`) that encodes exactly how
it was built, so it can be rebuilt from its id alone - that is what makes XP
and the completion history work without a database.

## Two languages

Every string exists in English and German, side by side in `lib/i18n.tsx`
(`"nav.today": { en: "Today", de: "Heute" }`), and so does every quest text in
`lib/data.ts` and `lib/quests.ts`. Components call `t("some.key")`; TypeScript
rejects a key that does not exist. The language is picked during onboarding and
belongs to the account, so it will follow a student to another device once the
backend is there. English is the default, because a student who cannot read
German must not be locked out.

## One sidequest per day

The Today screen shows exactly one sidequest, and it stays the same until
tomorrow (`lib/progress.tsx` writes the pick into `dailyStore` with the date).
Swapping is allowed as often as you like, finishing it does not pull in a new
one - whoever wants more opens the Quests page, which has the whole stream.

## Groups

`matchGroup()` in `lib/group.tsx` picks four to six students from the same
campus, sorted by how many interests they share with you. Our pool lives in
`lib/data.ts` (four of them are the personas from the concept); Campus
Weihenstephan has only two students on purpose, so the "your group is still
forming" state is visible in a demo. With Supabase this becomes a query.

The group gets one quest per week with a suggested time and place. The week is
counted from `formedAt`, and the quest id carries it (`group-mensa:w3`), so the
same quest can come round again later and still be counted separately in
`quest_completions`.

Safety works without a backend: blocking hides a member locally, reporting
stores the reason on the device and blocks the person as well, leaving the group
empties it, and "match me with a new group" avoids the people you just left. If
nobody has taken a group quest for two weeks, the group page offers a fresh
group.

## Accounts and TUM verification

momenTUM is only for TUM students, so the only way in is a TUM address:
`@tum.de` or `@mytum.de`, checked in `isTumEmail()` in `lib/auth.tsx`.
Addresses of chairs and institutes (`@mw.tum.de` and friends) are rejected on
purpose - widening that is a one line change to the regex.

The flow is: TUM address + consent -> six digit code -> onboarding (name,
campus, degree program, language, interests) -> the app. Nothing is stored
until the privacy notice at `/privacy` is ticked. Signing in again with the same address skips
onboarding. The profile page has sign out, reset progress and delete account.

**There is no mail server yet.** The code is shown on screen instead of being
emailed, and accounts live in the browser (`lib/storage.ts`), which is enough
for usability tests and a Wizard of Oz prototype. With Supabase the two steps
collapse into one magic link and only `lib/auth.tsx` and `lib/storage.ts`
change; `accountsStore` becomes the `users` table and `sessionStore` becomes
the Supabase session. Note for a real field test: the built-in mailer of the
Supabase free plan only sends a handful of mails per hour, so we would need an
SMTP service (Resend, Brevo) on top.

Quest progress belongs to the account, not to the device: `completionsStore`
keeps one list per TUM address, so several test persons can use the same
browser one after another without seeing each other's progress. Deleting an
account deletes its rows with it. In Supabase this becomes the `user_id`
column plus Row Level Security.

Students can change their interests at any time on the profile page
(`components/InterestsCard.tsx`). Name, campus and degree program are fixed
for now - `updateAccount()` in `lib/auth.tsx` already takes them.

## Current state

Frontend only. Accounts, the session, quest progress and the group live in the
browser; group mates come from the pool in `lib/data.ts`. You can sign up with a
TUM address, accept the privacy notice, go through onboarding in German or
English, get matched into a group, do the sidequest of the day and the quest of
the week, block or report someone, leave and get a new group. That is enough for
the usability tests and for a "Wizard of Oz" prototype where groups are formed
manually.

Not built yet: Supabase (real magic link mails, Postgres with Row Level
Security), so groups are matched against a fixed pool and reports stay on the
device. `lib/storage.ts`, `lib/auth.tsx`, `lib/group.tsx` and `lib/types.ts`
are the files to touch when the backend arrives. Two things still need us, not
code: the web addresses in `lib/support.ts` have to be checked by hand, and the
student councils cannot add their own campus events yet - for now we put them
into `GROUP_QUESTS` ourselves.

## Design

Plus Jakarta Sans. TUM blue `#0065BD` for group quests, orange `#C2560B` for
solo sidequests, dark navy `#10233A` for text and the momentum card, light
background `#F3F6FA`. Difficulty badges: easy green `#0B6E5B`, medium orange
`#C2560B`, bold navy `#10233A`. Mobile first (390px), 44px touch targets.

## Privacy and well-being

No location data, no photos, no proof of any kind. In this version no data
leaves the browser. The privacy notice at `/privacy` says what is stored and
why, the sign-in page cannot be completed without ticking it, and the profile
page deletes everything on request. Study data is deleted after the evaluation.
Secrets go into `.env.local` (see `.env.local.example`) and are never committed.

momenTUM makes no therapeutic claims. The counseling contacts in
`lib/support.ts` are shown in the profile at all times and on `/support`, which
the Today screen links to with a quiet "Not feeling great today?". **Their web
addresses are still empty on purpose** - we fill them in only after checking
each one, because sending someone who is not doing well to a guessed link would
be worse than showing none.

Students can hand us an anonymous quest log from their profile (one line per
quest: difficulty, status, day, plus a fresh random id). That file is what the
evaluation needs, and sending it stays their decision.
