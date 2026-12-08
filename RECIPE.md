# Departures

Your agents as flights on an airport split-flap board across the top of the window: BOARDING when one needs you, EN ROUTE while it works, LANDED when it's done. Click a flight to open its agent.

## What it holds

- `layouts/departures.json`, API 2: a column on a near-black ground (`#0b0c0e`).
  - At the top, a 236 pt block `board` holding the mod with `props: { "role": "board" }`.
  - Under it a row (8 pt in from the sides, gap 8): Coral's sidebar (248 pt), and a column of a 34 pt strip (Coral's search, and its needs-you at 64 pt) over Coral's canvas.
  - The canvas's `pane`: gap 6, radius 8, a 1 pt `#2a2b2f` border, a 1 pt warm-white focus line, `lone`.
  - On the root: the theme `departures`, terminal padding 12 × 10.
- `themes/departures.json`: a warm black terminal, `#101113` ground, `#e9e3d3` text, an amber cursor.
- `mods/departures/`: `mod.json` (`slots: ["window"]`, API 1) and `view.js`. It reads only the `project` and `agents` Coral gives every view and runs nothing; a click runs Coral's `agent.focus`.

## The board

- Every letter is a tile (15 × 24 pt, `#202227`, radius 2) with a dark seam across its middle, in mono semibold 14 pt, warm white `#f3e9cf`.
- Top row: "DEPARTURES" in amber tiles, the project's name, and on the right "N BOARDING".
- Headings in small mono: FLIGHT (6 tiles), DESTINATION (20), GATE (8), REMARKS (8).
- Up to 5 flights, those that need you first, then working, idle, done; "+N MORE" in the top row past 5.
  - FLIGHT: the agent's name as a code, "Claude 1" is "CL 01".
  - DESTINATION: what it's on, in capitals, cut to 20.
  - GATE: the last part of its branch, dim.
  - REMARKS: BOARDING (amber, its letters blink, still under Reduce Motion), EN ROUTE (blue), LANDED (green), ON HOLD (dim).
- With no agents, one row: NO DEPARTURES.
- Beside the board: NOW BOARDING and the first agent that needs you, large, with what it's on and "Please proceed to your agent."; else NEXT UP with the first at work; else ALL FLIGHTS / On time.
- The rows are one area with pointer events: the row under the pointer lights its tiles, and a press opens that agent (`run("agent.focus", { tab })`).

## Check

- A press on a row opens that agent's tab.
- Coral's needs-you, search and tab switching stay on screen.
