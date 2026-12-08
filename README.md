# Departures

Your agents as flights on an airport split-flap board: **BOARDING** when one needs you, **EN ROUTE** while it works, **LANDED** when it's done. Click a flight to open its agent.

![Coral Terminal on Departures](preview.png)

A layout for [Coral Terminal](https://usecoral.app). A real screenshot of Coral Terminal on Departures, with Coral's sample projects.

## Install

- Open it in the [gallery](https://usecoral.app/gallery/usecoral/coral-departures) and press **Install in Coral**.
- Or paste `https://github.com/usecoral/coral-departures` into Coral: **Settings › Mods › Import…**, or ⌘K › **Import from GitHub or herdr…**.

Coral checks it and shows a card before anything is added. **Undo** takes it out.

## What it does

- Every letter sits on its own tile with a seam, like a real flap board.
- Up to five flights, the ones that need you first. Each shows its code ("Claude 1" is CL 01), what it's on, its branch as the gate, and its status.
- BOARDING blinks, and stays still when Reduce Motion is on.
- Beside the board, the agent to attend next, in large type.
- Click a flight to open that agent.
- Coral's sidebar, search and needs-you stay on screen.

## What's inside

- `layouts/departures.json`: the board across the top, Coral's sidebar, search and needs-you, and a framed terminal.
- `themes/departures.json`: a warm black terminal with an amber cursor.
- `mods/departures/`: one mod that draws the board.
- `RECIPE.md`: the brief an agent can rebuild it from with an empty folder.

## What it can do

Nothing but draw, and open an agent you click. It reads the agents and project Coral gives every view, and runs no command, reads no file and uses no network.

## Make one like it

Ask your agent in Coral for one like it, or start from [`RECIPE.md`](RECIPE.md).

## License

[MIT](LICENSE)
