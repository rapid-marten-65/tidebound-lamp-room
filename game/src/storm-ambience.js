// Storm ambience: lightning over the water and a slow lamp-breath.
//
// The room should feel alive between clicks without stealing focus from the
// puzzle, so this layer only touches light: brief lightning washes through
// the storm window at irregular intervals, and the lens halo breathes on a
// slow cycle. It never changes game state, never blocks input, and stays
// completely still in the deterministic ?shot= states used for screenshots.

(() => {
  "use strict";
  const params = new URLSearchParams(location.search);
  if (params.has("shot")) return; // screenshots must be deterministic

  const SVGNS = "http://www.w3.org/2000/svg";
  const scene = document.getElementById("scene");
  const windowHot = document.getElementById("windowHot");
  if (!scene || !windowHot) return;

  // A pale wash clipped to the window arch, flashed by lightning.
  const flash = document.createElementNS(SVGNS, "path");
  flash.setAttribute("d", "M82 382 L82 170 Q82 92 164 92 Q246 92 246 170 L246 382 Z");
  flash.setAttribute("fill", "#eaf6ff");
  flash.setAttribute("opacity", "0");
  flash.setAttribute("pointer-events", "none");
  scene.insertBefore(flash, windowHot);

  // A second, wider glow so a strike also lifts the room a little.
  const roomGlow = document.createElementNS(SVGNS, "rect");
  roomGlow.setAttribute("width", "1280");
  roomGlow.setAttribute("height", "720");
  roomGlow.setAttribute("fill", "#cfe8ff");
  roomGlow.setAttribute("opacity", "0");
  roomGlow.setAttribute("pointer-events", "none");
  scene.insertBefore(roomGlow, windowHot);

  const halo = document.getElementById("lampHalo");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Lightning schedule: a strike every 7–16 seconds, sometimes double.
  let nextStrike = performance.now() + 3500 + Math.random() * 5000;
  let strikeUntil = 0;
  let secondPulseAt = 0;

  function strike(now) {
    strikeUntil = now + 130 + Math.random() * 90;
    secondPulseAt = Math.random() < 0.45 ? now + 260 + Math.random() * 160 : 0;
    nextStrike = now + 7000 + Math.random() * 9000;
  }

  function frame(now) {
    // Lamp breath: a barely-there swell, period about six seconds.
    if (halo && !reduceMotion) {
      const breath = 0.72 + Math.sin(now / 950) * 0.07;
      halo.setAttribute("opacity", breath.toFixed(3));
    }

    if (!reduceMotion) {
      if (now >= nextStrike) strike(now);
      const inFirst = now < strikeUntil;
      const inSecond = secondPulseAt && now >= secondPulseAt && now < secondPulseAt + 110;
      if (inFirst || inSecond) {
        // Sharp attack, soft tail: brightest at the strike instant.
        const t = inFirst ? (strikeUntil - now) / 180 : (secondPulseAt + 110 - now) / 110;
        const strength = Math.max(0, Math.min(1, t));
        flash.setAttribute("opacity", (strength * 0.55).toFixed(3));
        roomGlow.setAttribute("opacity", (strength * 0.10).toFixed(3));
      } else {
        flash.setAttribute("opacity", "0");
        roomGlow.setAttribute("opacity", "0");
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
