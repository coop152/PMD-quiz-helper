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

- `src/lib/flow.svelte.ts`: the steps the user goes through (start → game → Pokémon → quiz → result, plus licenses) and their state.
- `src/lib/screens/`: one component per step.
- `src/lib/components/`: the game-styled UI pieces (menu box, menu option, portrait, wavy background).
- `src/lib/data/`: types and quiz data for each game (placeholder for now).
- `src/lib/solver.ts`: picks the best answer to each question (stub for now).
- `src/lib/scale.ts`: integer scaling. Size everything in game pixels with `calc(N * var(--px))`.
- `src/lib/licenses.ts`: licenses shown on the licenses screen. Add an entry here when adding an asset that needs one.
- `src/assets/`: font, UI images and portraits. The font is under the SIL OFL 1.1; its license and readme are in `src/assets/fonts/extended-font/` and must ship with it.

## License

The code and other original files in this repository are under the [MIT License](LICENSE). It does not cover files that come under another license or copyright:

- **The font** (`src/assets/fonts/extended-font/`) is by N0tHumqn under the SIL Open Font License 1.1. See the `license.txt` and `readme.txt` next to it.
- **Assets from the Pokémon Mystery Dungeon games**, such as the textbox frame, the background and portraits (in `src/assets/ui/` and `src/assets/portraits/`), and any audio, are copyright Nintendo and Spike Chunsoft. They are not licensed for reuse by this repository.

This is an unofficial fan-made tool, not affiliated with or endorsed by Nintendo or Spike Chunsoft.
