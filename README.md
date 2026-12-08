# PMD Personality Quiz Helper

Helps you get the Pokémon you want from the personality quiz in Pokémon Mystery Dungeon: Red/Blue Rescue Team and Explorers of Time/Darkness/Sky. See [PLAN.md](PLAN.md).

## Development

```sh
npm install
npm run dev    # start the dev server
npm run check  # type-check
npm run build  # production build in dist/
```

## Layout

- `src/lib/flow.svelte.ts`: the steps the user goes through (game → Pokémon → quiz → result) and their state.
- `src/lib/screens/`: one component per step.
- `src/lib/components/`: the game-styled UI pieces (menu box, menu option, portrait, wavy background).
- `src/lib/data/`: types and quiz data for each game (placeholder for now).
- `src/lib/solver.ts`: picks the best answer to each question (stub for now).
- `src/lib/scale.ts`: integer scaling. Size everything in game pixels with `calc(N * var(--px))`.
- `src/assets/`: font, UI images and portraits.
