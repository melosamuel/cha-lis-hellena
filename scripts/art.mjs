import { writeFileSync } from "node:fs";
const svg = (body, box = "0 0 200 200") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}"><filter id="w" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence baseFrequency=".06" numOctaves="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter><g filter="url(#w)">${body}</g></svg>`;
const c = (x, y, r, f, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" opacity="${o}"/>`;
const e = (x, y, rx, ry, f) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"/>`;
const F = "#dfbd93", L = "#f5e3c8", D = "#5d3f3a", P = "#d98ca3";
const bow = (x, y) => `<path d="M${x} ${y}l-22-12q-8 12 0 24zM${x} ${y}l22-12q8 12 0 24zM${x} ${y}l-10 24M${x} ${y}l10 24" fill="${P}" stroke="${P}" stroke-width="5" stroke-linejoin="round"/>${c(x, y, 6, "#c56b86")}`;
const bear = e(100,158,44,36,F)+e(100,164,27,23,L)+[62,138].map(x=>e(x,184,22,15,F)+e(x,186,11,8,L)).join("")+[52,148].map(x=>e(x,148,14,22,F)).join("")+[60,140].map(x=>c(x,44,21,F)+c(x,44,11,"#eec3c4")).join("")+e(100,80,52,46,F)+e(100,97,25,19,L)+c(80,76,5,D)+c(120,76,5,D)+e(100,89,8,6,D)+`<path d="M90 101q10 9 20 0" fill="none" stroke="${D}" stroke-width="2.5"/>`+c(68,92,8,P,.4)+c(132,92,8,P,.4)+bow(100,128);
const balloons = [[40,50,"#cf93a8"],[92,30,"#e8bcc8"],[62,92,"#f3dfcb"]].map(([x,y,f])=>`<path d="M${x} ${y+38}L150 190" stroke="#b9978f" fill="none"/>`+e(x,y,32,38,f)).join("");
const star = (x,y,s=1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-10l3 7 7 1-5 5 1 8-6-4-6 4 1-8-5-5 7-1z" fill="#ecc777"/>`;
const deco = (n, body, box) => writeFileSync(`public/images/decorations/${n}.svg`, svg(body, box));
deco("balloons", balloons+`<g transform="translate(70 40)">${bear}</g>`+star(250,40,1.4)+star(20,170)+star(230,130,.8), "0 0 280 250");
deco("moon", `<path d="M95 20a105 105 0 1 0 130 135A90 90 0 0 1 95 20z" fill="#eebdca"/><g transform="translate(95 68) scale(.65)">${bear}</g>`+star(200,45)+star(30,60,.8), "0 0 250 240");
deco("basket", `<g transform="translate(30 0)">${bear}</g><path d="M30 145h200l-22 70H52z" fill="#cda574"/><path d="M38 165h184M46 188h168" stroke="#a98055" stroke-width="4"/>${bow(130,150)}`, "0 0 260 225");

const item = (path, body) => writeFileSync(`public/images/catalog/${path}.svg`, svg(c(100,100,92,"#fbeaee")+body));
for (const s of ["RN","P","M","G"]) item(`diapers/diaper-${s.toLowerCase()}`, `<path d="M40 60h120v30q-35 8-40 65H80q-5-57-40-65z" fill="#fffdf9" stroke="${P}" stroke-width="4"/><path d="M40 72h120" stroke="#e8bcc8" stroke-width="8"/><text x="100" y="112" text-anchor="middle" font-family="serif" font-size="28" fill="${D}">${s}</text>`);
const shape = (d, f = "#e6a9ba") => `<path d="${d}" fill="${f}" stroke="#b9657e" stroke-width="3" stroke-linejoin="round"/>`;
const body = "M75 48q25 22 50 0l38 24-16 26-15-8v42l-22 28h-20l-22-28V90l-15 8-16-26z";
const gifts = {
  body: shape(body)+c(92,150,3,D)+c(108,150,3,D),
  macacao: shape("M75 40q25 22 50 0l38 24-16 26-15-8v82h-25l-7-38-7 38H68V82l-15 8-16-26z","#d99fb0"),
  meias: shape("M55 45h34v70l-20 34q-22 14-32-4t18-44z")+shape("M115 45h34v70l-20 34q-22 14-32-4t18-44z","#f3dfcb"),
  touca: shape("M50 135q0-85 50-85t50 85z")+shape("M44 130h112v26H44z","#f3dfcb")+c(100,45,16,"#fff"),
  manta: shape("M45 55h110v95H45z","#f3dfcb")+shape("M45 55h75L45 120z"),
  toalha: shape("M50 75l50-45 50 45v85H50z","#fff7f0")+shape("M50 75l50-45 50 45z"),
  babador: shape("M68 45q0 40 32 40t32-40q38 40 20 85t-52 40q-34 5-52-40t20-85z")+bow(100,115),
  "fralda-de-pano": shape("M45 60h110l-55 100z","#fff7f0")+shape("M70 60h60l-30 30z","#f3dfcb"),
  "livro-de-pano": shape("M40 55q30-12 60 8 30-20 60-8v90q-30-12-60 8-30-20-60-8z","#fff7f0")+c(70,100,16,P)+star(130,100,1.8),
  chocalho: shape("M92 105h16v60H92z","#f3dfcb")+c(100,72,40,"#e6a9ba")+c(86,66,8,"#fff")+c(114,82,8,"#ecc777"),
};
for (const [n, b] of Object.entries(gifts)) item(`presents/${n}`, b);
