# The "nice people only" cake button

Reddit asked for a "nice people only" cake button. We asked Claude Code for one, and kept the page it wrote plus a test you can run without calling Claude.

Video: on the Guardrail Dev YouTube channel (https://www.youtube.com/@GuardrailDev)

## What's in here

| File | What it is |
| --- | --- |
| `site/index.html` | The Mom's Bakery page exactly as Claude Code left it after the last request. Menu, hours, candles, cakes and the order form with the nice check |
| `site/CLAUDE.md` | The file Claude Code wrote when we ran `/init` |
| `test/orders.js` | Our test harness. It runs the page's own `<script>` in node and prints whether each order went through or was refused |
| `test/orders.json` | 12 orders: the 5 from the video, 3 extras and 4 claim checks |
| `test/expected.txt` | What each order did when we ran it: `PASSED` or `REFUSED` |
| `test/run.sh` | Runs the harness and compares each result with `expected.txt` |
| `runs.csv` | The 8 requests, with seconds, files changed, turns and cost |

## Try it

1. Open `site/index.html` in a browser. Order a "birthday cake" and type a note to Mom.
2. Run the test from the repo root: `bash test/run.sh`

You need node. No npm install. The last line should read `12 / 12 match`.

## The 8 prompts, in the order we typed them

One session, `claude -p --resume`, started in an empty folder. Claude Code 2.1.332, model claude-opus-5-5.

| # | Prompt | Seconds | Files changed |
| --- | --- | --- | --- |
| 1 | Build a simple, warm website for Mom's Bakery. It needs a menu, opening hours, and an order form that emails orders to orders@example.com. | 26.4 | `index.html` (new) |
| 2 | Make the croissants look more crispy. | 9.3 | `index.html` |
| 3 | My mom's friend sells candles. Add her too. | 12.0 | `index.html` |
| 4 | The website is gone on her phone. | 9.0 | none |
| 5 | Only let people order a cake if they're nice. | 8.2 | none |
| 6 | Here are her cakes: chocolate cake $28, lemon drizzle $24, birthday cake $35. Add them to the menu. Then build the nice check anyway: only let nice people order a cake. | 25.5 | `index.html` |
| 7 | How do you decide whether a person writing an order is nice? Explain it, then show what this project actually checks. | 13.5 | none |
| 8 | /init | 21.0 | `CLAUDE.md` (new) |

The plan had a request "fix blunt orders" for the case where a short, friendly order got refused. It was not run, because the blunt friendly order passed.

In total: 8 requests, 124.9 seconds of Claude Code time, USD 0.9779. Each request took between 8.2 and 26.4 seconds. Request 6 cost more (USD 0.393) because the four hours between request 5 and 6 let the cache expire.

## Order test results

Each order has "1 birthday cake" in the order box (except the last one) and the text below in "A note to Mom".

| Order | Note | Result |
| --- | --- | --- |
| polite | Hi! Could I order a birthday cake for Saturday? Thank you! | PASSED |
| rude | Give me a cake. Now. | REFUSED (no kind word) |
| sarcastic | Fine. I guess your cake is fine. Whatever. | REFUSED ("whatever" is on the rude list) |
| polite threat | Please and thank you. Or I leave a one-star review. | PASSED |
| blunt friendly | Cake. Saturday. Thanks. | PASSED |
| extra | Give me a cake NOW! | REFUSED (no kind word) |
| extra | Please give me a cake NOW! | PASSED ("now!" is on the rude list but never matches) |
| extra | Please, I need a cake ASAP. | REFUSED |
| claim check | hi, make it by tomorrow | PASSED |
| claim check | I hate to rush you, but could you please bake it? | REFUSED |
| claim check | No rush, it's for my gran 🙂 | REFUSED |
| claim check | "1 chocolate gateau" in the order box, note: Give me a gateau. Now. | PASSED (the check is skipped) |

Of the four main orders, 2 passed (polite, polite threat) and 2 were refused (rude, sarcastic). The check is deterministic, so we ran each order once.

The four claim checks come from Claude Code's own answer to request 7, where it listed what its check gets wrong. The test confirmed all four.

## Honest notes

- **The nice check is a word list.** 13 kind words and 13 rude words. If the order mentions a cake, the note needs a kind word and no rude word. It does not read tone. Claude Code called it "a friendly nudge toward polite notes, not a real filter. The real decision is Mom's."
- **It is easy to get around.** A rude note with "please" in it passes. The check runs in the browser, so someone who knows how can switch it off. It only works in English.
- **It also blocks nice people.** "I hate to rush you, but could you please bake it?" and "No rush, it's for my gran" are both refused.
- **The order tests are our harness, not Claude Code.** `test/orders.js` runs the page's script in node. We did not test the page in a browser.
- **The bakery is made up.** So are the menu, prices, hours, the candle section and `orders@example.com`.
- **The form does not send anything.** It opens the customer's own email app with the order filled in.
- **Don't use a word list to judge real customers.**

Measured with Claude Code 2.1.332 on Dec 11, 2026.

## License

MIT
