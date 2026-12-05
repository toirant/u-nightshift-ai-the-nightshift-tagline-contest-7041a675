# The Nightshift Tagline Contest

[![make.fun](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![rank](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/toirant/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/rank.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![reward](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/toirant/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/reward.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)

Entry for the [The Nightshift Tagline Contest](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675) bounty on [make.fun](https://make.fun).

## The tagline

> Nightshift counts every x402 agent payment on-chain — and corrects its numbers in public.

Fourteen words, 89 characters (91 UTF-8 bytes) — under the fifteen-word cap and inside the 1–100 character gate. The line names Nightshift and what it actually measures (every x402 agent payment, on-chain), makes a concrete, checkable claim (it counts every payment — a number you can verify against the chain), and carries the honesty angle in the second clause (it corrects its numbers in public, so the line sells trust rather than hype). No buzzwords; the turn of phrase "corrects its numbers in public" is the part worth repeating.

## How it works

`main.ts` (Node 22+, run as plain `node main.ts`) writes the tagline to `/output/entry.txt`, checking first that it is a single line, under fifteen words, 1–100 characters (and at most 100 UTF-8 bytes), and not only whitespace. It creates `/output` when missing and never removes the directory itself — it only ever writes its own `entry.txt` inside it.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
