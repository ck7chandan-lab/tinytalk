// Flat illustrations for TinyTalk topic cards (inline SVG, no external images).
// Each returns an SVG for a 160x100 card banner.
const A = (inner) => `<svg viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
const ART = {
  moon: A(`<circle cx="30" cy="22" r="2" fill="#fff"/><circle cx="130" cy="18" r="2.5" fill="#fff"/><circle cx="118" cy="70" r="1.8" fill="#fff"/><circle cx="40" cy="74" r="1.5" fill="#fff"/>
    <path d="M98 20a32 32 0 1 0 22 48 26 26 0 1 1-22-48z" fill="#ffe08a"/><path d="M58 36l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#fff6c8"/>
    <path d="M24 60l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#fff6c8"/>`),
  book: A(`<path d="M30 30c18-8 34-6 50 4v50c-16-10-32-12-50-4z" fill="#fff"/><path d="M130 30c-18-8-34-6-50 4v50c16-10 32-12 50-4z" fill="#f4f1ff"/>
    <path d="M80 34v50" stroke="#7d6bf0" stroke-width="3"/><path d="M40 42h28M40 52h28M40 62h22M92 42h28M92 52h28M92 62h22" stroke="#c9c0ff" stroke-width="3" stroke-linecap="round"/>
    <path d="M120 14l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#ffe08a"/>`),
  puzzle: A(`<path d="M40 30h26a8 8 0 1 1 14 0h26v26a8 8 0 1 0 0 14v18H40V70a8 8 0 1 1 0-14z" fill="#fff"/>
    <path d="M80 30h26v26a8 8 0 1 0 0 14v18H80V70a8 8 0 1 1 0-14z" fill="#ffe08a"/><circle cx="58" cy="58" r="5" fill="#ff9f8a"/>`),
  bowl: A(`<path d="M34 50h92a46 30 0 0 1-92 0z" fill="#fff"/><path d="M34 50h92" stroke="#ffb547" stroke-width="5" stroke-linecap="round"/>
    <circle cx="66" cy="42" r="10" fill="#5fc27e"/><circle cx="58" cy="36" r="7" fill="#7bd496"/><rect x="64" y="44" width="4" height="10" fill="#3f9a5c"/>
    <circle cx="92" cy="42" r="8" fill="#ff7a59"/><circle cx="104" cy="45" r="6" fill="#ffd166"/>`),
  cloud: A(`<path d="M50 62a16 16 0 0 1 4-31 22 22 0 0 1 42-4 18 18 0 0 1 14 35z" fill="#fff"/>
    <path d="M70 66l-8 16h10l-6 14 18-20H74l6-10z" fill="#ffd166"/><circle cx="66" cy="46" r="3" fill="#6a5acd"/><circle cx="90" cy="46" r="3" fill="#6a5acd"/>
    <path d="M70 56q8-6 16 0" stroke="#6a5acd" stroke-width="3" fill="none" stroke-linecap="round"/>`),
  tablet: A(`<rect x="50" y="18" width="60" height="68" rx="8" fill="#fff"/><rect x="56" y="26" width="48" height="48" rx="4" fill="#cfe9ff"/>
    <circle cx="80" cy="80" r="3" fill="#b7b0d8"/><path d="M74 42l14 8-14 8z" fill="#5b4be0"/><circle cx="124" cy="30" r="12" fill="#fff"/><path d="M124 22v8l5 4" stroke="#ff7a59" stroke-width="3" fill="none" stroke-linecap="round"/>`),
  bottle: A(`<rect x="66" y="34" width="28" height="52" rx="10" fill="#fff"/><rect x="70" y="22" width="20" height="14" rx="4" fill="#ffb3c7"/>
    <path d="M76 22q4-14 8 0" fill="#ffd6e1"/><path d="M66 56h28v20a10 10 0 0 1-10 10h-8a10 10 0 0 1-10-10z" fill="#fff4d6"/>
    <path d="M70 46h8M70 56h8M70 66h8" stroke="#c9c0ff" stroke-width="2"/>`),
  tooth: A(`<path d="M60 26c8-6 14 2 20 2s12-8 20-2c10 8 4 26 0 34-4 10-4 26-10 26s-6-16-10-16-4 16-10 16-6-16-10-26c-4-8-10-26 0-34z" fill="#fff"/>
    <circle cx="72" cy="44" r="3" fill="#6a5acd"/><circle cx="88" cy="44" r="3" fill="#6a5acd"/><path d="M74 52q6 5 12 0" stroke="#6a5acd" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M118 22l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#fff6c8"/>`),
  music: A(`<path d="M70 70V30l40-8v40" stroke="#fff" stroke-width="5" fill="none"/><ellipse cx="62" cy="72" rx="10" ry="8" fill="#fff"/><ellipse cx="102" cy="64" rx="10" ry="8" fill="#fff"/>
    <path d="M30 40q6-8 12 0t12 0" stroke="#ffe08a" stroke-width="3" fill="none"/><circle cx="128" cy="30" r="3" fill="#ffe08a"/>`),
  blocks: A(`<rect x="38" y="52" width="30" height="30" rx="4" fill="#ff9f8a"/><rect x="72" y="52" width="30" height="30" rx="4" fill="#ffe08a"/><rect x="55" y="20" width="30" height="30" rx="4" fill="#fff"/>
    <text x="53" y="74" font-family="Arial" font-weight="700" font-size="18" fill="#fff" text-anchor="middle">A</text><text x="87" y="74" font-family="Arial" font-weight="700" font-size="18" fill="#a0751a" text-anchor="middle">B</text>
    <text x="70" y="42" font-family="Arial" font-weight="700" font-size="18" fill="#5b4be0" text-anchor="middle">C</text><rect x="108" y="60" width="22" height="22" rx="11" fill="#7bd496"/>`),
  star: A(`<path d="M80 16l13 27 30 4-22 21 5 30-26-14-26 14 5-30-22-21 30-4z" fill="#ffe08a"/><circle cx="72" cy="52" r="3" fill="#a0751a"/><circle cx="88" cy="52" r="3" fill="#a0751a"/>
    <path d="M73 61q7 6 14 0" stroke="#a0751a" stroke-width="2.5" fill="none" stroke-linecap="round"/>`),
  pencil: A(`<rect x="34" y="26" width="58" height="60" rx="4" fill="#fff"/><path d="M42 40h40M42 50h40M42 60h28" stroke="#c9c0ff" stroke-width="3" stroke-linecap="round"/>
    <path d="M100 76l32-40 8 6-32 40-12 4z" fill="#ffd166"/><path d="M132 36l8 6 4-5-8-6z" fill="#ff9f8a"/><path d="M100 76l-4 10 10-4z" fill="#6a5acd"/>`),
  rocket: A(`<path d="M80 12c16 12 20 34 14 56H66c-6-22-2-44 14-56z" fill="#fff"/><circle cx="80" cy="40" r="8" fill="#9fd3ff"/>
    <path d="M66 54l-12 16 14-2zM94 54l12 16-14-2z" fill="#ff7a59"/><path d="M70 68q10 24 20 0" fill="#ffd166"/>
    <circle cx="34" cy="28" r="2" fill="#fff"/><circle cx="128" cy="40" r="2.5" fill="#fff"/><circle cx="120" cy="80" r="2" fill="#fff"/>`),
  hearts: A(`<path d="M62 44c-8-14-30-6-22 10 6 10 22 20 22 20s16-10 22-20c8-16-14-24-22-10z" fill="#fff"/>
    <path d="M98 40c-8-14-30-6-22 10 6 10 22 20 22 20s16-10 22-20c8-16-14-24-22-10z" fill="#ffb3c7" opacity=".95"/>`),
  chef: A(`<path d="M52 44a14 14 0 0 1 10-24 18 18 0 0 1 36 0 14 14 0 0 1 10 24v12H52z" fill="#fff"/><rect x="52" y="56" width="56" height="10" rx="2" fill="#f1edff"/>
    <path d="M40 80h80" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="62" cy="80" r="0" /><path d="M120 30q6 8 0 16M130 26q6 10 0 20" stroke="#ffe08a" stroke-width="3" fill="none" stroke-linecap="round"/>`),
  heart: A(`<path d="M80 84S40 60 40 36a20 20 0 0 1 40-6 20 20 0 0 1 40 6c0 24-40 48-40 48z" fill="#fff"/>
    <path d="M46 52h18l6-12 10 24 8-16h26" stroke="#ff5d73" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`),
  plane: A(`<path d="M24 60l112-34-34 52-14-18-22 10 4-16z" fill="#fff"/><path d="M88 60l-14-0 14-18z" fill="#dcd5ff"/>
    <path d="M30 80q30-10 60 0t60 0" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="6 6"/><circle cx="130" cy="74" r="8" fill="#ffe08a"/>`),
  coins: A(`<ellipse cx="70" cy="76" rx="26" ry="8" fill="#e8b84a"/><rect x="44" y="52" width="52" height="24" fill="#ffd166"/><ellipse cx="70" cy="52" rx="26" ry="8" fill="#ffe08a"/>
    <ellipse cx="108" cy="70" rx="18" ry="6" fill="#e8b84a"/><rect x="90" y="40" width="36" height="30" fill="#ffd166"/><ellipse cx="108" cy="40" rx="18" ry="6" fill="#ffe08a"/>
    <text x="108" y="44" font-family="Arial" font-weight="700" font-size="9" fill="#a0751a" text-anchor="middle">₹</text><path d="M40 30l20-12 10 8 22-14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`),
  cap: A(`<path d="M80 22l56 22-56 22-56-22z" fill="#fff"/><path d="M52 56v14c16 12 40 12 56 0V56l-28 11z" fill="#dcd5ff"/>
    <path d="M128 48v22" stroke="#ffe08a" stroke-width="3"/><circle cx="128" cy="72" r="4" fill="#ffe08a"/>`),
  bulb: A(`<path d="M80 16a26 26 0 0 0-16 46c4 4 6 8 6 12h20c0-4 2-8 6-12a26 26 0 0 0-16-46z" fill="#ffe08a"/><rect x="70" y="76" width="20" height="10" rx="3" fill="#fff"/>
    <path d="M40 40h-10M130 40h-10M50 16l-6-6M110 16l6-6" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M74 50l6-8 6 8" stroke="#a0751a" stroke-width="3" fill="none"/>`),
  sun: A(`<circle cx="80" cy="50" r="20" fill="#ffe08a"/><g stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M80 14v8M80 78v8M44 50h8M108 50h8M55 25l6 6M99 69l6 6M55 75l6-6M99 31l6-6"/></g>
    <path d="M72 50q8 8 16 0" stroke="#a0751a" stroke-width="3" fill="none" stroke-linecap="round"/>`),
};
