# GenAI log

The course requires us to document where and how generative AI was used.

| Date       | Tool                   | What                                                                                             | How we handled it                                                                                              |
| ---------- | ---------------------- | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| 2026-10-26 | Claude Code (Opus 5)   | First version of the website: Next.js setup, design system in `app/globals.css`, the four screens (`/today`, `/quests`, `/group`, `/profile`), landing page, quest/progress logic in `lib/`, seed quests in `lib/data.ts`, README. | Prompted with our concept (`CLAUDE.md`). We reviewed the generated code, can explain every file, and keep editing it by hand. Quest wording and colors come from our own mockup. |

| 2026-10-26 | Claude Code (Opus 5)   | Removed the level locks and added the endless quest stream in `lib/quests.ts`, including the sentence templates the new quests are built from. | Our decision to drop the locks. We wrote the brief, reviewed the template wording and tested that the stream keeps refilling. |

| 2026-10-26 | Claude Code (Opus 5)   | Account system: TUM address check, code verification, onboarding, session and route guard (`lib/auth.tsx`, `lib/storage.ts`, `app/signin`, `app/welcome`, `components/RequireAccount.tsx`). | Our decision to start without a mail server. We reviewed the TUM domain rules and tested which addresses are accepted. |

| 2026-10-26 | Claude Code (Opus 5)   | Quest progress per account instead of per device (`lib/storage.ts`, `lib/progress.tsx`) and editable interests on the profile page. | Our request after noticing that several test persons share one browser during usability tests. We checked the separation with a test of the storage code. |

| 2026-11-01 | Claude Code (Opus 5)   | Second pass over the app against our `Conceptualization.docx` requirements: German/English interface (`lib/i18n.tsx`, all quest texts bilingual), privacy notice `/privacy` with a consent tick box before sign-in, counseling contacts (`lib/support.ts`, `/support`), group matching from a member pool with weekly quest incl. time and place (`lib/group.tsx`), block / report / leave / re-match, group chat link, one sidequest per day, norm notes for international students, calm mode, buddy opt-in, anonymous quest log export. | We went through the requirement tables ourselves and told Claude which rows to build. Two decisions stayed ours: no level lock for Bold quests, and the "ask a question in the lecture" quest stays in. German wording reviewed by us; the counseling web addresses are left empty on purpose until we verified them. |

| 2026-11-07 | Claude Code (Opus 5)   | First draft of the evaluation instrument `text/survey-1.md`: 24 items on the first weeks at TUM plus feedback on the prototype, split into a part before and a part after the demo, with the rationale per item and the list of items repeated in round 2. | Our brief: one five minute questionnaire that covers both the problem space and the prototype. We decide the final wording, the sample and the order; the loneliness items are the three item UCLA short form and we verify the citation ourselves before it goes into the report. |

Add a row whenever substantial code or text is generated.
