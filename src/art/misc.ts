import { svgUri } from './svg';

/** Mercury is missing from the PDF planet page; drawn to match the painted planets. */
export const mercurySvg = svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
<defs>
  <radialGradient id="m" cx="35%" cy="32%" r="75%">
    <stop offset="0" stop-color="#E9E3DC"/><stop offset=".55" stop-color="#A9A097"/><stop offset="1" stop-color="#5E5650"/>
  </radialGradient>
</defs>
<circle cx="100" cy="100" r="92" fill="url(#m)"/>
<g fill="#7D746C" opacity=".55">
  <circle cx="70" cy="74" r="14"/><circle cx="128" cy="60" r="9"/><circle cx="120" cy="122" r="18"/>
  <circle cx="62" cy="134" r="10"/><circle cx="150" cy="104" r="7"/><circle cx="94" cy="160" r="8"/>
</g>
<g fill="none" stroke="#F3EEE8" stroke-width="2" opacity=".55">
  <path d="M58 70 a14 14 0 0 1 22 -6"/><path d="M106 112 a18 18 0 0 1 28 -6"/><path d="M54 128 a10 10 0 0 1 14 -4"/>
</g>
</svg>`);

/** "Бұлтты" (cloudy) icon — the PDF draws it as vector art, recreated here. */
export const cloudySvg = svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 150">
<defs>
  <linearGradient id="c" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#7DB8F5"/><stop offset="1" stop-color="#3D82D6"/>
  </linearGradient>
</defs>
<path d="M50 128 C18 128 8 96 30 82 C22 54 54 38 74 52 C84 22 136 18 148 50 C176 40 206 62 194 92 C214 104 204 130 180 128 Z"
  fill="url(#c)" stroke="#2C5E9E" stroke-width="5" stroke-linejoin="round"/>
<path d="M44 76 C50 64 64 60 74 66" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>
<circle cx="70" cy="138" r="7" fill="#3D82D6" stroke="#2C5E9E" stroke-width="3"/>
</svg>`);
