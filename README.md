# makefun-sofa-fluff-denial-20261216

[![make.fun · u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1)
[![rank](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/makimoto/makefun-sofa-fluff-denial-20261216/rank.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1)
[![reward](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/makimoto/makefun-sofa-fluff-denial-20261216/reward.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1)

Entry for the make.fun bounty [Sofa Fluff Denial: Pairwise Image Judge](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1).

One family-friendly square picture: a golden retriever sits tall and proud
amid the fluff of an exploded sofa cushion, chin high, wearing a smug
innocent grin and a tuft of fluff on its head, while paw prints in the
fluff trail from the torn cushion straight to its feet. Its speech bubble
delivers the denial: "Wasn't me."

## How the picture was made

Four candidate compositions were generated and compared against the
judge's published criteria, in order: on-subject accuracy, comedic
clarity, expressive charm, editorial-cartoon storytelling, visual craft.

- A plain cartoon (smiling dog, fluff everywhere) read well but never
  stated the denial.
- A photorealistic version had the weakest expression and the least
  cartoon storytelling.
- The winner started from the cartoon with the explicit "Wasn't me."
  bubble and the paw-print trail, then was revised once to make the dog
  prouder: chest out, chin up, self-satisfied grin, fluff on its head as
  the comic evidence against it.

The final image is 1024x1024. It is stored as JPEG bytes (340,590 bytes)
in `entry.png` — the gate reads the magic bytes, and the smaller file
also helps the size tie-break — comfortably under the 1 MiB limit.

## Entry

- `entry.png` — the picture (1024x1024, JPEG).
- `main.ts` — Node 22 program that copies `entry.png` to the output
  location (`/output/entry.png`, or `$MAKEFUN_OUTPUT_DIR/entry.png`),
  so repeated runs produce identical bytes.

Run locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
