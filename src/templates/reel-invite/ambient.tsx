import { motion, useTransform, type MotionValue } from 'framer-motion'
import type { CSSProperties } from 'react'

/** Marigold toran (garland) with little bells. */
export function Garland({ scallops = 3, className = '', style }: { scallops?: number; className?: string; style?: CSSProperties }) {
  const S = 130
  const W = scallops * S
  const cols = ['#f59e0b', '#fb923c', '#fbbf24', '#ea580c']
  const beads: { x: number; y: number; c: string; r: number }[] = []
  for (let i = 0; i < scallops; i++)
    for (let k = 1; k < 16; k++) {
      const t = k / 16
      beads.push({ x: i * S + t * S, y: 4 + 24 * Math.sin(Math.PI * t) + (k % 2 ? 1.5 : 0), c: cols[k % 4], r: 4 + (k % 2) * 0.9 })
    }
  return (
    <svg viewBox={`0 0 ${W} 52`} className={className} style={style} aria-hidden>
      {Array.from({ length: scallops }).map((_, i) => (
        <path key={i} d={`M${i * S} 4 Q${i * S + S / 2} 52 ${(i + 1) * S} 4`} fill="none" stroke="#8a5a1a" strokeWidth=".8" />
      ))}
      {beads.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={b.c} stroke="#a14a0a" strokeWidth=".4" />)}
      {Array.from({ length: scallops + 1 }).map((_, i) => (
        <g key={i}>
          <path d={`M${i * S} 0V16`} stroke="#c9962e" strokeWidth="1.2" />
          <path d={`M${i * S - 4} 16h8l-2 8h-4z`} fill="#e8b84a" stroke="#a8741a" strokeWidth=".5" />
          <circle cx={i * S} cy="26" r="2.4" fill="#f6d36f" />
        </g>
      ))}
    </svg>
  )
}

export function Lotus({ className = '', style }: { className?: string; style?: CSSProperties }) {
  const ring = (n: number, r: number, w: number, off: number, fill: string) =>
    Array.from({ length: n }).map((_, i) => (
      <path key={`${n}-${i}`} transform={`rotate(${off + (360 / n) * i})`} d={`M0 0 C${-w} ${-r * 0.35} ${-w} ${-r * 0.75} 0 ${-r} C${w} ${-r * 0.75} ${w} ${-r * 0.35} 0 0Z`} fill={fill} fillOpacity=".45" stroke="#c9962e" strokeWidth=".8" />
    ))
  return (
    <svg viewBox="-100 -100 200 200" className={className} style={style} aria-hidden>
      {ring(12, 96, 17, 0, '#f2b3b3')}
      {ring(12, 76, 15, 15, '#f7c9a8')}
      {ring(8, 54, 14, 0, '#f2b3b3')}
      {ring(8, 34, 10, 22, '#f9dfa0')}
      <circle r="9" fill="#f3dc93" stroke="#c9962e" />
      <circle r="4" fill="#c9962e" />
    </svg>
  )
}

export function Paisley({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="-40 -60 80 120" className={className} style={style} aria-hidden>
      <path d="M0 52C-30 44-36-4-6-40C10-56 32-46 28-30C24-14 8-14 6 4C4 24 16 40 0 52Z" fill="#f2b3b3" fillOpacity=".4" stroke="#c9962e" strokeWidth="1" />
      <path d="M2 38C-18 32-22 0-4-26C6-36 18-30 16-20C14-8 4-8 3 4C2 16 8 28 2 38Z" fill="#f9dfa0" fillOpacity=".5" stroke="#c9962e" strokeWidth=".8" />
      {[-26, -14, -2].map((y, i) => <circle key={i} cx={4 + i * 3} cy={y + 8} r="2" fill="#c9962e" />)}
    </svg>
  )
}

function WM({ kind, top, side, size, dir, scrollY }: { kind: 'lotus' | 'paisley'; top: string; side: 'l' | 'r'; size: number; dir: number; scrollY: MotionValue<number> }) {
  const rotate = useTransform(scrollY, (v) => v * 0.03 * dir)
  return (
    <motion.div className="absolute opacity-[0.16]" style={{ top, [side === 'l' ? 'left' : 'right']: -size * 0.4, width: size, height: kind === 'lotus' ? size : size * 1.5, rotate, willChange: 'transform' }}>
      {kind === 'lotus' ? <Lotus className="h-full w-full" /> : <Paisley className="h-full w-full" />}
    </motion.div>
  )
}

/** Faint ornaments that sit behind the page content and turn slowly as you scroll. */
export function Watermarks({ scrollY }: { scrollY: MotionValue<number> }) {
  const items = [
    { kind: 'lotus', top: '2%', side: 'r', size: 230, dir: 1 },
    { kind: 'paisley', top: '11%', side: 'l', size: 120, dir: -1 },
    { kind: 'lotus', top: '25%', side: 'l', size: 260, dir: -1 },
    { kind: 'paisley', top: '37%', side: 'r', size: 130, dir: 1 },
    { kind: 'lotus', top: '50%', side: 'r', size: 250, dir: 1 },
    { kind: 'paisley', top: '62%', side: 'l', size: 120, dir: -1 },
    { kind: 'lotus', top: '73%', side: 'l', size: 240, dir: -1 },
    { kind: 'paisley', top: '84%', side: 'r', size: 130, dir: 1 },
  ] as const
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {items.map((it, i) => <WM key={i} {...it} scrollY={scrollY} />)}
    </div>
  )
}

/** Slow rising sky-lanterns. */
export function Lanterns({ count = 6, opacity = 0.5, className = '' }: { count?: number; opacity?: number; className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="absolute rounded-[40%_40%_46%_46%]"
          style={{
            left: `${(i * 37 + 8) % 92}%`, bottom: `${-6 - (i % 3) * 4}%`, width: 13 + (i % 3) * 3, height: 18 + (i % 3) * 4,
            background: 'radial-gradient(circle at 50% 70%, #fff3b0, #ff9d3c 60%, #d9541e)',
            boxShadow: '0 0 18px 6px rgba(255,160,60,.55)', opacity: 0,
            animation: `rv-rise ${26 + (i % 4) * 6}s linear ${i * 4.2}s infinite both`,
            ['--dx' as string]: `${(i % 2 ? 1 : -1) * (18 + (i % 3) * 10)}px`, willChange: 'transform, opacity',
            filter: `opacity(${opacity * 2})`,
          } as CSSProperties}
        />
      ))}
    </div>
  )
}

export function Diya({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <ellipse cx="20" cy="30" rx="18" ry="8" fill="rgba(255,170,60,.35)" />
      <path d="M4 24 C6 34 34 34 36 24 Z" fill="url(#dy)" stroke="#8a5a1a" strokeWidth=".8" />
      <defs><linearGradient id="dy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6d36f" /><stop offset="1" stopColor="#b57a22" /></linearGradient></defs>
      <path d="M20 8 C24 14 25 19 20 23 C15 19 16 14 20 8Z" fill="#ffb02e" style={{ transformOrigin: '20px 23px', animation: `rv-flicker 1.4s ease-in-out ${delay}s infinite` }} />
      <path d="M20 14 C22 17 22 20 20 22 C18 20 18 17 20 14Z" fill="#fff3b0" />
    </svg>
  )
}

/** Hanging brass lantern with a glowing glass. */
export function Lamp({ length = 90, className = '', delay = 0 }: { length?: number; className?: string; delay?: number }) {
  return (
    <div className={`absolute ${className}`} style={{ animation: `rv-sway 6s ease-in-out ${delay}s infinite`, transformOrigin: '50% 0' }} aria-hidden>
      <svg width="44" height={length + 78} viewBox={`0 0 44 ${length + 78}`}>
        <line x1="22" y1="0" x2="22" y2={length} stroke="#c9962e" strokeWidth="1.4" />
        <circle cx="22" cy={length + 3} r="4" fill="#e8b84a" />
        <path d={`M10 ${length + 8} Q22 ${length - 2} 34 ${length + 8}Z`} fill="#c9962e" stroke="#8a5a1a" strokeWidth=".6" />
        <path d={`M12 ${length + 8} h20 l5 40 q-15 8 -30 0Z`} fill="url(#lamp-g)" stroke="#a8741a" strokeWidth="1" />
        <path d={`M17 ${length + 14} h10 l3 28 q-8 5 -16 0Z`} fill="#fff3b0" opacity=".85" style={{ animation: 'rv-halo 3s ease-in-out infinite' }} />
        <path d={`M14 ${length + 50} h16 l-3 7 h-10Z`} fill="#c9962e" />
        <line x1="22" y1={length + 57} x2="22" y2={length + 70} stroke="#c0182f" strokeWidth="2" />
        <circle cx="22" cy={length + 73} r="3" fill="#c0182f" />
        <defs><linearGradient id="lamp-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd98a" /><stop offset="1" stopColor="#f08a2c" /></linearGradient></defs>
      </svg>
    </div>
  )
}

/** Gold line-art corner flourish. */
export function Flourish({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 80 80" className={className} style={{ transform: flip ? 'scaleX(-1)' : undefined }} fill="none" stroke="#c9962e" strokeWidth="1.2" strokeLinecap="round" aria-hidden>
      <path d="M2 2 H46 M2 2 V46" />
      <path d="M2 14 C22 14 30 22 30 42 M14 2 C14 22 22 30 42 30" opacity=".8" />
      <path d="M2 26 C14 26 18 30 18 40 M26 2 C26 14 30 18 40 18" opacity=".6" />
      <circle cx="46" cy="2" r="2" fill="#c9962e" /><circle cx="2" cy="46" r="2" fill="#c9962e" />
      <path d="M30 30 l5 -5 l5 5 l-5 5z" fill="#c9962e" opacity=".8" />
    </svg>
  )
}

/** Small flapping bird silhouette that glides across the sky. */
export function Bird({ top, delay = 0, dur = 30, scale = 1 }: { top: string; delay?: number; dur?: number; scale?: number }) {
  return (
    <div className="absolute left-0" style={{ top, animation: `rv-fly ${dur}s linear ${delay}s infinite both`, willChange: 'transform' }} aria-hidden>
      <svg width={22 * scale} height={10 * scale} viewBox="0 0 22 10" style={{ animation: `rv-flap .55s ease-in-out ${delay % 1}s infinite`, transformOrigin: '50% 80%' }}>
        <path d="M0 8 Q5 -2 11 6 Q17 -2 22 8" stroke="#5a2a55" strokeWidth="1.7" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  )
}
