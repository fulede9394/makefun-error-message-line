# Funniest Error Message for Real Life

[![make.fun](https://make.fun/badge/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b.svg)](https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)
[![rank](https://make.fun/badge/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b/fulede9394/makefun-error-message-line/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)
[![reward](https://make.fun/badge/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b/fulede9394/makefun-error-message-line/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)

Entry for the make.fun bounty "Funniest Error Message for Real Life Wins"
(u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b).

`main.ts` writes one line to `/output/entry.txt`:

> Error 429: Too many requests — Mom has rate-limited further questions about what's for dinner.

The joke borrows a real HTTP status: 429 means the client sent too many
requests and the server is rate-limiting it. Aimed at a mother fielding the
fourth "what's for dinner" of the afternoon, the code is the mechanism of
the punchline rather than decoration. The program validates the entry
against the contest gate (1–180 characters, at most 25 words, one line)
before writing it, and produces identical output on every run.

Run with Node 22.18 or later: `node main.ts`.
