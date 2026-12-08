// Departures: your agents as flights on an airport split-flap board. It draws three places of the window: the
// bar along the top (role "title"), the board down the left (role "board") and the jet bridge over each side of the
// terminal (role "header"). An agent that needs you is BOARDING, on lit tiles; one at
// work is EN ROUTE; one that finished has LANDED. Click a flight to open its agent. Reads only the agents, project
// and pane Coral gives every view; runs nothing.
import { stack, row, text, shape, spacer, layer, button } from "coral/primitives";
import { run } from "coral/host";

const ground = "#0b0c0e", tile = "#202227", tileLit = "#2c2f36", seam = "#0b0c0ecc";
const ink = "#f3e9cf", dim = "#8a8576", soft = "#a8a291", amber = "#ffb020";
const remarks = {
  needsYou: { words: "BOARDING", color: amber, blink: true },
  working: { words: "EN ROUTE", color: "#7fb4ff" },
  done: { words: "LANDED", color: "#7bd88f" },
  idle: { words: "ON HOLD", color: dim },
};
const order = { needsYou: 0, working: 1, idle: 2, done: 3 };
const ROWS = 10, W = 14, H = 24, GAP = 2, ROW_GAP = 6, COL_GAP = 14;
const cols = { flight: 5, dest: 16, remark: 8 };

const sorted = (agents) => [...(agents || [])].sort((x, y) => (order[x.status] ?? 2) - (order[y.status] ?? 2));
const count = (agents, status) => (agents || []).filter((a) => a.status === status).length;

// One letter on its tile. `lit` is a brighter tile: the row under the pointer, and a flight boarding now.
function flap(ch, color, key, o) {
  const w = o.w || W, h = o.h || H;
  return row({ key, width: w, height: h, radius: 2, fill: o.lit ? tileLit : tile, align: "center", decorative: true },
    ch === " " ? null : text(ch, { font: "mono", size: o.size || 13, weight: "semibold", color, width: w, align: "center" }));
}

// A word on its tiles, with the seam drawn once across them all: between the tiles it lies on the board's ground,
// where it can't be seen, so each tile looks split. One line a word keeps the board light to draw.
function word(value, length, color, key, o = {}) {
  const s = (value || "").toUpperCase().replace(/[^A-Z0-9 .\-\/]/g, " ").slice(0, length).padEnd(length, " ");
  const h = o.h || H, w = length * ((o.w || W) + GAP) - GAP;
  return layer({ key },
    row({ gap: GAP }, [...s].map((ch, i) => flap(ch, color, i, o))),
    stack({ padding: { top: Math.floor(h / 2) }, decorative: true }, shape({ width: w, height: 1, fill: seam })));
}

// "Claude 1" is CL 01.
function code(a) {
  const letters = (a.name || a.agent || "AG").replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase() || "AG";
  const n = ((a.name || "").match(/(\d+)\s*$/) || [])[1];
  return letters + " " + (n ? String(n).padStart(2, "0").slice(-2) : "--");
}
const gate = (branch) => (branch || "").split("/").pop() || "";
const width = (length) => length * (W + GAP) - GAP;
const heading = (label, length) => row({ width: width(length) }, text(label, { font: "mono", size: 10, weight: "medium", color: dim }), spacer());

// The bar along the window's top: the sign, the project, and the board's totals.
function title(project, agents) {
  const parts = [[count(agents, "needsYou"), "BOARDING", amber], [count(agents, "working"), "EN ROUTE", "#7fb4ff"], [count(agents, "done"), "LANDED", "#7bd88f"]];
  return stack({ grow: true, label: "Departures, " + (project.name || "") },
    spacer(),
    row({ gap: 12, align: "center" },
      word("DEPARTURES", 10, amber, "sign", { w: 16, h: 26, size: 15 }),
      text(project.name || "", { size: 14, weight: "semibold", color: ink, lines: 1 }),
      spacer(),
      row({ gap: 14 }, parts.map(([n, words, color]) =>
        row({ key: words, gap: 5, align: "center" },
          shape({ kind: "circle", width: 6, height: 6, fill: color }),
          text(n + " " + words, { font: "mono", size: 11, color: n ? soft : dim }))))),
    spacer());
}

function blank(i) {
  return row({ key: "blank" + i, gap: COL_GAP, decorative: true },
    word("", cols.flight, ink, "b" + i + "f"), word("", cols.dest, ink, "b" + i + "d"), word("", cols.remark, ink, "b" + i + "r"));
}

function flight(a, i, hover) {
  const r = remarks[a.status] || remarks.idle, lit = hover === i;
  return row({ key: a.id, gap: COL_GAP, label: a.name + ", " + a.title + ", " + r.words.toLowerCase() },
    word(code(a), cols.flight, ink, a.id + "f", { lit }),
    word(a.title, cols.dest, ink, a.id + "d", { lit }),
    word(r.words, cols.remark, r.color, a.id + "r", { lit: lit || !!r.blink }));
}

// The board down the left: every flight, then the one to attend, large.
function board(agents, state) {
  const all = sorted(agents), shown = all.slice(0, ROWS), more = all.length - shown.length;
  const first = all.find((a) => a.status === "needsYou") || all.find((a) => a.status === "working");
  const boarding = !!first && first.status === "needsYou";
  const r = first ? remarks[first.status] : null;
  return stack({ grow: true, fill: ground, padding: { x: 20, top: 18, bottom: 18 }, gap: 10, label: "Departures board" },
    row({ gap: COL_GAP }, heading("FLIGHT", cols.flight), heading("DESTINATION", cols.dest), heading("REMARKS", cols.remark)),
    stack({ key: "rows", pointer: true, gap: ROW_GAP, height: ROWS * (H + ROW_GAP) - ROW_GAP },
      // Every line of the board, as a real one: the flights, then blank tiles.
      Array.from({ length: ROWS }, (_, i) => shown[i] ? flight(shown[i], i, state.hover)
        : i === 0 ? row({ key: "none", gap: COL_GAP, label: "No departures" }, word("", cols.flight, ink, "nf"), word("NO DEPARTURES", cols.dest, dim, "nd"), word("", cols.remark, ink, "nr"))
        : blank(i))),
    text(more > 0 ? "+" + more + " MORE FLIGHTS" : " ", { font: "mono", size: 10, color: dim }),
    spacer(),
    shape({ width: width(cols.flight + cols.dest + cols.remark) + 2 * COL_GAP, height: 1, fill: "#24262b" }),
    first
      ? stack({ gap: 4, label: (boarding ? "Now boarding: " : "Next up: ") + first.name },
          text(boarding ? "NOW BOARDING" : "NEXT UP", { font: "mono", size: 11, weight: "medium", color: r.color }),
          row({ gap: 10, align: "center" },
            text(first.name, { size: 28, weight: "bold", color: ink, lines: 1 }),
            text(gate(first.branch) ? "GATE " + gate(first.branch).toUpperCase() : "", { font: "mono", size: 11, color: soft, lines: 1 })),
          text(first.title, { size: 13, color: dim, lines: 1 }),
          text(boarding ? "Please proceed to your agent." : "Nothing needs you yet.", { size: 12, color: soft }))
      : stack({ gap: 4, label: "All flights on time" },
          text("ALL FLIGHTS", { font: "mono", size: 11, weight: "medium", color: dim }),
          text("On time", { size: 28, weight: "bold", color: ink })));
}

// The jet bridge: the strip over a side of the terminal, in place of Coral's own row.
function header(pane) {
  if (!pane) return row({ grow: true });
  const r = remarks[pane.status] || null;
  const isAgent = !!pane.agent && pane.agent !== "terminal";
  return row({ grow: true, gap: 10, align: "center", padding: { x: 14 }, fill: "#16171a", label: pane.name },
    text(isAgent ? "GATE" : "TERMINAL", { font: "mono", size: 10, weight: "medium", color: dim }),
    text(isAgent ? (gate(pane.line.split(" · ").pop()) || "--").toUpperCase() : "", { font: "mono", size: 11, weight: "semibold", color: amber, lines: 1 }),
    text(pane.name, { size: 13, weight: "semibold", color: ink, lines: 1 }),
    pane.compact ? null : text(pane.title || "", { size: 12, color: dim, lines: 1 }),
    spacer(),
    r ? row({ gap: 6, align: "center" }, shape({ kind: "circle", width: 6, height: 6, fill: r.color }),
          text(r.words, { font: "mono", size: 10.5, weight: "medium", color: r.color })) : null,
    pane.switches ? button(pane.face === "chat" ? "Terminal" : "Chat", { action: { action: "agent.face" } }) : null,
    pane.compact ? null : button("Changes", { action: { action: "tab.changes" } }));
}

export const state = { hover: -1 };

export function onEvent(name, payload, state, data) {
  if (name !== "pointer" || !data || (data.props || {}).role !== "board") return;
  const shown = sorted(data.agents).slice(0, ROWS);
  const i = payload.kind === "leave" ? -1 : Math.min(shown.length - 1, Math.floor(payload.y * ROWS));
  if (payload.kind === "down" && i >= 0 && shown[i]) {
    run("agent.focus", { tab: shown[i].id });
    return { hover: i };
  }
  if (i !== state.hover) return { hover: i };
}

export function view({ project, agents, props, pane, state }) {
  if (props.role === "title") return title(project, agents);
  if (props.role === "header") return header(pane);
  return board(agents, state);
}
