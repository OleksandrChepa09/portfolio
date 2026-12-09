/* Side decoration: motion-design symbols (no video). Fills empty space left/right of centered content. */
(() => {
  const timeline = (w) => `
    <svg class="d-tl" viewBox="0 0 220 120" aria-hidden="true">
      <rect x="0" y="0" width="220" height="120" rx="12" class="d-panel"/>
      <line x1="14" y1="22" x2="206" y2="22" class="d-grid"/>
      ${[0, 1, 2, 3].map((k) => {
        const y = 36 + k * 20, x = [20, 44, 30, 70][k], len = [150, 110, 160, 90][k], c = ["acc", "sky", "mut", "sky"][k];
        return `<rect x="${x}" y="${y}" width="${len}" height="10" rx="5" class="d-bar d-${c}"/>
          <rect x="${x + 4}" y="${y + 1}" width="8" height="8" class="d-key" transform="rotate(45 ${x + 8} ${y + 5})"/>
          <rect x="${x + len - 12}" y="${y + 1}" width="8" height="8" class="d-key" transform="rotate(45 ${x + len - 8} ${y + 5})"/>`;
      }).join("")}
      <line x1="${w}" y1="12" x2="${w}" y2="116" class="d-head"/><path d="M${w - 6} 8 h12 l-6 8z" class="d-headtip"/>
    </svg>`;
  const pen = `
    <svg class="d-pen" viewBox="0 0 220 160" aria-hidden="true">
      <path d="M20 130 C 60 20, 150 150, 200 30" class="d-curve"/>
      <line x1="20" y1="130" x2="60" y2="40" class="d-handle"/><circle cx="60" cy="40" r="4" class="d-hdot"/>
      <line x1="200" y1="30" x2="150" y2="120" class="d-handle"/><circle cx="150" cy="120" r="4" class="d-hdot"/>
      <rect x="15" y="125" width="10" height="10" class="d-anchor"/><rect x="195" y="25" width="10" height="10" class="d-anchor"/>
    </svg>`;
  const graph = `
    <svg class="d-graph" viewBox="0 0 160 120" aria-hidden="true">
      <rect x="0" y="0" width="160" height="120" rx="12" class="d-panel"/>
      ${[30, 60, 90].map((y) => `<line x1="10" y1="${y}" x2="150" y2="${y}" class="d-grid"/>`).join("")}
      ${[50, 80, 110].map((x) => `<line x1="${x}" y1="10" x2="${x}" y2="110" class="d-grid"/>`).join("")}
      <path d="M14 104 C 90 104, 70 16, 146 16" class="d-ease"/>
      <circle cx="14" cy="104" r="4" class="d-hdot"/><circle cx="146" cy="16" r="4" class="d-hdot"/>
    </svg>`;
  const orbit = `
    <svg class="d-orbit" viewBox="0 0 140 140" aria-hidden="true">
      <circle cx="70" cy="70" r="62" class="d-ring"/>
      <g class="d-spin"><circle cx="70" cy="70" r="44" class="d-dash"/><circle cx="114" cy="70" r="6" class="d-moon"/></g>
      <circle cx="70" cy="70" r="16" class="d-core"/>
    </svg>`;
  const shapes = (flip) => `
    <svg class="d-sq" viewBox="0 0 60 60" aria-hidden="true"><rect x="10" y="10" width="40" height="40" rx="8" class="d-outline"/></svg>
    <svg class="d-tri" viewBox="0 0 60 60" aria-hidden="true"><path d="M30 8 L54 50 H6 Z" class="d-outline d-outline--sky"/></svg>
    <svg class="d-plus d-plus--a" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2v16M2 10h16"/></svg>
    <svg class="d-plus d-plus--b" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2v16M2 10h16"/></svg>
    <i class="d-dia d-dia--a"></i><i class="d-dia d-dia--b"></i><i class="d-dot d-dot--a"></i><i class="d-dot d-dot--b"></i>
    <div class="d-stripes${flip ? " d-stripes--r" : ""}"><i></i><i></i><i></i></div>`;

  // tall sections get several stacked tiles so the sides are filled top to bottom
  window.renderSideDeco = (host, variant) => {
    if (!host || host.querySelector(".sdeco")) return;
    const tile = (k, n) => {
      const alt = (k + (variant === "b" ? 1 : 0)) % 2 === 1;
      const L = alt ? graph + orbit : timeline(120) + pen;
      const R = alt ? timeline(80) + pen : orbit + graph;
      const st = `top:${(k * 100) / n}%;height:${100 / n}%`;
      return [`<div class="stile" style="${st}">${L}${shapes(false)}</div>`, `<div class="stile" style="${st}">${R}${shapes(true)}</div>`];
    };
    const n = Math.max(1, Math.round(host.offsetHeight / 1000));
    const tiles = Array.from({ length: n }, (_, k) => tile(k, n));
    host.insertAdjacentHTML("afterbegin",
      `<div class="sdeco sdeco--l" aria-hidden="true">${tiles.map((t) => t[0]).join("")}</div>
       <div class="sdeco sdeco--r" aria-hidden="true">${tiles.map((t) => t[1]).join("")}</div>`);
  };
})();
