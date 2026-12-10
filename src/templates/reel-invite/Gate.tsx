import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { InviteData } from '../../schema/inviteData'
import gateUrl from './assets/peacock-gate.webp'
import { Sparkles } from './art'
import { Lamp, Lanterns } from './ambient'
import type { CSSProperties } from 'react'
import { fmtDate } from './hooks'

const Hand = ({ stroke = '#3b2410' }: { stroke?: string }) => (
  <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0 0V9a1.5 1.5 0 0 1 3 0v1m0 0a1.5 1.5 0 0 1 3 0v4c0 4-2.5 7-6 7-2.6 0-4-1.2-5.4-3.2l-3-4.3a1.5 1.5 0 0 1 2.4-1.8L9 15" />
  </svg>
)

const PETALS = ['linear-gradient(135deg,#ff9bb8,#d81b60)', 'linear-gradient(135deg,#ffc2d4,#ec407a)', 'linear-gradient(135deg,#ff6f91,#b0123f)', 'linear-gradient(135deg,#ffe0a3,#f2a33a)']
/** Rose petals tumbling down: outer layer falls, inner layer sways + flips. */
function Petals({ count, fast = false, seed = 0, blur = false }: { count: number; fast?: boolean; seed?: number; blur?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: count }).map((_, i) => {
        const k = i + seed
        const size = (blur ? 18 : 9) + ((k * 7) % 9)
        const dur = (fast ? 4.6 : 11) + ((k * 5) % 7) * (fast ? 0.5 : 1.1)
        return (
          <span key={i} className="absolute top-0" style={{ left: `${(k * 37 + 5) % 100}%`, animation: `rv-pfall ${dur}s linear ${((k * 13) % 17) * (fast ? 0.09 : 0.55)}s infinite both`, ['--dx' as string]: `${((k % 5) - 2) * 26}px`, willChange: 'transform', filter: blur ? 'blur(2.2px)' : undefined } as CSSProperties}>
            <span className="block" style={{ width: size, height: size * 1.25, borderRadius: '80% 4% 80% 4%', background: PETALS[k % PETALS.length], boxShadow: 'inset -2px -3px 5px rgba(120,0,40,.35)', animation: `rv-psway ${3 + (k % 4)}s ease-in-out ${(k % 6) * 0.3}s infinite`, ['--r0' as string]: `${(k * 41) % 60 - 30}deg`, ['--r1' as string]: `${(k * 67) % 120 + 30}deg` } as CSSProperties} />
          </span>
        )
      })}
    </div>
  )
}

// peacock gateway photo: 1918×948 source, door opening polygon in source pixels
const IW = 1918
const IH = 948
const DOOR = [[800, 948], [800, 638], [804, 578], [818, 536], [842, 500], [880, 471], [925, 451], [962, 440], [1000, 451], [1045, 471], [1083, 500], [1107, 536], [1119, 578], [1119, 638], [1119, 948]]
const DB = { x: 800, y: 440, w: 319, h: 508 }
const pct = (pts: number[][]) => `polygon(${pts.map(([x, y]) => `${(((x - DB.x) / DB.w) * 100).toFixed(2)}% ${(((y - DB.y) / DB.h) * 100).toFixed(2)}%`).join(',')})`
const HALF_L = pct([...DOOR.filter(([x]) => x <= 962), [962, 948]])
const HALF_R = pct([[962, 948], ...DOOR.filter(([x]) => x >= 962)])
const DOOR_ALL = pct(DOOR)

/**
 * Opening: the peacock gateway. Tap → the medallion swells into a big gold circle → the heavy doors swing open
 * onto warm light → the camera flies through the doorway → light floods the screen → cream vignette with a light
 * seam → wooden edges part → cream fades into the hero.
 */
export default function Gate({ data, onOpen, onReveal, onDone }: { data: InviteData; palace?: string; onOpen: () => void; onReveal: () => void; onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState({ w: 390, h: 844 })
  const [tapped, setTapped] = useState(false)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const ro = new ResizeObserver(() => setBox({ w: el.clientWidth, h: el.clientHeight }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const wide = box.w >= 768
  const sc = Math.max(box.w / IW, box.h / IH) // "cover"
  const imgW = IW * sc
  const imgH = IH * sc
  const left = (box.w - imgW) / 2
  const top = box.h - imgH // anchored to the bottom, door base stays on screen
  const X = (x: number) => left + x * sc
  const Y = (y: number) => top + y * sc
  const dx = X(DB.x), dy = Y(DB.y), dw = DB.w * sc, dh = DB.h * sc
  const cx = X(962)
  const originY = dy + dh * 0.55
  const zoom = Math.max(box.w / dw, box.h / dh) * 1.9
  const nameSize = Math.min(72 * sc, box.w * 0.15)

  const open = () => {
    if (tapped) return
    setTapped(true)
    onOpen()
    setTimeout(onReveal, 3400)
    setTimeout(onDone, 4800)
  }

  const door = (side: 'l' | 'r') => (
    <motion.div
      className="absolute"
      style={{
        left: dx, top: dy, width: dw, height: dh,
        clipPath: side === 'l' ? HALF_L : HALF_R,
        transformOrigin: side === 'l' ? '0% 50%' : '100% 50%',
        backgroundImage: `url(${gateUrl})`,
        backgroundSize: `${imgW}px ${imgH}px`,
        backgroundPosition: `${left - dx}px ${top - dy}px`,
        willChange: 'transform, filter',
      }}
      animate={tapped ? { rotateY: side === 'l' ? -104 : 104, filter: 'brightness(0.55)' } : { rotateY: 0, filter: 'brightness(1)' }}
      transition={{ delay: 0.35, duration: 1.3, ease: [0.65, 0, 0.35, 1] }}
    />
  )

  return (
    <motion.div
      ref={root}
      className="absolute inset-0 z-50 overflow-hidden"
      animate={{ opacity: tapped ? 0 : 1 }}
      transition={tapped ? { delay: 3.4, duration: 1.3, ease: 'easeInOut' } : {}}
      style={{ pointerEvents: tapped ? 'none' : 'auto', background: '#fdf0d6' }}
    >
      {/* cream vignette (shown once the light floods in) */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 62% 58% at 50% 50%, #fde8bd 0%, #fbe0ac 55%, #d9b97c 85%, #a98650 100%)' }} />
      <motion.div
        className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.95), transparent)', willChange: 'transform, opacity' }}
        initial={{ opacity: 0 }}
        animate={tapped ? { opacity: [0, 1, 1, 0], scaleX: [0.2, 1, 1.6, 2] } : {}}
        transition={{ delay: 2.3, duration: 2, times: [0, 0.25, 0.6, 1] }}
      />
      {(['l', 'r'] as const).map((side) => (
        <motion.div
          key={side}
          className="absolute inset-y-0 w-4"
          style={{ [side === 'l' ? 'left' : 'right']: 0, background: 'linear-gradient(90deg, #2d1a10, #5a3822)', willChange: 'transform' }}
          initial={{ opacity: 0 }}
          animate={tapped ? { opacity: 1, x: side === 'l' ? '-100%' : '100%' } : {}}
          transition={{ opacity: { delay: 2.2, duration: 0.2 }, x: { delay: 2.9, duration: 1.4, ease: 'easeInOut' } }}
        />
      ))}

      {/* ───────── the gateway (camera flies through the doorway on tap) ───────── */}
      <motion.div
        className="absolute inset-0"
        style={{ transformOrigin: `${cx}px ${originY}px`, willChange: 'transform' }}
        animate={tapped ? { scale: [1, 1.25, zoom] } : { scale: 1 }}
        transition={tapped ? { delay: 0.15, duration: 3.2, times: [0, 0.3, 1], ease: ['easeOut', [0.6, 0, 0.9, 0.4]] } : {}}
      >
        <motion.div className="absolute inset-0" initial={{ scale: 1.1, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 2.2, ease: 'easeOut' }}>
          <img src={gateUrl} alt="" draggable={false} className="absolute select-none" style={{ left, top, width: imgW, height: imgH, maxWidth: 'none' }} />
          {/* slow sheen drifting across the tiles and peacocks */}
          <div className="pointer-events-none absolute overflow-hidden" style={{ left, top, width: imgW, height: imgH }}>
            <div className="absolute inset-y-0 w-[28%]" style={{ background: 'linear-gradient(100deg, transparent, rgba(255,236,170,.30), transparent)', mixBlendMode: 'soft-light', animation: 'rv-sheen 7s ease-in-out 1.5s infinite' }} />
          </div>
          {/* warm lamp-glow breathing on the stone */}
          <div className="pointer-events-none absolute" style={{ left: cx - dw * 1.4, top: dy - dh * 0.1, width: dw * 2.8, height: dh * 1.2, background: 'radial-gradient(ellipse at 50% 60%, rgba(255,200,110,.28), transparent 65%)', animation: 'rv-halo 5s ease-in-out infinite' }} />

          {/* warm light behind the doors */}
          <motion.div className="absolute" style={{ left: dx, top: dy, width: dw, height: dh, clipPath: DOOR_ALL, background: 'radial-gradient(ellipse at 50% 70%, #fffbe8 0%, #ffe3a0 45%, #f6b25a 100%)' }} initial={{ opacity: 0 }} animate={{ opacity: tapped ? 1 : 0 }} transition={{ duration: 0.5, delay: 0.3 }} />
          <div className="absolute" style={{ left: dx, top: dy, width: dw, height: dh, perspective: dw * 2.2, perspectiveOrigin: '50% 50%' }}>
            <div className="absolute" style={{ left: -dx, top: -dy, width: box.w, height: box.h, perspective: dw * 2.2, perspectiveOrigin: `${cx}px ${dy + dh / 2}px` }}>
              {door('l')}
              {door('r')}
            </div>
          </div>
        </motion.div>
        <Sparkles count={wide ? 16 : 10} />
        <Lanterns count={wide ? 8 : 5} opacity={0.6} />
      </motion.div>

      {/* hanging brass lamps drop in at the top */}
      <motion.div className="pointer-events-none absolute inset-x-0 top-0 z-[5]" animate={{ opacity: tapped ? 0 : 1 }} transition={{ duration: 0.6 }}>
        {[{ l: '4%', len: 44, d: 0 }, { l: '88%', len: 44, d: 0.4 }, { l: wide ? '22%' : '19%', len: 96, d: 0.8 }, { l: wide ? '73%' : '71%', len: 96, d: 1.2 }].map((p, i) => (
          <div key={i} className="absolute top-0" style={{ left: p.l, animation: `rv-lampdrop 1.6s cubic-bezier(.3,1.3,.5,1) ${0.6 + p.d}s both` }}>
            <Lamp length={p.len} delay={p.d} className="!relative" />
          </div>
        ))}
      </motion.div>

      {/* rose petals: a gentle shower, then a heavy burst when the gate opens */}
      <Petals count={wide ? 22 : 14} />
      <Petals count={wide ? 5 : 4} seed={40} blur />
      {tapped && (
        <>
          <Petals count={wide ? 50 : 34} fast seed={7} />
          <Petals count={wide ? 8 : 6} fast seed={90} blur />
          {/* lanterns released into the sky */}
          {Array.from({ length: wide ? 9 : 6 }).map((_, i) => (
            <span key={i} className="pointer-events-none absolute rounded-[40%_40%_46%_46%]" style={{ left: `${8 + ((i * 61) % 84)}%`, bottom: -30, width: 20 + (i % 3) * 6, height: 28 + (i % 3) * 8, background: 'radial-gradient(circle at 50% 70%, #fff3b0, #ff9d3c 60%, #d9541e)', boxShadow: '0 0 26px 9px rgba(255,170,70,.6)', animation: `rv-lantern-up ${5 + (i % 4)}s ease-in ${0.3 + i * 0.22}s both`, ['--dx' as string]: `${(i % 2 ? 1 : -1) * (20 + (i % 3) * 14)}px`, willChange: 'transform, opacity' } as CSSProperties} />
          ))}
        </>
      )}

      {/* tap medallion + label on the doors */}
      <motion.div className="absolute z-10 flex flex-col items-center" style={{ left: cx - 70, width: 140, top: Y(682 - 12) - 22 }} initial={{ opacity: 0 }} animate={{ opacity: tapped ? 0 : 1 }} transition={tapped ? { duration: 0.25 } : { delay: 1.4, duration: 0.8 }}>
        <div className="relative h-11 w-11">
          {[0, 0.9].map((d) => <span key={d} className="pointer-events-none absolute inset-0 rounded-full border border-[#f3dc93]" style={{ animation: `rv-ripple 2.4s ease-out ${d}s infinite` }} />)}
          <button onClick={open} aria-label="Tap to open invitation" className="absolute inset-0 flex items-center justify-center rounded-full" style={{ background: 'radial-gradient(circle at 35% 30%, #fbebb4, #d9a73a 60%, #9a6a1a)', border: '2px solid rgba(255,244,200,.8)', animation: 'rv-pulse 2.2s infinite' }}>
            <span className="block h-5 w-5"><Hand /></span>
          </button>
        </div>
        <span className="rv-display mt-2 rounded-full bg-black/45 px-3 py-[3px] text-[8px] tracking-[0.25em] text-[#ffe9b8] backdrop-blur-sm">TAP TO OPEN</span>
      </motion.div>

      {/* title on the lower doors */}
      <motion.div className="pointer-events-none absolute text-center" style={{ left: cx - 220, width: 440, top: Y(836 - 12) }} initial={{ opacity: 0, y: 14 }} animate={{ opacity: tapped ? 0 : 1, y: tapped ? 10 : 0 }} transition={tapped ? { duration: 0.4 } : { delay: 0.9, duration: 1.4 }}>
        <p className="rv-display text-[9px] tracking-[0.4em] text-[#e6c277] @3xl:text-[11px]">THE WEDDING OF</p>
        <p className="rv-script leading-[1.05] text-[#fff4dc]" style={{ fontSize: nameSize, textShadow: '0 3px 18px rgba(0,0,0,.55)' }}>
          {data.groom.firstName}<span className="mx-1">&amp;</span>{data.bride.firstName}
        </p>
        <p className="rv-display text-[8px] tracking-[0.35em] text-[#ffe9b8]/90 @3xl:text-[10px]">{fmtDate(data.weddingDate, { day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase()}</p>
      </motion.div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[16%]" style={{ background: 'linear-gradient(transparent, rgba(20,8,10,.55))', opacity: tapped ? 0 : 1, transition: 'opacity .4s' }} />

      {/* light floods the screen */}
      <motion.div className="pointer-events-none absolute inset-0" initial={{ opacity: 0 }} animate={tapped ? { opacity: 1 } : {}} transition={{ delay: 1.9, duration: 1.0, ease: 'easeIn' }} style={{ background: 'radial-gradient(ellipse at center, #fffaf0, #fde8bd 70%)' }} />
      {/* the medallion swells into a big gold circle with a hand icon */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 -ml-[70px] -mt-[70px] flex h-[140px] w-[140px] items-center justify-center rounded-full"
        style={{ background: 'linear-gradient(135deg, #f4dc9a, #c9962e)', willChange: 'transform, opacity' }}
        initial={{ scale: 0.2, opacity: 0 }}
        animate={tapped ? { scale: [0.2, 1, 1.15], opacity: [0, 1, 0] } : {}}
        transition={{ delay: 0.05, duration: 1.5, times: [0, 0.45, 1], ease: 'easeOut' }}
      >
        <span className="block h-[60px] w-[60px]"><Hand /></span>
      </motion.div>
    </motion.div>
  )
}
