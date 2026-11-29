// Shared prototype helpers (presentation only; no pricing, ranking or snow logic).
(function () {
  "use strict";
  // ?theme=light|dark forces a theme (for the comparison page); otherwise the OS setting applies.
  const t = new URLSearchParams(location.search).get("theme");
  if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
  const stopsText = (n) => (n ? `${n} stop${n > 1 ? "s" : ""}` : "nonstop");
  const levelText = { low: "Fare below usual for these dates", typical: "Fare about usual for these dates", high: "Fare above usual for these dates" };
  const hm = (min) => (min >= 60 ? `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, "0")} min` : `${min} min`);
  // Degrees → "38.80° N, 120.08° W" (2 decimals, from project data).
  const coord = (lat, lon) => `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? "N" : "S"}, ${Math.abs(lon).toFixed(2)}° ${lon >= 0 ? "E" : "W"}`;
  // Simple equirectangular projection into a box; cos(lat) keeps east-west distances honest at these latitudes.
  function projector(box, w, h) {
    const k = Math.cos(((box.s + box.n) / 2) * Math.PI / 180);
    const sx = w / ((box.e - box.w) * k), sy = h / (box.n - box.s), s = Math.min(sx, sy);
    const ox = (w - (box.e - box.w) * k * s) / 2, oy = (h - (box.n - box.s) * s) / 2;
    return (lat, lon) => [ox + (lon - box.w) * k * s, oy + (box.n - lat) * s];
  }
  // Static prototype controls: keep the selects operable for keyboard testing, but say they're not wired.
  function controls(f, opts = {}) {
    const sel = (id, label, options, value) => `<label class="ctl"><span class="ctl-l">${label}</span><select id="${id}" name="${id}">${options.map((o) => `<option${o === value ? " selected" : ""}>${esc(o)}</option>`).join("")}</select></label>`;
    return [
      opts.kind !== false ? sel("kind", "Trip type", ["Single mountain", "Multi-mountain"], f.kind) : "",
      sel("pass", "Pass", f.passes, f.pass),
      sel("origin", "From", ["LAX"], f.from),
      sel("month", "Month", ["Jan – Apr", "January", "February", "March", "April"], f.month),
      sel("shape", "Trip length", ["Any length", "Midweek (Mon → Thu)", "Weekend (Thu → Sun)"], f.length),
      sel("sort", "Sort", ["Best value", "Cheapest", "Best snow"], f.sort),
      `<label class="ctl ctl-check"><input type="checkbox" id="bag" name="bag"${f.bag ? " checked" : ""}> <span>Board bag</span></label>`,
    ].join("");
  }
  window.PFP = { esc, money, stopsText, levelText, hm, coord, projector, controls };
})();
