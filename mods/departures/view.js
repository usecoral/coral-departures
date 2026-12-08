// Departures: the open project's agents on a split-flap board. Each letter sits on its own tile with a seam across
// it. An agent that needs you is BOARDING (and blinks, unless Reduce Motion is on); one at work is EN ROUTE; one
// that finished has LANDED. Click a flight to open its agent. Reads only the agents and project Coral gives every
// view; runs nothing.
import { stack, row, text, shape, spacer, layer } from "coral/primitives";
import { run } from "coral/host";

const ground = "#0b0c0e", tile = "#202227", tileLit = "#2c2f36", seam = "#0b0c0ecc";
const ink = "#f3e9cf", dim = "#8a8576", gateInk = "#a8a291", amber = "#ffb020";
const remarks = {
  needsYou: { words: "BOARDING", color: amber, blink: true },
  working: { words: "EN ROUTE", color: "#7fb4ff" },
  done: { words: "LANDED", color: "#7bd88f" },
  idle: { words: "ON HOLD", color: dim },
};
const order = { needsYou: 0, working: 1, idle: 2, done: 3 };
const ROWS = 5, W = 15, H = 24, GAP = 2, ROW_GAP = 5;
const cols = { flight: 6, dest: 20, gate: 8, remark: 8 };

// One letter on its tile. `blink` turns the letter off and on as a board does for a flight boarding now.
function flap(ch, color, key, opts = {}) {
  const w = opts.w || W, h = opts.h || H, size = opts.size || 14;
  const letter = ch === " " ? "" : ch;
  return layer({ key, decorative: true },
    row({ width: w, height: h, radius: 2, fill: opts.lit ? tileLit : tile, align: "center" },
      text(letter, { font: "mono", size, weight: "semibold", color, width: w, align: "center",
        ...(opts.blink && letter ? { frames: [letter, letter, letter, " "], interval: 260, label: letter } : {}) })),
    stack({ padding: { top: Math.floor(h / 2) } }, shape({ width: w, height: 1, fill: seam })));
}

function word(value, length, color, key, opts) {
  const s = (value || "").toUpperCase().replace(/[^A-Z0-9 .\-\/]/g, " ").slice(0, length).padEnd(length, " ");
  return row({ key, gap: GAP }, [...s].map((ch, i) => flap(ch, color, key + i, opts)));
}

// "Claude 1" is CL 01; a name with no number keeps its letters.
function flightCode(a) {
  const letters = (a.name || a.agent || "AG").replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase() || "AG";
  const n = ((a.name || "").match(/(\d+)\s*$/) || [])[1];
  return letters + " " + (n ? String(n).padStart(2, "0").slice(-3) : "--");
}
const gate = (branch) => (branch || "").split("/").pop() || "--";

function heading(label, length) {
  return row({ width: length * (W + GAP) - GAP }, text(label, { font: "mono", size: 10, weight: "medium", color: dim }), spacer());
}

function flight(a, i, hover) {
  const r = remarks[a.status] || remarks.idle;
  const lit = hover === i;
  return row({ key: a.id, gap: 16, label: a.name + ", " + a.title + ", " + r.words.toLowerCase() },
    word(flightCode(a), cols.flight, ink, a.id + "f", { lit }),
    word(a.title, cols.dest, ink, a.id + "d", { lit }),
    word(gate(a.branch), cols.gate, gateInk, a.id + "g", { lit }),
    word(r.words, cols.remark, r.color, a.id + "r", { lit, blink: r.blink }));
}

function emptyRow() {
  return row({ key: "none", gap: 16, label: "No departures" },
    word("", cols.flight, ink, "nf"), word("NO DEPARTURES", cols.dest, dim, "nd"), word("", cols.gate, ink, "ng"), word("", cols.remark, ink, "nr"));
}

// The next to attend, large, beside the board: the first boarding, else the first en route.
function gatePanel(first, boarding) {
  if (!first) {
    return stack({ gap: 8, grow: true, padding: { leading: 24 }, label: "All flights on time" },
      text("ALL FLIGHTS", { font: "mono", size: 11, weight: "medium", color: dim }),
      text("On time", { size: 26, weight: "semibold", color: ink }));
  }
  const r = remarks[first.status] || remarks.idle;
  return stack({ gap: 6, grow: true, padding: { leading: 24 }, label: (boarding ? "Now boarding: " : "Next: ") + first.name },
    text(boarding ? "NOW BOARDING" : "NEXT UP", { font: "mono", size: 11, weight: "medium", color: r.color }),
    text(first.name, { size: 26, weight: "semibold", color: ink, lines: 1 }),
    text(first.title, { size: 13, color: dim, lines: 2 }),
    spacer(),
    text(boarding ? "Please proceed to your agent." : "Nothing needs you yet.", { size: 12, color: dim }));
}

export const state = { hover: -1 };

export function onEvent(name, payload, state, data) {
  if (name !== "pointer") return;
  const shown = sorted((data && data.agents) || []).slice(0, ROWS);
  const i = payload.kind === "leave" ? -1 : Math.min(shown.length - 1, Math.floor(payload.y * ROWS));
  if (payload.kind === "down" && i >= 0 && shown[i]) {
    run("agent.focus", { tab: shown[i].id });
    return { hover: i };
  }
  if (i !== state.hover) return { hover: i };
}

function sorted(agents) {
  return [...agents].sort((x, y) => (order[x.status] ?? 2) - (order[y.status] ?? 2));
}

export function view({ project, agents, state }) {
  const all = sorted(agents || []);
  const shown = all.slice(0, ROWS);
  const boarding = all.filter((a) => a.status === "needsYou").length;
  const more = all.length - shown.length;
  const first = all.find((a) => a.status === "needsYou") || all.find((a) => a.status === "working");
  return stack({ grow: true, fill: ground, padding: { x: 20, top: 10, bottom: 14 }, gap: 10, label: "Departures" },
    row({ gap: 12, align: "center", height: 30 },
      word("DEPARTURES", 10, amber, "title", { w: 17, h: 26, size: 16 }),
      text(project.name || "", { font: "mono", size: 12, color: dim, lines: 1 }),
      spacer(),
      text(boarding ? boarding + " BOARDING" : "", { font: "mono", size: 11, weight: "medium", color: amber }),
      text(more > 0 ? "+" + more + " MORE" : "", { font: "mono", size: 11, color: dim })),
    row({ gap: 0, align: "start", grow: true },
      stack({ gap: 6 },
        row({ gap: 16 }, heading("FLIGHT", cols.flight), heading("DESTINATION", cols.dest), heading("GATE", cols.gate), heading("REMARKS", cols.remark)),
        stack({ key: "rows", pointer: true, gap: ROW_GAP, height: ROWS * (H + ROW_GAP) - ROW_GAP },
          shown.length ? shown.map((a, i) => flight(a, i, state.hover)) : [emptyRow()],
          spacer())),
      gatePanel(first, boarding > 0)));
}
