import type { CSSProperties, ReactNode } from 'react'

/** Decorative corner mandala (pure SVG). Rotation is driven by scroll in ReelInvite. */
export function Mandala({ className = '', style }: { className?: string; style?: CSSProperties }) {
  const layers = [
    { n: 24, l: 98, w: 10, fill: '#8e9ae6', op: 0.5 },
    { n: 20, l: 82, w: 10, fill: '#63c6c0', op: 0.55 },
    { n: 16, l: 66, w: 10, fill: '#a99be0', op: 0.6 },
    { n: 12, l: 50, w: 9, fill: '#6fd0c6', op: 0.65 },
    { n: 8, l: 34, w: 8, fill: '#c9b0e8', op: 0.75 },
  ]
  return (
    <svg viewBox="-100 -100 200 200" className={className} style={style} aria-hidden>
      {Array.from({ length: 56 }).map((_, i) => (
        <circle key={i} r="1.2" cx="0" cy="-100" fill="#fff" fillOpacity=".7" transform={`rotate(${(360 / 56) * i})`} />
      ))}
      {layers.map((ly, li) => (
        <g key={li} transform={`rotate(${li * 7})`}>
          {Array.from({ length: ly.n }).map((_, i) => (
            <g key={i} transform={`rotate(${(360 / ly.n) * i})`}>
              <path d={`M0 0 C ${-ly.w} ${-ly.l * 0.35} ${-ly.w * 0.7} ${-ly.l * 0.85} 0 ${-ly.l} C ${ly.w * 0.7} ${-ly.l * 0.85} ${ly.w} ${-ly.l * 0.35} 0 0Z`} fill={ly.fill} fillOpacity={ly.op} stroke="#fff" strokeOpacity=".6" strokeWidth=".6" />
              <path d={`M0 ${-ly.l * 0.2} C ${-ly.w * 0.4} ${-ly.l * 0.4} ${-ly.w * 0.3} ${-ly.l * 0.7} 0 ${-ly.l * 0.82} C ${ly.w * 0.3} ${-ly.l * 0.7} ${ly.w * 0.4} ${-ly.l * 0.4} 0 ${-ly.l * 0.2}Z`} fill="#fff" fillOpacity=".28" />
            </g>
          ))}
        </g>
      ))}
      <circle r="13" fill="#f3e3b5" stroke="#fff" strokeWidth="1.2" />
      <circle r="8" fill="none" stroke="#c9962e" strokeWidth="1" strokeDasharray="1.5 2.5" />
      <circle r="3.5" fill="#c9962e" />
    </svg>
  )
}

export function Sparkles({ count = 16 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const left = (i * 37 + 11) % 97
        const top = (i * 53 + 7) % 93
        const size = 2 + (i % 3)
        return (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              background: '#e2b650',
              boxShadow: '0 0 6px 1px rgba(226,182,80,.8)',
              animation: `rv-twinkle ${4 + (i % 5)}s ease-in-out ${(i % 7) * 0.6}s infinite`,
              willChange: 'transform, opacity',
            }}
          />
        )
      })}
    </>
  )
}

export function Diamond({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`} aria-hidden>
      <span className="h-px w-12" style={{ background: 'linear-gradient(90deg, transparent, var(--rv-gold))' }} />
      <span className="block h-2 w-2 rotate-45" style={{ background: 'var(--rv-gold)' }} />
      <span className="h-px w-12" style={{ background: 'linear-gradient(270deg, transparent, var(--rv-gold))' }} />
    </div>
  )
}

export function SectionTitle({ script, title, light = false }: { script: string; title: string; light?: boolean }) {
  return (
    <div className="text-center">
      <p className="rv-script text-[30px] leading-none" style={{ color: light ? '#f3dc93' : 'var(--rv-gold)' }}>
        {script}
      </p>
      <h2
        className="rv-display mt-1 text-[26px] font-semibold uppercase tracking-[0.06em]"
        style={{ color: light ? '#fff' : 'var(--rv-primary)' }}
      >
        {title}
      </h2>
      <Diamond className="mt-2" />
    </div>
  )
}

/** Simple illustrated people so the template looks complete without photos. */
export type AvatarKind = 'groom' | 'bride' | 'father' | 'mother' | 'brother' | 'sister' | 'person'
export function kindFromRole(role: string): AvatarKind {
  const r = role.toLowerCase()
  if (r.includes('father') || r.includes('dad')) return 'father'
  if (r.includes('mother') || r.includes('mom')) return 'mother'
  if (r.includes('brother')) return 'brother'
  if (r.includes('sister')) return 'sister'
  return 'person'
}
export function Avatar({ kind }: { kind: AvatarKind }) {
  const female = kind === 'bride' || kind === 'mother' || kind === 'sister'
  const outfit =
    kind === 'bride' ? '#c0182f' : kind === 'groom' ? '#f1dfb8' : female ? '#d6336c' : kind === 'father' ? '#e7d3a1' : '#7da7a2'
  return (
    <svg viewBox="0 0 100 130" className="h-full w-full" aria-hidden>
      <rect width="100" height="130" fill="#f6e7c9" />
      <path d="M8 130 C8 95 28 84 50 84 C72 84 92 95 92 130Z" fill={outfit} />
      {female && <path d="M20 130 C20 80 32 52 50 52 C68 52 80 80 80 130 L68 130 C68 90 62 70 50 70 C38 70 32 90 32 130Z" fill={kind === 'bride' ? '#9c0f25' : '#a8285a'} />}
      <rect x="44" y="70" width="12" height="16" fill="#d9a77c" />
      <ellipse cx="50" cy="52" rx="17" ry="20" fill="#e8b98c" />
      {kind === 'groom' && <path d="M30 44 C30 22 70 22 70 44 C62 36 38 36 30 44Z" fill="#e6851f" />}
      {kind === 'groom' && <circle cx="50" cy="26" r="4" fill="#f3dc93" />}
      {(kind === 'father' || kind === 'brother' || kind === 'person') && <path d="M33 46 C33 28 67 28 67 46 C62 38 38 38 33 46Z" fill="#2b2220" />}
      {female && <path d="M31 50 C31 26 69 26 69 50 C64 38 36 38 31 50Z" fill="#2b2220" />}
      {female && <circle cx="50" cy="35" r="2.6" fill="#c0182f" />}
      <circle cx="43" cy="53" r="1.6" fill="#3a2a20" />
      <circle cx="57" cy="53" r="1.6" fill="#3a2a20" />
      <path d="M45 62 Q50 66 55 62" stroke="#a5503a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

/** Phulkari-style arch frame. Colour pairs rotate through the palette. */
export const FRAME_COLORS: [string, string][] = [
  ['#f6c923', '#2fb86a'],
  ['#e8822a', '#d6168a'],
  ['#f6c923', '#2fb86a'],
  ['#d6168a', '#e8822a'],
  ['#2f6fd6', '#f6c923'],
]
export function ArchFrame({
  colors,
  children,
  className = '',
  style,
}: {
  colors: [string, string]
  children: ReactNode
  className?: string
  style?: CSSProperties
}) {
  return (
    <div
      className={`relative aspect-[3/4] w-full ${className}`}
      style={{
        borderRadius: '14px 14px 6px 6px',
        background: `linear-gradient(180deg, ${colors[0]} 0 46%, ${colors[1]} 46% 100%)`,
        padding: '7%',
        boxShadow: '0 10px 22px -8px rgba(90,20,30,.45), inset 0 0 0 2px rgba(255,255,255,.55)',
        ...style,
      }}
    >
      <div className="absolute inset-[3%] rounded-[10px]" style={{ border: '2px dotted rgba(255,255,255,.9)' }} />
      <div
        className="relative h-full w-full overflow-hidden"
        style={{
          borderRadius: '999px 999px 6px 6px / 70% 70% 6px 6px',
          background: '#fff6df',
          boxShadow: '0 0 0 3px #fff, 0 0 0 5px #b4143a',
        }}
      >
        {children}
      </div>
    </div>
  )
}

export function Ribbon({ children }: { children: ReactNode }) {
  return (
    <div className="rv-ribbon rv-display mx-auto w-fit px-5 py-[3px] text-[9px] font-semibold uppercase tracking-[0.2em] text-[#f3dc93]">
      {children}
    </div>
  )
}

export function Taxi({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 100" className={className} aria-hidden>
      <rect x="6" y="4" width="48" height="92" rx="20" fill="#f4c20d" stroke="#b9770e" strokeWidth="2" />
      <rect x="12" y="14" width="36" height="14" rx="6" fill="#78b7cf" opacity=".85" />
      <rect x="10" y="32" width="40" height="36" rx="8" fill="#c0182f" />
      <circle cx="30" cy="48" r="8" fill="#f3dc93" />
      <circle cx="30" cy="45" r="3" fill="#e8b98c" />
      <rect x="12" y="74" width="36" height="14" rx="6" fill="#2fb86a" />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={i % 2 ? 51 : 9} cy={i < 2 ? 22 : 80} r="3.5" fill="#222" />
      ))}
    </svg>
  )
}

export function DesertScene({ className = '', fit = 'slice' }: { className?: string; fit?: 'slice' | 'meet' }) {
  const hut = (x: number, s: number, k: number) => (
    <g key={k} transform={`translate(${x} 0) scale(${s})`} style={{ transformOrigin: `${x}px 190px` }}>
      <path d="M0 150 L50 112 L100 150Z" fill="#c9983e" />
      <path d="M0 150 L50 112 L100 150" fill="none" stroke="#a87427" strokeWidth="3" />
      <rect x="6" y="148" width="88" height="42" fill="#fbebc9" />
      <rect x="6" y="150" width="88" height="6" fill="#c0182f" />
      <rect x="38" y="160" width="24" height="30" rx="2" fill="#7a3f1d" />
      <rect x="14" y="162" width="14" height="14" fill="#2f8f6a" />
    </g>
  )
  const camel = (x: number, y: number, s: number, k: string) => (
    <g key={k} transform={`translate(${x} ${y}) scale(${s})`} fill="#7a4a22">
      <path d="M0 22 C0 8 14 6 20 14 C26 4 34 6 36 16 L48 14 L52 8 L56 14 L52 20 L40 24 L40 44 H36 V28 H12 V44 H8 V28 C2 28 0 26 0 22Z" />
    </g>
  )
  return (
    <svg viewBox="0 0 390 200" preserveAspectRatio={`xMidYMax ${fit}`} className={className} aria-hidden>
      <path d="M0 150 C80 120 160 140 230 130 C300 118 350 135 390 128 V200 H0Z" fill="#e9c47f" />
      <path d="M0 165 C100 150 200 172 390 156 V200 H0Z" fill="#dba957" />
      {hut(14, 1, 0)}
      {hut(120, 0.7, 1)}
      {[0, 1, 2].map((i) => camel(196 + i * 34, 150, 0.55, 'c' + i))}
      {camel(300, 140, 1.25, 'big')}
      <circle cx="370" cy="40" r="22" fill="#f6c06a" opacity=".5" />
      <rect y="180" width="390" height="20" fill="#d4a24a" />
    </svg>
  )
}

