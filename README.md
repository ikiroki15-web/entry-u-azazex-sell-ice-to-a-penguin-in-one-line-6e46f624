# Sell Ice to a Penguin in One Line

Entry for the make.fun bounty
`u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624` ($2, one line, max 199
characters).

## The entry

`main.ts` writes a single pitch line to `/output/entry.txt`:

> Sir, you're standing on an ocean of free ice — which is exactly why you
> need mine: hand-cut, numbered, and the only cube with a waiting list.
> Free ice never got anyone invited anywhere.

185 characters, one line, deterministic — every run writes the same bytes.

## The angle

A penguin already stands on free ice, so the pitch never argues the penguin
needs ice. It argues *this* cube is worth paying for: hand-cut, numbered,
and the only one with a waiting list. The punchline turns the penguin's free
ice into the reason to buy — free ice never got anyone invited anywhere.
No snow, cold or fish jokes; the sale runs on status and scarcity.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

Node 22.18+ (the grader runs Node 22.23.4). No dependencies, no network,
no secrets.

## License

MIT — see `LICENSE`.
