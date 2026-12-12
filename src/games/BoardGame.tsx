import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { BoardActivity, Piece, Target } from '../types';
import { shuffle } from '../engine/random';
import { useDragDrop } from '../engine/useDragDrop';
import { sfx } from '../audio/sfx';
import { speak } from '../audio/speech';
import { matchLine, targetLine } from '../audio/lines';
import { SpeakerIcon } from '../components/Icons';
import type { GameProps } from './types';

/**
 * Universal drag-and-drop board. Every matching game (sorting into baskets, silhouettes,
 * profession ↔ tool, family around the yurt, planet order, emotion ↔ situation) is this
 * component with a different layout and target style.
 */
export function BoardGame({ activity, color, onAnswer, onProgress, onComplete }: GameProps<BoardActivity>) {
  const a = activity;
  const queue = useMemo(() => shuffle(a.pieces), [a]);
  const targets = useMemo(() => (a.fixedTargets ? a.targets : shuffle(a.targets)), [a]);
  const [placed, setPlaced] = useState<Record<string, string>>({}); // pieceId -> targetId
  const [shake, setShake] = useState<{ id: string; n: number } | null>(null);
  const [pop, setPop] = useState<string | null>(null);
  const finished = useRef(false);
  const mistakes = useRef(0);

  const traySize = a.traySize ?? 5;
  const remaining = queue.filter((p) => !placed[p.id]);
  const tray = remaining.slice(0, traySize);
  const pieceById = useMemo(() => Object.fromEntries(a.pieces.map((p) => [p.id, p])), [a]);
  const placedOn = (targetId: string) => a.pieces.filter((p) => placed[p.id] === targetId);

  const handleDrop = (pieceId: string, targetId: string | null) => {
    if (!targetId || placed[pieceId] || finished.current) return;
    const piece = pieceById[pieceId];
    if (piece.target === targetId) {
      const next = { ...placed, [pieceId]: targetId };
      setPlaced(next);
      setPop(targetId);
      const done = Object.keys(next).length;
      onProgress(done, a.pieces.length);
      onAnswer(true); // says the praise
      const t = a.targets.find((x) => x.id === targetId)!;
      speak(matchLine(a, t, piece), { queue: true });
      if (done === a.pieces.length) {
        finished.current = true;
        window.setTimeout(() => onComplete(mistakes.current), 1100);
      }
    } else {
      mistakes.current += 1;
      setShake((s) => ({ id: pieceId, n: (s?.n ?? 0) + 1 }));
      onAnswer(false);
    }
  };

  const dd = useDragDrop(handleDrop);

  const targetProps = (t: Target) => ({
    'data-drop-id': t.id,
    onClick: () => {
      if (dd.placeSelected(t.id)) return;
      // nothing chosen yet: say what this place is (children can't read the labels)
      const line = targetLine(a, t, placedOn(t.id).length > 0);
      if (line) speak(line);
    },
  });

  const ctx: RenderCtx = {
    a,
    color,
    placedOn,
    hover: dd.hoverTarget,
    hint: dd.selected !== null || dd.drag !== null,
    pop,
    targetProps,
  };

  const trayNode = (
    <Tray
      pieces={tray}
      vertical={a.layout === 'ring' || a.layout === 'baskets'}
      showLabels={!!a.showPieceLabels}
      selected={dd.selected}
      dragging={dd.drag?.pieceId ?? null}
      shake={shake}
      onPointerDown={(id, e) => {
        sfx.pick();
        speak(pieceById[id].label);
        dd.onPointerDown(id, e);
      }}
    />
  );

  return (
    <div className="relative h-full w-full">
      {a.layout === 'grid' && <GridLayout ctx={ctx} targets={targets} tray={trayNode} />}
      {a.layout === 'baskets' && <BasketLayout ctx={ctx} targets={targets} tray={trayNode} />}
      {a.layout === 'ring' && <RingLayout ctx={ctx} targets={targets} tray={trayNode} />}
      {a.layout === 'row' && <RowLayout ctx={ctx} targets={targets} tray={trayNode} />}
      {dd.drag &&
        createPortal(
          <div
            className="pointer-events-none fixed z-[100]"
            style={{ left: dd.drag.x - dd.drag.w / 2, top: dd.drag.y - dd.drag.h / 2, width: dd.drag.w, height: dd.drag.h }}
          >
            <div className="h-full w-full rotate-3 scale-110 drop-shadow-2xl">
              <PieceFace piece={pieceById[dd.drag.pieceId]} showLabel={!!a.showPieceLabels} lifted />
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}

// ---------------------------------------------------------------------------------------------

interface RenderCtx {
  a: BoardActivity;
  color: string;
  placedOn: (targetId: string) => Piece[];
  hover: string | null;
  hint: boolean;
  pop: string | null;
  targetProps: (t: Target) => Record<string, unknown>;
}

function PieceFace({ piece, showLabel, lifted }: { piece: Piece; showLabel: boolean; lifted?: boolean }) {
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center rounded-4xl bg-white p-3 ${lifted ? 'ring-8 ring-sun-300' : 'shadow-card'}`}
    >
      <div className="flex min-h-0 w-full flex-1 items-center justify-center">
        {piece.img ? (
          <img src={piece.img} alt={piece.label} className="max-h-full max-w-full object-contain" />
        ) : (
          <span className="text-7xl">{piece.emoji}</span>
        )}
      </div>
      {showLabel && <span className="mt-1 text-center text-xl font-black leading-tight text-ink">{piece.label}</span>}
    </div>
  );
}

function Tray(props: {
  pieces: Piece[];
  vertical: boolean;
  showLabels: boolean;
  selected: string | null;
  dragging: string | null;
  shake: { id: string; n: number } | null;
  onPointerDown: (id: string, e: React.PointerEvent) => void;
}) {
  const { pieces, vertical, showLabels, selected, dragging, shake } = props;
  const size = vertical ? 160 : 170;
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-5xl bg-white/55 p-4 shadow-soft backdrop-blur-sm ring-4 ring-white/80 ${vertical ? 'flex-wrap content-center gap-4' : 'gap-5'}`}
      style={vertical ? { width: 2 * size + 52 } : { minHeight: size + 32 }}
    >
      <AnimatePresence mode="popLayout">
        {pieces.map((p) => (
          <motion.div
            key={p.id}
            layout
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: selected === p.id ? 1.08 : 1, opacity: dragging === p.id ? 0.25 : 1, y: selected === p.id ? -10 : 0 }}
            exit={{ scale: 0, opacity: 0, transition: { duration: 0.2 } }}
            onPointerDown={(e) => props.onPointerDown(p.id, e)}
            className={`cursor-grab touch-none rounded-4xl active:cursor-grabbing ${selected === p.id ? 'ring-8 ring-sun-500' : ''}`}
            style={{ width: size, height: size + (showLabels ? 26 : 0) }}
            role="button"
            aria-label={p.label}
            data-piece-id={p.id}
          >
            <motion.div
              key={shake?.id === p.id ? shake.n : 0}
              className="h-full w-full"
              animate={shake?.id === p.id ? { x: [0, -16, 14, -10, 8, 0], rotate: [0, -4, 4, -2, 0] } : { x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <PieceFace piece={p} showLabel={showLabels} />
            </motion.div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

/** Common wrapper giving every target hover / hint / pop feedback. */
function DropZone({ ctx, t, className = '', style, children, matched }: {
  ctx: RenderCtx; t: Target; className?: string; style?: CSSProperties; children: ReactNode; matched: boolean;
}) {
  const hovered = ctx.hover === t.id;
  return (
    <motion.div
      {...ctx.targetProps(t)}
      animate={ctx.pop === t.id && matched ? { scale: [1, 1.12, 1] } : { scale: hovered ? 1.06 : 1 }}
      transition={{ duration: 0.35 }}
      className={`relative ${className} ${hovered ? 'ring-[10px] ring-sun-300' : ''} ${ctx.hint && !matched ? 'cursor-pointer' : ''}`}
      style={style}
    >
      {children}
      {ctx.hint && !matched && !hovered && (
        <span className="pointer-events-none absolute inset-0 animate-pulse rounded-[inherit] ring-4 ring-sun-300/70" />
      )}
    </motion.div>
  );
}

/** Shows that tapping this card says its name aloud. */
function HearBadge() {
  return (
    <span className="pointer-events-none absolute left-2 top-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-sun-300 text-ink shadow-pop">
      <SpeakerIcon size={24} />
    </span>
  );
}

function Label({ text, color, big }: { text: string; color: string; big?: boolean }) {
  return (
    <span
      className={`whitespace-nowrap rounded-full px-5 py-1 font-black text-white shadow-pop ${big ? 'text-3xl' : 'text-2xl'}`}
      style={{ background: color }}
    >
      {text}
    </span>
  );
}

/** Renders one target according to the activity's target style. */
function TargetCard({ ctx, t, w, h }: { ctx: RenderCtx; t: Target; w: number; h: number }) {
  const style = ctx.a.targetStyle;
  const pieces = ctx.placedOn(t.id);
  const matched = pieces.length > 0;
  const piece = pieces[0];

  if (style === 'silhouette') {
    return (
      <DropZone ctx={ctx} t={t} matched={matched} className="flex flex-col items-center justify-center rounded-4xl bg-white/70 p-3 shadow-card" style={{ width: w, height: h }}>
        <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
          <img src={t.img} alt="" className={`absolute max-h-full max-w-full object-contain ${matched ? 'opacity-0' : 'silhouette'}`} />
          {matched && (
            <motion.img
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={t.img}
              alt={t.label}
              className="absolute max-h-full max-w-full object-contain"
            />
          )}
        </div>
        <div className="flex h-12 items-center">
          {matched ? (
            <motion.span initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
              <Label text={t.label} color={ctx.color} />
            </motion.span>
          ) : (
            <span className="text-3xl font-black text-ink/25">?</span>
          )}
        </div>
        {matched && t.caption && (
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-full text-center text-base font-bold leading-tight text-ink/70">
            {t.caption}
          </motion.span>
        )}
      </DropZone>
    );
  }

  if (style === 'card') {
    // A profession card: the person, with a badge where the tool lands.
    return (
      <DropZone ctx={ctx} t={t} matched={matched} className="flex flex-col items-center rounded-4xl bg-white p-2 shadow-card" style={{ width: w, height: h }}>
        <div className="flex min-h-0 w-full flex-1 items-center justify-center">
          <img src={t.img} alt={t.label} className="max-h-full max-w-full object-contain" />
        </div>
        <span className="text-lg font-black leading-tight text-ink">{t.label}</span>
        <div
          className={`absolute -right-4 -top-4 flex h-[78px] w-[78px] items-center justify-center rounded-full border-4 ${matched ? 'border-mint-500 bg-white' : 'border-dashed border-ink/25 bg-white/80'}`}
        >
          {matched ? (
            <motion.img initial={{ scale: 0 }} animate={{ scale: 1 }} src={piece.img} alt={piece.label} className="h-[60px] w-[60px] object-contain" />
          ) : (
            <span className="text-3xl font-black text-ink/25">?</span>
          )}
        </div>
      </DropZone>
    );
  }

  if (style === 'label' || style === 'slot') {
    const isSlot = style === 'slot';
    return (
      <DropZone
        ctx={ctx}
        t={t}
        matched={matched}
        className={`flex flex-col items-center justify-between p-2 ${isSlot ? 'rounded-full' : 'rounded-4xl bg-white/85 shadow-card'}`}
        style={{ width: w, height: h }}
      >
        <div
          className={`relative flex min-h-0 w-full flex-1 items-center justify-center ${
            isSlot ? 'rounded-full border-4 border-dashed border-white/60 bg-white/10' : matched ? '' : 'm-1 rounded-3xl border-4 border-dashed border-ink/15'
          }`}
        >
          {isSlot && !matched && <span className="text-5xl font-black text-white/70">{t.caption}</span>}
          {matched && <motion.img initial={{ scale: 0.3 }} animate={{ scale: 1 }} src={piece.img} alt={t.label} className="absolute max-h-full max-w-full object-contain p-1" />}
        </div>
        {!isSlot && <HearBadge />}
        <div className="mt-1 flex flex-col items-center">
          {isSlot ? (
            <span className={`h-7 text-xl font-black ${matched ? 'text-sun-300' : 'text-white/80'}`}>{matched ? t.label : ''}</span>
          ) : (
            <>
              <Label text={t.label} color={ctx.color} />
              {t.caption && <span className="text-lg font-bold text-ink/60">({t.caption})</span>}
            </>
          )}
        </div>
      </DropZone>
    );
  }

  if (style === 'scene') {
    return (
      <DropZone ctx={ctx} t={t} matched={matched} className="flex items-center gap-4 rounded-4xl bg-white/90 p-4 shadow-card" style={{ width: w, height: h }}>
        <HearBadge />
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <span className="text-6xl leading-none">{t.emoji}</span>
          <span className="mt-2 text-xl font-extrabold leading-tight text-ink">{t.label}</span>
        </div>
        <div className={`relative flex h-[150px] w-[150px] shrink-0 items-center justify-center rounded-full ${matched ? '' : 'border-4 border-dashed border-ink/20 bg-cream'}`}>
          {matched ? (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex flex-col items-center">
              <img src={piece.img} alt={piece.label} className="h-[130px] w-[130px]" />
              <span className="-mt-3"><Label text={t.caption ?? piece.label} color={ctx.color} /></span>
            </motion.div>
          ) : (
            <span className="text-5xl text-ink/20">?</span>
          )}
        </div>
      </DropZone>
    );
  }

  // basket
  return (
    <DropZone ctx={ctx} t={t} matched={false} className="flex flex-col overflow-hidden rounded-5xl bg-white/85 shadow-card ring-8 ring-white" style={{ width: w, height: h }}>
      <div className="relative h-[200px] shrink-0">
        {t.bg && <img src={t.bg} alt="" className="h-full w-full object-cover" />}
        <HearBadge />
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center bg-gradient-to-t from-white via-white/80 to-transparent pb-2 pt-8">
          <span className="text-4xl font-black text-ink">{t.label}</span>
          {t.caption && <span className="text-xl font-bold text-ink/60">{t.caption}</span>}
        </div>
      </div>
      <div className="grid flex-1 grid-cols-4 content-start gap-2 p-4">
        <AnimatePresence>
          {pieces.map((p) => (
            <motion.div key={p.id} initial={{ scale: 0, y: -40 }} animate={{ scale: 1, y: 0 }} className="flex flex-col items-center rounded-2xl bg-white p-1 shadow-card">
              <img src={p.img} alt={p.label} className="h-[78px] w-[100px] object-contain" />
              <span className="text-sm font-black text-ink">{p.label}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </DropZone>
  );
}

// --- Layouts (play area is 1600 × 690) -------------------------------------------------------

type LayoutProps = { ctx: RenderCtx; targets: Target[]; tray: ReactNode };

function GridLayout({ ctx, targets, tray }: LayoutProps) {
  const cols = ctx.a.columns ?? 3;
  const rows = Math.ceil(targets.length / cols);
  const gap = 22;
  const areaW = 1520;
  const areaH = 460;
  const w = Math.floor((areaW - gap * (cols - 1)) / cols);
  const h = Math.floor((areaH - gap * (rows - 1)) / rows);
  const cw = ctx.a.targetStyle === 'label' ? Math.min(w, 300) : w;
  return (
    <div className="flex h-full flex-col items-center justify-between pb-2">
      <div className="grid justify-center" style={{ gridTemplateColumns: `repeat(${cols}, ${cw}px)`, gap }}>
        {targets.map((t) => (
          <TargetCard key={t.id} ctx={ctx} t={t} w={cw} h={h} />
        ))}
      </div>
      {tray}
    </div>
  );
}

function BasketLayout({ ctx, targets, tray }: LayoutProps) {
  return (
    <div className="flex h-full items-center justify-center gap-8">
      <TargetCard ctx={ctx} t={targets[0]} w={540} h={670} />
      {tray}
      <TargetCard ctx={ctx} t={targets[1]} w={540} h={670} />
    </div>
  );
}

function RingLayout({ ctx, targets, tray }: LayoutProps) {
  const W = 1110;
  const H = 690;
  const cx = W / 2;
  const cy = H / 2;
  const rx = 465;
  const ry = 258;
  const cw = 172;
  const ch = 172;
  const center = ctx.a.center;
  return (
    <div className="flex h-full items-center justify-between px-4">
      <div className="relative" style={{ width: W, height: H }}>
        <svg className="absolute inset-0" width={W} height={H}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="white" strokeWidth="8" strokeDasharray="4 18" strokeLinecap="round" opacity=".9" />
        </svg>
        <div className="absolute flex items-center justify-center" style={{ left: cx - 230, top: cy - 140, width: 460, height: 280 }}>
          {center?.img ? (
            <img src={center.img} alt="" className="max-h-full max-w-full object-contain drop-shadow-xl" />
          ) : (
            <div className="flex h-[230px] w-[230px] items-center justify-center rounded-full text-center text-4xl font-black leading-tight text-white shadow-card ring-[10px] ring-white" style={{ background: ctx.color }}>
              {center?.label}
            </div>
          )}
        </div>
        {targets.map((t, i) => {
          const ang = -Math.PI / 2 + (i * 2 * Math.PI) / targets.length;
          const x = cx + rx * Math.cos(ang) - cw / 2;
          const y = cy + ry * Math.sin(ang) - ch / 2;
          return (
            <div key={t.id} className="absolute" style={{ left: x, top: y }}>
              <TargetCard ctx={ctx} t={t} w={cw} h={ch} />
            </div>
          );
        })}
      </div>
      {tray}
    </div>
  );
}

function RowLayout({ ctx, targets, tray }: LayoutProps) {
  const n = targets.length;
  const w = Math.min(160, Math.floor(1540 / n) - 8);
  return (
    <div className="flex h-full flex-col items-center justify-between pb-2">
      <div className="relative mt-6 w-[1560px]">
        <svg className="absolute left-0 top-0" width="1560" height="260">
          <path d="M20 120 Q780 260 1540 120" fill="none" stroke="white" strokeOpacity=".5" strokeWidth="5" strokeDasharray="2 16" strokeLinecap="round" />
        </svg>
        <div className="relative flex justify-between px-1">
          {targets.map((t, i) => {
            const k = i / (n - 1);
            const dy = 4 * k * (1 - k) * 70; // follow the orbit arc
            return (
              <div key={t.id} style={{ marginTop: dy }}>
                <TargetCard ctx={ctx} t={t} w={w} h={w + 40} />
              </div>
            );
          })}
        </div>
      </div>
      {tray}
    </div>
  );
}
