// The keeper's log: a readable journal that fills in as locks open.
//
// Press L (or click the LOG item twice) to open it. Entries are written in
// the keeper's voice and double as a progress checklist: each lock, once
// opened, adds the entry the keeper would have written about it, so a stuck
// player can re-read what the room has already told them. The panel is pure
// SVG built here, hidden until asked for, so the room itself stays clean.

(() => {
  "use strict";
  const SVGNS = "http://www.w3.org/2000/svg";
  const root = document.getElementById("keeperLog");
  if (!root) return;

  // Journal entries, in the order the keeper wrote them. `when` names the
  // game state that reveals the entry; locked entries show as ruled lines.
  const ENTRIES = [
    {
      when: "always",
      head: "21:40 — Storm rising",
      body: [
        "Wind took the gallery door and slammed it.",
        "Three locks between me and the stairs,",
        "and the tide coming up the rocks."
      ]
    },
    {
      when: "always",
      head: "On the lens",
      body: [
        "The prism rings drift out of true in a gale.",
        "Amber notches up, all three, and the beam",
        "remembers where it is supposed to point."
      ]
    },
    {
      when: "prism",
      head: "The chart glows",
      body: [
        "Beam on the tide chart and the ink lights up:",
        "four digits under the high-water times.",
        "The flags outside keep the order honest."
      ]
    },
    {
      when: "keypad",
      head: "Second lock open",
      body: [
        "Keypad took the code first try. One lock left,",
        "the old brass one. Key lives in the drawer",
        "under the chart, where it always lives."
      ]
    },
    {
      when: "won",
      head: "Out",
      body: [
        "Door open, storm in my face, lamp still turning",
        "behind me. Write it down before the next keeper",
        "has to learn it the wet way."
      ]
    }
  ];

  const CHECKS = [
    ["prism", "Lock 1 — prism dial aligned"],
    ["keypad", "Lock 2 — keypad code entered"],
    ["hasKey", "Brass key in hand"],
    ["won", "Lock 3 — door open"]
  ];

  let open = false;

  function node(name, attrs, parent) {
    const n = document.createElementNS(SVGNS, name);
    for (const [k, v] of Object.entries(attrs || {})) n.setAttribute(k, v);
    if (parent) parent.appendChild(n);
    return n;
  }

  function text(parent, x, y, value, size, fill, weight) {
    const t = node("text", {
      x, y,
      "font-size": size,
      fill: fill || "#3a2a14",
      "font-weight": weight || "normal"
    }, parent);
    t.textContent = value;
    return t;
  }

  function revealed(entry, state) {
    if (entry.when === "always") return true;
    return Boolean(state && state[entry.when]);
  }

  function drawPage(state) {
    root.innerHTML = "";
    // Dim the room behind the journal.
    node("rect", { x: 0, y: 0, width: 1280, height: 720, fill: "#020912", opacity: ".62" }, root);
    // The journal itself: a warm paper spread with a stitched spine.
    node("rect", { x: 300, y: 86, width: 680, height: 548, rx: 14, fill: "#20130a" }, root);
    node("rect", { x: 312, y: 98, width: 656, height: 524, rx: 10, fill: "#f0dcab" }, root);
    node("rect", { x: 632, y: 98, width: 16, height: 524, fill: "#d9b978" }, root);
    for (let y = 122; y < 610; y += 34) {
      node("circle", { cx: 640, cy: y, r: 4, fill: "#8a5a2b" }, root);
    }
    text(root, 640, 142, "KEEPER'S LOG", 30, "#382612", "bold")
      .setAttribute("text-anchor", "middle");
    text(root, 640, 170, "Tidebound light · keep dry · press L to close", 16, "#7b5b2b")
      .setAttribute("text-anchor", "middle");

    // Left page: entries, revealed as the room gives them up.
    let y = 214;
    for (const entry of ENTRIES) {
      if (revealed(entry, state)) {
        text(root, 344, y, entry.head, 19, "#382612", "bold");
        y += 24;
        for (const line of entry.body) {
          text(root, 344, y, line, 16.5, "#4b3418");
          y += 21;
        }
        y += 14;
      } else {
        text(root, 344, y, "· · ·", 19, "#a98d55", "bold");
        y += 24;
        for (let i = 0; i < entry.body.length; i++) {
          node("line", {
            x1: 344, y1: y - 5, x2: 596, y2: y - 5,
            stroke: "#c9ab6d", "stroke-width": 3, "stroke-linecap": "round"
          }, root);
          y += 21;
        }
        y += 14;
      }
      if (y > 590) break;
    }

    // Right page: the lock checklist, ticked from live state.
    text(root, 676, 214, "TONIGHT'S LOCKS", 19, "#382612", "bold");
    let cy = 252;
    for (const [key, label] of CHECKS) {
      const done = Boolean(state && state[key]);
      node("rect", {
        x: 676, y: cy - 17, width: 24, height: 24, rx: 5,
        fill: done ? "#2f9e68" : "none",
        stroke: "#8a5a2b", "stroke-width": 3
      }, root);
      if (done) {
        node("path", {
          d: `M682 ${cy - 5} l5 6 l9 -12`,
          fill: "none", stroke: "#ffffff", "stroke-width": 4, "stroke-linecap": "round"
        }, root);
      }
      text(root, 714, cy + 2, label, 17.5, done ? "#2c5f46" : "#4b3418", done ? "bold" : "normal");
      cy += 44;
    }

    text(root, 676, cy + 26, "Clues in plain sight:", 17, "#382612", "bold");
    const clues = [
      "· tide chart, left of the lens",
      "· signal flags in the window",
      "· drawer beneath the chart"
    ];
    clues.forEach((line, i) => text(root, 676, cy + 56 + i * 26, line, 16.5, "#4b3418"));

    text(root, 676, 592, "H hint · R restart · L log", 15, "#7b5b2b");
  }

  function setOpen(next) {
    open = next;
    if (open) {
      const room = window.__lampRoom;
      drawPage(room ? room.state : null);
      root.setAttribute("opacity", "1");
      root.style.pointerEvents = "auto";
    } else {
      root.setAttribute("opacity", "0");
      root.style.pointerEvents = "none";
    }
  }

  root.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", e => {
    if (e.key.toLowerCase() === "l") setOpen(!open);
    if (e.key === "Escape" && open) setOpen(false);
  });

  // Clicking the LOG inventory item a second time opens the journal too.
  let lastLogClick = 0;
  document.addEventListener("click", e => {
    const item = e.target.closest && e.target.closest("#logItem");
    if (!item) return;
    const now = performance.now();
    if (now - lastLogClick < 450) setOpen(true);
    lastLogClick = now;
  });
})();
