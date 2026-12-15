# Implementation status — the quick round

For the agenda item *"Quick round of introductions of the current
implementation status (Figma, dummy database, …)"*. This is the short spoken
contribution, not the demo. The demo has its own file
(`demo-session-guide.md`).

The live site is **momentumvercel**.

For the slide: `implementation-status.png` is the graphic version of this file
(2400 x 1350, 16:9), built by `make-status-graphic.py`. The data model behind it
is `uml-domain-model.png`, the UML class diagram built by `make-uml-diagram.py`
from `lib/types.ts`.

---

## The 30 second version

> "momenTUM is a running website, not a mockup. We skipped Figma and built the
> design system straight in code, so what you see is the real thing on a real
> phone: nine screens, English and German, sign-in with a TUM address, a
> matched group, quests, profile. It is deployed at momentumvercel —
> every push rebuilds. What is not there is the backend: accounts, progress
> and the group live in the browser, and the group mates are a fixed pool we
> wrote ourselves. So: frontend complete, backend planned, and ready to be run
> Wizard of Oz for the first user tests."

## The 90 second version — add these three sentences

> "Two decisions behind that. First, no Figma: our mockup was simple enough
> that clicking it in code was not slower than drawing it, and it means
> usability tests happen on the real interaction instead of on hotspots. The
> price is that layout alternatives are more expensive for us to try than for a
> team in Figma, and we know it."
>
> "Second, no dummy database: `lib/storage.ts` is the only file that touches
> localStorage, and the shapes in `lib/types.ts` are already the planned
> Supabase tables — `users`, `groups`, `group_members`, `quests`,
> `quest_completions`, `reports`. So the backend swap touches four files, not
> the whole app. Quest progress already belongs to an account rather than to
> the device, because several test persons share one browser during a usability
> test."
>
> "What we are missing is not code: a moderation path for reports, and
> counseling links we have verified by hand. Both block real users, neither
> blocks a usability test."

---

## The status table, if someone wants it precise

| Layer | State | Detail |
| ----- | ----- | ------ |
| Design | **Built, no Figma** | Design system in `app/globals.css`: TUM blue, navy, orange, difficulty badges, mobile first at 390px, 44px touch targets |
| Frontend | **Complete** | Next.js 16 / React 19, nine routes: `/`, `/signin`, `/welcome`, `/today`, `/quests`, `/group`, `/profile`, `/support`, `/privacy` |
| Languages | **Complete** | Every interface string and every quest text in English and German; the language belongs to the account |
| Quests | **Complete** | Hand-written quests from the concept plus a generated stream that never runs out; three difficulties, none locked |
| Groups | **Working against a fixed pool** | Matching by campus and shared interests, 4 to 6 members, one quest per week with time and place, block / report / leave / re-match, inactive-group state |
| Auth | **Working without mail** | `@tum.de` / `@mytum.de` check, consent before anything is stored, six digit code printed on screen instead of mailed |
| Data | **Browser only, no dummy DB** | `lib/storage.ts`, six stores, per account; `lib/types.ts` already mirrors the planned Supabase tables |
| Backend | **Planned, not built** | Supabase free plan, EU region: auth, Postgres, Row Level Security |
| Hosting | **Live** | Vercel free plan, `main` is production, every push rebuilds, every branch gets a preview URL |
| Evaluation | **Instrument written, not yet run** | `text/survey-1.md` (24 items, split before and after the demo) and the anonymous quest log export in the profile |
| GenAI | **Documented** | `GENAI_LOG.md`: every session, what it produced, which decisions stayed ours |

---

## Tone

Other teams will say "Figma" and "dummy database", and a running deployment
sounds like a flex if you say it the wrong way. Do not list what you have —
name the route you took and what it cost you:

- We traded cheap layout alternatives for real interaction.
- We traded multi-device accounts for not spending the semester on auth.
- We have no backend, so nothing on screen is a real student yet.

That sentence — *"nothing on screen is a real student yet"* — is the one that
keeps the room honest about what a working prototype is worth.

## Three things we would like from the round

1. Whether anyone has a moderation path for reports that works for two people.
2. Whether interest-based matching is the right criterion, or whether
   "everyone here is new too" is the stronger signal.
3. Whether another team has verified counseling or support links we could reuse
   instead of checking every one ourselves.
