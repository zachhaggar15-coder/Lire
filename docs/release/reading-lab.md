# Sorlio Reading Lab: 20 follow-on items

Public guide: /reading-lab. This phase adds distinct activities alongside the existing five A2/B1 practice guides, without enabling analytics, uploading user data, changing billing/ads or releasing an APK.

| # | Item | Status / scope |
| - | - | - |
| 1 | Human-recorded audio | **Blocked:** No verified exact-passage native recording plus reuse rights. This change does not simulate or label device speech as a human recording. |
| 2 | Speed and sentence loops | Implemented for installed local French synthetic voices. Five labelled speeds, selected sentence, one or three plays and a stop control. |
| 3 | Printable reading cards | Implemented, seven cards; print or save as PDF. |
| 4 | False-friends clinic | Implemented with currently/actually and attend/assist distinctions and Academy references. |
| 5 | Graded phone dialogue | Implemented; A2 appointment rescheduling with check. |
| 6 | Regional context | Implemented; Québec convenience shop and Romandy septante examples with Usito and Academy sources. |
| 7 | Topic filters | Implemented with visible result count. |
| 8 | Independent word-count filters | Implemented separately from topic, collection and CEFR. |
| 9 | Inline grammar toggle | Implemented, one annotated in-context construction per reading. |
| 10 | Sentence ordering | Implemented, first three sentences, keyboard-operable controls and feedback. |
| 11 | Optional dictation | Implemented only when an installed French voice is available; synthetic, accents checked but punctuation ignored. No cloud voice fallback. |
| 12 | Vocabulary export | Implemented on click as local CSV. Includes term, meaning and part of speech only; no automatic export, notes or imported passages. |
| 13 | Editorial offline pack | Implemented, one self-contained versioned HTML download with no required assets or connectivity; source links are optional online references. |
| 14 | Keyboard navigation | Implemented only while a passage paragraph has focus: J/K for next/previous and D for glossary. No global character shortcuts. |
| 15 | Typography and spacing presets | Implemented for the Lab; standard serif, larger/spacious and plain sans. No app-wide setting changed. |
| 16 | Episodic graded mystery | Implemented, two A2 episodes and a B1 conclusion. |
| 17 | Worksheet and separate answers | Implemented as separately printable pages. |
| 18 | Correction feedback | Implemented as draft-in-browser plus explicit copy. No messaging or submission channel enabled. |
| 19 | Thematic collections | Implemented, three authored collections filter independently of topic/length, with mystery episodes linked. |
| 20 | Local progress export | Implemented on click as local CSV, limited to public practice titles and states. No account, dates, contact info or third-party text. |

## Release checks

Validate pinned Vercel Preview plus npm test, if an exact writable checkout is available. Test topic plus text length in combination, a source link and grammar highlight, keyboard paragraph movement and dictionary focus, correct sentence order, downloads and independent worksheet/answer routes. Test audio only on a browser with a verified available local French voice; lack of a local voice should show a usable text-only fallback. Verify browser print flow is user-initiated. Smoke a clean guest Reading Lab path with no analytics opt-in, upload, or sign-up and test export using non-sensitive sample data only. No manual actions against a production customer profile.

Only the web Reader UI and a public practice resource are changed. Preview responses/canonicals and tests do not represent a shipped Android APK or a published live feature until production deploy.
