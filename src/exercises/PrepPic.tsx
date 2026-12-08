// Small pictures for the little place words. One box, one ball: where the ball is, or where it is
// going, is the meaning. Green = it stays there (dem). Red = it travels there (den).
import type { ReactNode } from "react";

const G = "var(--dat)", R = "var(--akk)", INK = "currentColor";
const box = (x = 22, y = 26, w = 20, h = 20) => <rect x={x} y={y} width={w} height={h} rx={2} fill="none" stroke={INK} strokeWidth={2.5} />;
const ball = (cx: number, cy: number, c = G) => <circle cx={cx} cy={cy} r={5} fill={c} />;
const arrow = (x1: number, y1: number, x2: number, y2: number, c = R) => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 6;
  const p = (d: number) => `${x2 - h * Math.cos(a + d)},${y2 - h * Math.sin(a + d)}`;
  return <g stroke={c} strokeWidth={2.5} strokeLinecap="round" fill="none"><line x1={x1} y1={y1} x2={x2} y2={y2} /><polyline points={`${p(0.5)} ${x2},${y2} ${p(-0.5)}`} /></g>;
};

const PICS: Record<string, () => ReactNode> = {
  in: () => <>{box()}{ball(32, 36)}</>,
  in_to: () => <>{box()}{arrow(4, 36, 28, 36)}</>,
  an: () => <>{box()}{ball(48, 36)}</>,
  an_to: () => <>{box()}{arrow(62, 36, 46, 36)}</>,
  auf: () => <>{box()}{ball(32, 20)}</>,
  auf_to: () => <>{box()}{arrow(32, 2, 32, 22)}</>,
  ueber: () => <>{box()}{ball(32, 9)}</>,
  ueber_to: () => <>{box()}<path d="M8 22 Q32 -6 56 22" fill="none" stroke={R} strokeWidth={2.5} strokeLinecap="round" />{arrow(50, 14, 56, 22)}</>,
  unter: () => <>{box(22, 14)}{ball(32, 46)}</>,
  unter_to: () => <>{box(22, 14)}{arrow(6, 46, 30, 46)}</>,
  // the thick edge is the front of the box (its door)
  vor: () => <>{box()}<line x1={22} y1={28} x2={22} y2={44} stroke={INK} strokeWidth={6} />{ball(10, 36)}</>,
  vor_to: () => <>{box(30)}<line x1={30} y1={28} x2={30} y2={44} stroke={INK} strokeWidth={6} />{arrow(2, 36, 22, 36)}</>,
  hinter: () => <>{ball(46, 24)}<rect x={22} y={26} width={20} height={20} rx={2} fill="var(--mantine-color-body)" stroke={INK} strokeWidth={2.5} /><line x1={22} y1={28} x2={22} y2={44} stroke={INK} strokeWidth={6} /></>,
  hinter_to: () => <>{box(14)}<line x1={14} y1={28} x2={14} y2={44} stroke={INK} strokeWidth={6} /><path d="M24 8 Q52 8 46 30" fill="none" stroke={R} strokeWidth={2.5} strokeLinecap="round" />{arrow(50, 20, 46, 32)}</>,
  neben: () => <>{box(14)}{ball(48, 36)}</>,
  neben_to: () => <>{box(8)}{arrow(62, 36, 40, 36)}</>,
  zwischen: () => <>{box(4, 26, 16, 20)}{box(44, 26, 16, 20)}{ball(32, 36)}</>,
  zwischen_to: () => <>{box(4, 26, 16, 20)}{box(44, 26, 16, 20)}{arrow(32, 4, 32, 32)}</>,
  aus: () => <>{box(8)}{arrow(18, 36, 56, 36, G)}</>,
  bei: () => <><path d="M14 30 L26 18 L38 30" fill="none" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />{box(16, 30)}{ball(50, 42)}</>,
  mit: () => <>{ball(22, 36)}{ball(42, 36)}<line x1={27} y1={36} x2={37} y2={36} stroke={G} strokeWidth={2.5} /></>,
  nach: () => <>{arrow(4, 40, 38, 40, G)}<path d="M50 18 a8 8 0 1 1 0.01 0 M50 34 L50 48" fill="none" stroke={INK} strokeWidth={2.5} strokeLinecap="round" /></>,
  seit: () => <><line x1={14} y1={24} x2={14} y2={48} stroke={INK} strokeWidth={2.5} />{ball(14, 36)}{arrow(20, 36, 58, 36, G)}</>,
  von: () => <>{box(4)}{arrow(28, 36, 60, 36, G)}</>,
  zu: () => <>{box(40)}{arrow(4, 36, 34, 36, G)}</>,
  gegenueber: () => <>{ball(12, 36)}<line x1={32} y1={12} x2={32} y2={60} stroke={INK} strokeWidth={2} strokeDasharray="4 4" />{box(42)}</>,
  durch: () => <>{box()}{arrow(4, 36, 60, 36)}</>,
  fuer: () => <>{ball(10, 36, R)}{arrow(18, 36, 34, 36)}{box(40, 28, 18, 16)}<line x1={49} y1={28} x2={49} y2={44} stroke={INK} strokeWidth={2} /><line x1={40} y1={36} x2={58} y2={36} stroke={INK} strokeWidth={2} /></>,
  gegen: () => <>{arrow(6, 36, 42, 36)}<line x1={48} y1={14} x2={48} y2={58} stroke={INK} strokeWidth={6} /></>,
  ohne: () => <>{ball(20, 36, R)}<circle cx={44} cy={36} r={5} fill="none" stroke={INK} strokeWidth={2} /><line x1={36} y1={28} x2={52} y2={44} stroke={R} strokeWidth={2.5} /></>,
  um: () => <>{box(24, 28, 16, 16)}<path d="M32 12 a24 24 0 1 1 -17 7" fill="none" stroke={R} strokeWidth={2.5} strokeLinecap="round" />{arrow(22, 10, 14, 20)}</>,
  bis: () => <>{arrow(6, 36, 46, 36)}<line x1={52} y1={20} x2={52} y2={52} stroke={INK} strokeWidth={5} /></>,
};

export const hasPic = (kind: string) => kind in PICS;

export function PrepPic({ kind, size = 76 }: { kind: string; size?: number }) {
  const draw = PICS[kind];
  if (!draw) return null;
  return <svg viewBox="0 0 64 64" width={size} height={size} role="img" aria-label={kind} style={{ flexShrink: 0 }}>{draw()}</svg>;
}
