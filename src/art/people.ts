/**
 * Hand-written SVG illustrations (no external assets) for content that the PDF does not contain:
 * emotion faces, social-situation scenes and the older brother / older sister figures.
 */
import { svgUri } from './svg';

export type Expr = 'joy' | 'sad' | 'angry' | 'fear' | 'surprise' | 'calm' | 'cry' | 'smile';

const SKIN = '#F7C99F';
const SKIN_SHADE = '#EBAF83';
const INK = '#4A2E2A';

/** Facial features for a head centred on (0,0) with radius 70. */
function features(expr: Expr): string {
  const cheeks = (o = 0.55) =>
    `<ellipse cx="-42" cy="22" rx="13" ry="8" fill="#FF8FA3" opacity="${o}"/><ellipse cx="42" cy="22" rx="13" ry="8" fill="#FF8FA3" opacity="${o}"/>`;
  const dotEyes = (dy = 0, r = 8) =>
    `<circle cx="-24" cy="${dy}" r="${r}" fill="${INK}"/><circle cx="24" cy="${dy}" r="${r}" fill="${INK}"/>` +
    `<circle cx="-21" cy="${dy - 3}" r="${r / 3}" fill="#fff"/><circle cx="27" cy="${dy - 3}" r="${r / 3}" fill="#fff"/>`;
  switch (expr) {
    case 'joy':
      return (
        `<path d="M-36 0 Q-24 -16 -12 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>` +
        `<path d="M12 0 Q24 -16 36 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>` +
        `<path d="M-30 22 Q0 62 30 22 Z" fill="#7A2E3A"/><path d="M-16 40 Q0 52 16 40 Q0 34 -16 40Z" fill="#FF7A8A"/>` +
        `<path d="M-30 22 L30 22" stroke="#7A2E3A" stroke-width="3"/>` +
        cheeks(0.75)
      );
    case 'smile':
      return dotEyes(-2, 7) + `<path d="M-20 26 Q0 42 20 26" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>` + cheeks();
    case 'sad':
      return (
        `<path d="M-38 -22 L-14 -30" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` +
        `<path d="M38 -22 L14 -30" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` +
        dotEyes(0, 7) +
        `<path d="M-18 40 Q0 26 18 40" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
        `<path d="M-26 12 q-6 12 0 16 q6 -4 0 -16z" fill="#6EC6FF"/>` +
        cheeks(0.35)
      );
    case 'cry':
      return (
        `<path d="M-38 -20 L-14 -30" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` +
        `<path d="M38 -20 L14 -30" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` +
        `<path d="M-34 0 Q-24 8 -14 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
        `<path d="M14 0 Q24 8 34 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
        `<path d="M-30 6 q-8 18 0 26 q8 -8 0 -26z" fill="#6EC6FF"/><path d="M30 6 q-8 18 0 26 q8 -8 0 -26z" fill="#6EC6FF"/>` +
        `<ellipse cx="0" cy="38" rx="14" ry="10" fill="#7A2E3A"/>`
      );
    case 'angry':
      return (
        `<path d="M-40 -30 L-12 -16" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>` +
        `<path d="M40 -30 L12 -16" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>` +
        dotEyes(0, 7) +
        `<path d="M-20 38 Q0 24 20 38" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>` +
        `<ellipse cx="-42" cy="20" rx="14" ry="8" fill="#FF6B6B" opacity="0.6"/><ellipse cx="42" cy="20" rx="14" ry="8" fill="#FF6B6B" opacity="0.6"/>`
      );
    case 'fear':
      return (
        `<path d="M-38 -30 q8 -8 22 -4" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
        `<path d="M38 -30 q-8 -8 -22 -4" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
        `<circle cx="-24" cy="-4" r="13" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="24" cy="-4" r="13" fill="#fff" stroke="${INK}" stroke-width="3"/>` +
        `<circle cx="-24" cy="-2" r="5" fill="${INK}"/><circle cx="24" cy="-2" r="5" fill="${INK}"/>` +
        `<path d="M-18 38 q6 -8 12 0 q6 8 12 0 q6 -8 12 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" transform="translate(-6 0)"/>` +
        `<path d="M52 -30 q-8 14 0 20 q8 -6 0 -20z" fill="#9ADCFF"/>`
      );
    case 'surprise':
      return (
        `<path d="M-38 -34 Q-24 -46 -10 -34" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
        `<path d="M10 -34 Q24 -46 38 -34" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
        `<circle cx="-24" cy="-6" r="12" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="24" cy="-6" r="12" fill="#fff" stroke="${INK}" stroke-width="3"/>` +
        `<circle cx="-24" cy="-6" r="6" fill="${INK}"/><circle cx="24" cy="-6" r="6" fill="${INK}"/>` +
        `<ellipse cx="0" cy="36" rx="11" ry="15" fill="#7A2E3A"/>` +
        cheeks(0.45)
      );
    case 'calm':
      return (
        `<path d="M-36 0 Q-24 10 -12 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
        `<path d="M12 0 Q24 10 36 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
        `<path d="M-14 30 Q0 38 14 30" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
        cheeks(0.5)
      );
  }
}

interface HeadOpts {
  hair?: string;
  girl?: boolean;
  hat?: string;
}

/** Head (with hair) centred on (0,0), radius 70. */
function head(expr: Expr, { hair = '#4B2A1A', girl = false, hat }: HeadOpts = {}): string {
  const back = girl
    ? `<path d="M-74 -10 Q-80 60 -58 84 L-40 40 Z" fill="${hair}"/><path d="M74 -10 Q80 60 58 84 L40 40 Z" fill="${hair}"/>` +
      `<circle cx="-62" cy="74" r="12" fill="#FF6FA0"/><circle cx="62" cy="74" r="12" fill="#FF6FA0"/>`
    : '';
  const front = girl
    ? `<path d="M-70 -6 Q-72 -78 0 -76 Q72 -78 70 -6 Q52 -40 0 -40 Q-40 -44 -70 -6Z" fill="${hair}"/>`
    : `<path d="M-70 -10 Q-70 -80 0 -78 Q70 -80 70 -10 Q60 -36 30 -38 Q36 -24 20 -24 Q10 -44 -20 -36 Q-50 -40 -70 -10Z" fill="${hair}"/>`;
  const cap = hat
    ? `<path d="M-60 -40 Q0 -100 60 -40 Q0 -56 -60 -40Z" fill="${hat}"/><path d="M-60 -40 Q0 -56 60 -40" stroke="#FFD34E" stroke-width="5" fill="none"/>`
    : '';
  return (
    back +
    `<ellipse cx="-70" cy="6" rx="12" ry="16" fill="${SKIN_SHADE}"/><ellipse cx="70" cy="6" rx="12" ry="16" fill="${SKIN_SHADE}"/>` +
    `<circle r="70" fill="${SKIN}"/>` +
    front +
    cap +
    features(expr)
  );
}

/** A round emotion face for module 9 (viewBox 200×200). */
export function faceSvg(expr: Expr, girl = false, hair = '#4B2A1A'): string {
  return svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">` +
      `<circle cx="100" cy="104" r="92" fill="${bgFor(expr)}"/>` +
      `<g transform="translate(100 108)">${head(expr, { girl, hair })}</g></svg>`,
  );
}

function bgFor(expr: Expr) {
  return (
    {
      joy: '#FFF1B8', smile: '#FFF1B8', sad: '#D6ECFF', cry: '#D6ECFF', angry: '#FFD9D2',
      fear: '#E7DDFF', surprise: '#FFE3F0', calm: '#D9F5E5',
    } as Record<Expr, string>
  )[expr];
}

export interface KidOpts {
  x: number;
  y: number;
  s?: number;
  expr?: Expr;
  shirt?: string;
  pants?: string;
  hair?: string;
  girl?: boolean;
  pose?: 'stand' | 'sit' | 'fallen' | 'reach';
  flip?: boolean;
  hold?: 'bear' | 'none';
}

/** Small full-body child for scenes; (x,y) is the feet position. */
export function kid(o: KidOpts): string {
  const { x, y, s = 1, expr = 'smile', shirt = '#4AA8F0', pants = '#3B4A7A', hair, girl = false, pose = 'stand', flip, hold } = o;
  const legs =
    pose === 'sit'
      ? `<path d="M-22 -40 L-40 -6 L-70 -6" stroke="${pants}" stroke-width="22" stroke-linecap="round" fill="none"/>` +
        `<path d="M22 -40 L6 -6 L-24 -6" stroke="${pants}" stroke-width="22" stroke-linecap="round" fill="none"/>`
      : girl
        ? `<path d="M-48 -40 L48 -40 L60 -2 L-60 -2Z" fill="${shirt}"/><rect x="-26" y="-4" width="14" height="10" rx="5" fill="${SKIN}"/><rect x="12" y="-4" width="14" height="10" rx="5" fill="${SKIN}"/>`
        : `<rect x="-30" y="-48" width="24" height="48" rx="11" fill="${pants}"/><rect x="6" y="-48" width="24" height="48" rx="11" fill="${pants}"/>`;
  const shoes = pose === 'sit' ? '' : `<ellipse cx="-20" cy="2" rx="18" ry="9" fill="#5A3B2E"/><ellipse cx="20" cy="2" rx="18" ry="9" fill="#5A3B2E"/>`;
  const arms =
    pose === 'reach'
      ? `<path d="M30 -100 L80 -112" stroke="${shirt}" stroke-width="20" stroke-linecap="round"/><circle cx="86" cy="-114" r="11" fill="${SKIN}"/>` +
        `<path d="M-30 -100 L-44 -60" stroke="${shirt}" stroke-width="20" stroke-linecap="round"/><circle cx="-46" cy="-54" r="11" fill="${SKIN}"/>`
      : hold === 'bear'
        ? `<path d="M-30 -100 L-10 -76" stroke="${shirt}" stroke-width="20" stroke-linecap="round"/><path d="M30 -100 L10 -76" stroke="${shirt}" stroke-width="20" stroke-linecap="round"/>`
        : `<path d="M-32 -100 L-46 -58" stroke="${shirt}" stroke-width="20" stroke-linecap="round"/><circle cx="-48" cy="-52" r="11" fill="${SKIN}"/>` +
          `<path d="M32 -100 L46 -58" stroke="${shirt}" stroke-width="20" stroke-linecap="round"/><circle cx="48" cy="-52" r="11" fill="${SKIN}"/>`;
  const bear =
    hold === 'bear'
      ? `<g transform="translate(0 -74)"><circle cx="-16" cy="-22" r="9" fill="#B8783F"/><circle cx="16" cy="-22" r="9" fill="#B8783F"/>` +
        `<circle cy="-8" r="18" fill="#C98A4B"/><ellipse cy="18" rx="20" ry="18" fill="#C98A4B"/><circle cx="-6" cy="-10" r="2.6" fill="${INK}"/><circle cx="6" cy="-10" r="2.6" fill="${INK}"/>` +
        `<ellipse cy="-2" rx="6" ry="4" fill="#F2D2A9"/></g>`
      : '';
  const torso = `<path d="M-36 -116 Q0 -128 36 -116 L40 -40 L-40 -40Z" fill="${shirt}"/>`;
  const body =
    legs + shoes + torso + arms + bear + `<g transform="translate(0 -176) scale(0.72)">${head(expr, { hair: hair ?? (girl ? '#3A2214' : '#4B2A1A'), girl })}</g>`;
  const rot = pose === 'fallen' ? ' rotate(-78)' : '';
  const fy = pose === 'fallen' ? -30 : 0;
  return `<g transform="translate(${x} ${y + fy}) scale(${flip ? -s : s} ${s})${rot}">${body}</g>`;
}

/** Scene frame for social situations (viewBox 520×340). */
export function scene(inner: string, sky = '#DDF2FF', ground = '#B8E8A0'): string {
  return svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 340">` +
      `<rect width="520" height="340" rx="36" fill="${sky}"/>` +
      `<path d="M0 250 Q130 220 260 246 T520 238 V304 a36 36 0 0 1 -36 36 H36 a36 36 0 0 1 -36 -36Z" fill="${ground}"/>` +
      `<circle cx="450" cy="62" r="30" fill="#FFE17A"/>` +
      `<g fill="#fff" opacity=".9"><ellipse cx="90" cy="60" rx="40" ry="16"/><ellipse cx="120" cy="50" rx="26" ry="16"/></g>` +
      inner +
      `</svg>`,
  );
}

/** Older sibling figures (Аға, Әпке) drawn to sit with the PDF's family illustrations (viewBox 300×560). */
export function teenSvg(girl: boolean): string {
  const vest = girl ? '#D93A3A' : '#2F7D5B';
  const trim = '#FFCF4A';
  const lower = girl
    ? `<path d="M-70 40 Q0 20 70 40 L96 250 Q0 270 -96 250Z" fill="#F7E04B"/>` +
      `<path d="M-96 250 Q0 270 96 250" stroke="#E0B92E" stroke-width="8" fill="none"/>` +
      `<path d="M-84 180 Q0 196 84 180" stroke="#E0B92E" stroke-width="6" fill="none"/>` +
      `<rect x="-38" y="250" width="26" height="40" rx="10" fill="#C0392B"/><rect x="12" y="250" width="26" height="40" rx="10" fill="#C0392B"/>`
    : `<rect x="-52" y="40" width="46" height="230" rx="18" fill="#2E3150"/><rect x="6" y="40" width="46" height="230" rx="18" fill="#2E3150"/>` +
      `<path d="M-60 268 h56 v22 h-70 q0 -22 14 -22z" fill="#5A3B2E"/><path d="M60 268 h-56 v22 h70 q0 -22 -14 -22z" fill="#5A3B2E"/>`;
  const shirt = girl ? '#F7E04B' : '#F4F7FB';
  const hat = girl
    ? `<path d="M-48 -230 Q0 -290 48 -230Z" fill="#D93A3A"/><path d="M-50 -230 h100" stroke="${trim}" stroke-width="7"/>` +
      `<path d="M0 -270 q20 -40 46 -50 q-14 30 -30 56z" fill="#fff"/>`
    : `<path d="M-50 -228 Q0 -290 50 -228Z" fill="#2E3150"/><path d="M-30 -250 q30 -14 60 0" stroke="${trim}" stroke-width="5" fill="none"/>`;
  const braids = girl
    ? `<path d="M-62 -170 q-24 80 -6 150" stroke="#2A1810" stroke-width="20" fill="none" stroke-linecap="round"/>` +
      `<path d="M62 -170 q24 80 6 150" stroke="#2A1810" stroke-width="20" fill="none" stroke-linecap="round"/>` +
      `<circle cx="-66" cy="-16" r="10" fill="#D93A3A"/><circle cx="66" cy="-16" r="10" fill="#D93A3A"/>`
    : '';
  const body =
    braids +
    lower +
    `<path d="M-74 -96 Q0 -116 74 -96 L72 60 L-72 60Z" fill="${shirt}"/>` +
    `<path d="M-74 -96 L-36 -100 L-30 60 L-72 60Z" fill="${vest}"/><path d="M74 -96 L36 -100 L30 60 L72 60Z" fill="${vest}"/>` +
    `<path d="M-36 -100 L-30 60" stroke="${trim}" stroke-width="7"/><path d="M36 -100 L30 60" stroke="${trim}" stroke-width="7"/>` +
    `<path d="M-72 58 H-30 M72 58 H30" stroke="${trim}" stroke-width="7"/>` +
    `<path d="M-74 -90 Q-110 -20 -96 40" stroke="${shirt}" stroke-width="30" fill="none" stroke-linecap="round"/><circle cx="-96" cy="50" r="15" fill="${SKIN}"/>` +
    `<path d="M74 -90 Q110 -20 96 40" stroke="${shirt}" stroke-width="30" fill="none" stroke-linecap="round"/><circle cx="96" cy="50" r="15" fill="${SKIN}"/>` +
    `<rect x="-16" y="-124" width="32" height="30" rx="10" fill="${SKIN_SHADE}"/>` +
    `<g transform="translate(0 -176) scale(0.86)">${head('smile', { girl: false, hair: '#2A1810' })}</g>` +
    hat;
  return svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 560"><g transform="translate(150 266)">${body}</g></svg>`,
  );
}
