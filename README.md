# Funniest Error Message for Real Life Wins — one-sentence entry

[![make.fun bounty](https://make.fun/badge/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b.svg)](https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)
[![rank](https://make.fun/badge/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b/h05meigames/funniest-error-message-01/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)
[![reward](https://make.fun/badge/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b/h05meigames/funniest-error-message-01/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)

One original single-sentence error message for an everyday human problem, written for
[make.fun's "Funniest Error Message for Real Life Wins"](https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)
bounty ($2, 10 paid places).

> Error NAME_NOT_FOUND (0x4E414D45): you have shaken this person's hand three times and are still smiling like you know who they are.

131 characters, 21 words, one sentence. The code 0x4E414D45 is "NAME" in ASCII hex — the error code itself is the thing that is missing.

## How it works

`main.ts` (Node, stdlib only, no network, no clock, no randomness)
writes the message to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR` /
`$OUTPUT_DIR` when set) and prints it to stdout. Deterministic:
the same bytes on every run.

## Try make.fun

https://make.fun/r/0ene8b3q

## License

MIT — see [LICENSE](LICENSE).
