/* Faulad Arms concept: original line-art pistol illustrations.
   Stylised and decorative, not technical drawings. Muzzle faces right.
   Parts move apart with the CSS custom property --e (0 = assembled, 1 = exploded). */
(function () {
  const FINISHES = {
    black:     { label: "Black",       frame: "#2a2c2e", slide: "#2a2c2e", detail: "#74787d" },
    fde:       { label: "Flat Dark Earth", frame: "#a88b62", slide: "#a88b62", detail: "#6e5838" },
    od:        { label: "OD Green",    frame: "#5b6347", slide: "#2a2c2e", detail: "#8d957a" },
    twotone:   { label: "Two-tone",    frame: "#2a2c2e", slide: "#b9bcbf", detail: "#6f7377" },
    stainless: { label: "Stainless",   frame: "#c2c4c6", slide: "#c2c4c6", detail: "#7d8185" },
    parkerized:{ label: "Parkerized",  frame: "#4a4c48", slide: "#4a4c48", detail: "#8a8c86" },
  };

  const mv = (y, x) => `style="transform:translate(calc(var(--e,0) * ${x || 0}px),calc(var(--e,0) * ${y}px))"`;

  function pistol(o, finishKey) {
    o = o || {};
    const f = FINISHES[finishKey] || FINISHES[o.finishes ? o.finishes[0] : "black"] || FINISHES.black;
    const S = "#121314", inner = "#1a1b1c", d = f.detail;
    const sw = `stroke="${S}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"`;
    const is1911 = o.style === "1911";
    const slideTop = is1911 ? 64 : 60;

    const serr = Array.from({ length: is1911 ? 9 : 6 }, (_, i) =>
      `<line x1="${74 + i * (is1911 ? 4 : 6)}" y1="${slideTop + 8}" x2="${74 + i * (is1911 ? 4 : 6)}" y2="94"/>`).join("");
    const slideShape = o.openTop
      ? `M64 60 H146 Q154 84 170 84 H284 Q300 84 306 60 H330 Q334 60 334 64 V100 H60 V64 Q60 60 64 60 Z`
      : `M64 ${slideTop} H330 Q334 ${slideTop} 334 ${slideTop + 4} V100 H60 V${slideTop + 4} Q60 ${slideTop} 64 ${slideTop} Z`;
    const cuts = o.cuts ? `<g fill="${inner}"><rect x="262" y="66" width="16" height="10" rx="3"/><rect x="284" y="66" width="16" height="10" rx="3"/><rect x="306" y="66" width="12" height="10" rx="3"/></g>` : "";
    const optic = o.optic ? `<rect x="112" y="52" width="50" height="9" rx="2" fill="${inner}"/>` : "";
    const port = o.openTop ? "" : `<rect x="196" y="${slideTop + 5}" width="54" height="14" rx="2" fill="${inner}"/>`;

    const hammer = o.hammer
      ? (is1911 ? `<path d="M60 92 L46 78 Q44 70 52 70 L64 82 Z" fill="${f.frame}"/>` : `<path d="M62 96 L46 82 Q44 72 54 72 L64 84 Z" fill="${f.frame}"/>`)
      : "";
    const beaver = is1911 ? `<path d="M70 104 Q52 110 48 120 L64 124 Q72 116 84 116 Z" fill="${f.frame}"/>` : "";
    const frameBody = is1911
      ? `M68 100 H322 V116 H176 L160 222 Q158 228 150 228 H92 Q84 228 85 220 L96 128 Q96 118 72 112 Z`
      : `M68 100 H322 V114 Q322 118 318 118 H172 L150 222 Q148 228 140 228 H82 Q74 228 74 220 L88 132 Q90 118 70 112 Z`;
    const panel = o.grip
      ? (is1911
        ? `<path d="M104 132 H160 L150 210 H96 Z" fill="${o.grip}" stroke="${S}" stroke-width="1.6"/><circle cx="128" cy="146" r="2.5" fill="${S}"/><circle cx="121" cy="198" r="2.5" fill="${S}"/>`
        : `<path d="M98 134 H160 L146 214 H86 Z" fill="${o.grip}" stroke="${S}" stroke-width="1.6"/>`)
      : `<g stroke="${d}" stroke-width="1.4" opacity=".9"><line x1="98" y1="148" x2="150" y2="148"/><line x1="95" y1="166" x2="146" y2="166"/><line x1="92" y1="184" x2="142" y2="184"/><line x1="89" y1="202" x2="138" y2="202"/></g>`;
    const rail = o.noRail ? "" : `<g stroke="${d}" stroke-width="1.6">${[250, 264, 278, 292, 306].map(x => `<line x1="${x}" y1="104" x2="${x}" y2="114"/>`).join("")}</g>`;
    const guard = is1911
      ? `<path fill="none" d="M236 116 Q236 150 212 150 H190 Q178 150 172 138"/>`
      : `<path fill="none" d="M236 118 Q236 152 212 152 H186 Q174 152 168 140"/>`;
    const mag = is1911
      ? `M106 130 H164 L152 232 Q151 238 144 238 H96 Q90 238 90 232 Z`
      : `M98 132 H160 L146 230 Q145 236 138 236 H86 Q80 236 80 230 Z`;

    return `
<g class="p-mag" ${mv(74, -14)} fill="${inner}" ${sw}>
  <path d="${mag}"/>
  <line x1="104" y1="150" x2="152" y2="150" stroke="${d}"/>
</g>
<g class="p-spring" ${mv(-26)} fill="none" ${sw}>
  <line x1="178" y1="108" x2="320" y2="108" stroke="${d}"/>
  <polyline stroke="${d}" points="182,108 ${Array.from({ length: 16 }, (_, i) => `${188 + i * 8},${i % 2 ? 103 : 113}`).join(" ")} 316,108"/>
</g>
<g class="p-barrel" ${mv(-58)} ${sw}>
  <rect x="150" y="70" width="190" height="20" rx="3" fill="#8f9396"/>
  <rect x="150" y="66" width="52" height="24" rx="3" fill="#8f9396"/>
  <circle cx="340" cy="80" r="3.2" fill="${S}" stroke="none"/>
</g>
<g class="p-frame" ${sw} fill="${f.frame}">
  ${hammer}${beaver}
  <path d="${frameBody}"/>
  ${panel}
  ${guard}
  <path fill="none" d="M206 ${is1911 ? 116 : 118} Q212 134 200 146"/>
  ${rail}
</g>
<g class="p-slide" ${mv(-96)} ${sw} fill="${f.slide}">
  <path d="${slideShape}"/>
  <g stroke="${d}" stroke-width="1.6">${serr}</g>
  ${port}${cuts}${optic}
  <rect x="318" y="${slideTop - 8}" width="8" height="8" rx="1"/>
  <rect x="68" y="${slideTop - 8}" width="16" height="8" rx="1"/>
</g>`;
  }

  const LABELS = `
<g class="p-labels" style="opacity:calc(var(--e,0) * 1.6 - .5)" font-family="JetBrains Mono, monospace" font-size="12" letter-spacing=".08em" fill="#ff4f1a">
  <text x="346" y="-14">01 SLIDE</text>
  <text x="350" y="26">02 BARREL</text>
  <text x="330" y="86">03 SPRING</text>
  <text x="252" y="142">04 FRAME</text>
  <text x="160" y="282">05 MAGAZINE</text>
</g>`;

  window.FA = { pistol, FINISHES, LABELS };
})();
