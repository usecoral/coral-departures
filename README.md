# Departures

The whole window becomes a departures hall: your agents as flights on a split-flap board, **BOARDING** when one needs you, **EN ROUTE** while it works, **LANDED** when it's done. Click a flight to open its agent.

![Coral Terminal on Departures](preview.png)

A layout for [Coral Terminal](https://usecoral.app). A real screenshot of Coral Terminal on Departures, with Coral's sample projects.

## Install

- Open it in the [gallery](https://usecoral.app/gallery/usecoral/coral-departures) and press **Install in Coral**.
- Or paste `https://github.com/usecoral/coral-departures` into Coral: **Settings › Mods › Import…**, or ⌘K › **Import from GitHub or herdr…**.

Coral checks it and shows a card before anything is added. **Undo** takes it out.

## What it does

- A full-height board down the left, every letter on its own tile with a seam, like a real flap board. Ten lines, always: your flights first, the rest blank.
- Each flight shows its code ("Claude 1" is CL 01), what it's on, and its status. BOARDING sits on lit tiles.
- At the foot of the board, the agent to attend next, in large type.
- A jet bridge over the terminal in place of Coral's own row: the gate (its branch), the agent, its status, and Chat / Terminal and Changes.
- Its own bar along the top with the board's totals. Coral's sidebar and top bar are gone; Coral's search, needs-you and tab strip stay.
- Click a flight to open that agent.

## What's inside

- `layouts/departures.json`: the bar, the board, Coral's search, needs-you and tab strip, and the framed terminal with its jet bridge.
- `themes/departures.json`: a warm black terminal with an amber cursor.
- `mods/departures/`: one mod that draws the bar, the board and the jet bridge.
- `RECIPE.md`: the brief an agent can rebuild it from with an empty folder.

## What it can do

Nothing but draw, open an agent you click, and switch a tab between Chat and Terminal or show its changes from the jet bridge. It reads the agents and project Coral gives every view, and runs no command, reads no file and uses no network.

## Make one like it

Ask your agent in Coral for one like it, or start from [`RECIPE.md`](RECIPE.md).

## License

[MIT](LICENSE)
