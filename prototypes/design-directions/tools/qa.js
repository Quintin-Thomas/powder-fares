// Prototype QA (dev only; paste into the page console or load from the comparison harness).
// Reports page overflow, clipped text, small touch targets and WCAG AA contrast failures.
window.PFQA = function () {
  const rgb = (s) => { const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (c && c.a > 0.5) return c; } return rgb(getComputedStyle(document.body).backgroundColor) || { r: 255, g: 255, b: 255 }; };
  const visible = (el) => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && !el.closest("[hidden], .sr-only, details:not([open]) > :not(summary)"); };
  const out = { width: innerWidth, theme: document.documentElement.dataset.theme || "os", overflowX: document.documentElement.scrollWidth - innerWidth, contrast: [], clipped: [], small: [], checked: 0 };
  for (const el of document.querySelectorAll("body *")) {
    if (!visible(el)) continue;
    const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (own) {
      out.checked++;
      const s = getComputedStyle(el), fg = rgb(s.color), bg = bgOf(el), r = ratio(fg, bg);
      const size = parseFloat(s.fontSize), bold = +s.fontWeight >= 700, large = size >= 24 || (size >= 18.66 && bold);
      if (r < (large ? 3 : 4.5)) out.contrast.push(`${r.toFixed(2)} ${el.tagName.toLowerCase()}.${el.className} "${el.textContent.trim().slice(0, 40)}"`);
      if (el.scrollWidth > el.clientWidth + 1 && /hidden|clip/.test(s.overflowX + s.overflow) ) out.clipped.push(`${el.tagName.toLowerCase()}.${el.className} "${el.textContent.trim().slice(0, 40)}"`);
    }
    const r = el.getBoundingClientRect();
    if (r.right > innerWidth + 1 && getComputedStyle(el).position !== "fixed") out.clipped.push(`offscreen ${el.tagName.toLowerCase()}.${el.className} right=${Math.round(r.right)}`);
    if (el.matches("a[href], button, select, summary, input") && !el.closest("p, td, li .meta, .small, footer, figcaption, .credit")) {
      const t = el.matches("input[type=checkbox]") ? el.closest("label").getBoundingClientRect() : r;
      if (t.height < 44 && el.matches("button, select, summary, .cta, .go, nav a")) out.small.push(`${el.tagName.toLowerCase()}.${el.className} ${Math.round(t.width)}x${Math.round(t.height)} "${el.textContent.trim().slice(0, 30)}"`);
      if (t.height < 24 || t.width < 24) out.small.push(`<24px ${el.tagName.toLowerCase()} ${Math.round(t.width)}x${Math.round(t.height)} "${el.textContent.trim().slice(0, 30)}"`);
    }
  }
  out.clipped = [...new Set(out.clipped)].slice(0, 12); out.contrast = out.contrast.slice(0, 12); out.small = out.small.slice(0, 12);
  return out;
};
