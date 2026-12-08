# Departures

The whole window as an airport departures hall: your agents as flights on a split-flap board down the left, BOARDING when one needs you, EN ROUTE while it works, LANDED when it's done, and a jet bridge over the terminal. Click a flight to open its agent.

## What it holds

- `layouts/departures.json`, API 2: a column on a near-black gradient (`#121315` to `#0a0a0b`, 180°), with no Coral sidebar and no Coral top bar.
  - On the root: the theme `departures`, `"ui_font": "Helvetica Neue"`, terminal padding 14 × 10.
  - A 44 pt bar (12 pt in from the sides, gap 10): the mod with `role: "title"`, Coral's search (220 pt) and Coral's needs-you (64 pt).
  - Under it a row (10 pt in, gap 10):
    - the board, 548 pt wide, radius 10, `#0b0c0e`, a 1 pt `#24262b` border: the mod with `role: "board"`;
    - a column (gap 8) of Coral's tab strip (36 pt, the way to switch agents) over Coral's canvas. The canvas's `pane`: gap 8, radius 10, background `#101113`, a 1 pt `#24262b` border, a 1 pt warm-white focus line, `lone`, and a 40 pt `header` drawn by the mod with `role: "header"`, always shown.
- `themes/departures.json`: a warm black terminal, `#101113` ground, `#e9e3d3` text, an amber cursor.
- `mods/departures/`: `mod.json` (`slots: ["window"]`, API 1) and `view.js`. It reads only the `project`, `agents` and `pane` Coral gives every view and runs nothing; a click runs Coral's `agent.focus`, and the header's buttons run the tab's own `agent.face` and `tab.changes`.

## The mod

Every letter of the board is a tile (14 × 24 pt, `#202227`, radius 2) with a dark seam across its middle, mono semibold 13 pt, warm white `#f3e9cf`. Labels are small mono in `#8a8576`. Amber `#ffb020` is needs you, blue `#7fb4ff` working, green `#7bd88f` done.

- **title**: "DEPARTURES" in amber tiles, the project's name, and on the right a dot and count for BOARDING, EN ROUTE and LANDED.
- **board**:
  - Headings FLIGHT (5 tiles), DESTINATION (16), REMARKS (8).
  - Ten lines, always: the flights first, those that need you first, then working, idle, done; the rest blank tiles. With no agents, the first line says NO DEPARTURES. Past ten, "+N MORE FLIGHTS".
  - FLIGHT is the agent's name as a code ("Claude 1" is CL 01); DESTINATION what it's on, in capitals; REMARKS BOARDING (on lit tiles), EN ROUTE, LANDED or ON HOLD.
  - The lines are one area with pointer events: the line under the pointer lights its tiles, and a press opens that agent (`run("agent.focus", { tab })`).
  - At the foot, under a hairline: NOW BOARDING and the first agent that needs you in 28 pt bold, its gate (the branch's last part), what it's on, and "Please proceed to your agent."; else NEXT UP with the first at work; else ALL FLIGHTS / On time.
- **header** (each side of the terminal): GATE and the branch in amber, the agent's name, what it's on (not when the side is narrow), and on the right its status with a dot, Chat or Terminal while the tab has both faces, and Changes.

## Check

- A press on a flight opens that agent's tab.
- Coral's needs-you, search and tab strip stay on screen; nothing else of Coral's chrome shows.
