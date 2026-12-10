import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { InviteData } from '../../schema/inviteData'
import { Diamond, Mandala } from './art'
import { fmtDate, useCountdown } from './hooks'

const TILE_COLORS = [
  ['#ee7d2c', '#f3c623'],
  ['#2f6fd6', '#f3c623'],
  ['#ee7d2c', '#d6168a'],
  ['#2f6fd6', '#d6168a'],
]

function CountTile({ value, label, i }: { value: number; label: string; i: number }) {
  const [top, bot] = TILE_COLORS[i]
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.12, duration: 0.7 }}
      className="w-[72px] rounded-t-full p-[5px] @3xl:w-[100px]"
      style={{ background: `linear-gradient(180deg, ${top} 0 55%, ${bot} 55%)`, boxShadow: '0 8px 16px -6px rgba(90,20,30,.5)' }}
    >
      <div className="rv-maroon-bg rounded-t-full pt-3 text-center ring-1 ring-[#f3dc93]/70">
        <div className="rv-display relative mx-auto h-[1.1em] overflow-hidden text-[26px] font-bold leading-[1.1] text-[#f3dc93] @3xl:text-[38px]" style={{ fontVariantNumeric: 'tabular-nums' }}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={value} className="block" initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.35 }}>
              {String(value).padStart(2, '0')}
            </motion.span>
          </AnimatePresence>
        </div>
        <div className="rv-display mt-2 rounded-b-[2px] pb-1 text-[7px] uppercase tracking-[0.18em] text-[#f3dc93]/90">{label}</div>
      </div>
    </motion.div>
  )
}

function ScratchCard({ data }: { data: InviteData }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [revealed, setRevealed] = useState(false)
  const drawing = useRef(false)
  const moves = useRef(0)
  const W = 250, H = 150

  useEffect(() => {
    const c = canvas.current
    if (!c) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    c.width = W * dpr
    c.height = H * dpr
    const g = c.getContext('2d')!
    g.scale(dpr, dpr)
    const grad = g.createLinearGradient(0, 0, W, H)
    grad.addColorStop(0, '#9b1230')
    grad.addColorStop(1, '#d99a3a')
    g.fillStyle = grad
    g.fillRect(0, 0, W, H)
    g.fillStyle = 'rgba(255,255,255,.12)'
    for (let y = 6; y < H; y += 12) for (let x = 6; x < W; x += 12) g.fillRect(x, y, 2, 2)
  }, [])

  const scratch = useCallback((e: React.PointerEvent) => {
    const c = canvas.current
    if (!c || !drawing.current || revealed) return
    const r = c.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * W
    const y = ((e.clientY - r.top) / r.height) * H
    const g = c.getContext('2d')!
    g.globalCompositeOperation = 'destination-out'
    g.beginPath()
    g.arc(x, y, 17, 0, Math.PI * 2)
    g.fill()
    if (++moves.current % 12 === 0) {
      const d = g.getImageData(0, 0, c.width, c.height).data
      let clear = 0, n = 0
      for (let i = 3; i < d.length; i += 4 * 40) { n++; if (d[i] === 0) clear++ }
      if (clear / n > 0.42) setRevealed(true)
    }
  }, [revealed])

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      className="mx-auto w-[310px] rounded-[18px] bg-[#fff8ea] p-5 text-center"
      style={{ border: '1.5px solid #d9a73a', boxShadow: '0 16px 30px -14px rgba(120,60,20,.5)' }}
    >
      <h3 className="rv-display text-[19px] tracking-[0.08em]" style={{ color: 'var(--rv-primary-dark)' }}>SAVE THE DATE</h3>
      <p className="mb-3 text-[12px] text-[#8a6a50]">Scratch the card below to reveal it</p>
      <div className="relative mx-auto overflow-hidden rounded-xl" style={{ width: W, height: H }}>
        <div className="absolute inset-0 flex flex-col items-center justify-center rv-maroon-bg text-[#f3dc93]">
          <span className="rv-display text-[10px] tracking-[0.3em]">{fmtDate(data.weddingDate, { weekday: 'long' }).toUpperCase()}</span>
          <span className="rv-script text-[40px] leading-[1.05]">{fmtDate(data.weddingDate, { day: 'numeric', month: 'long' })}</span>
          <span className="rv-display text-[15px] tracking-[0.3em]">{fmtDate(data.weddingDate, { year: 'numeric' })}</span>
        </div>
        <canvas
          ref={canvas}
          className="absolute inset-0 touch-none transition-opacity duration-700"
          style={{ width: W, height: H, opacity: revealed ? 0 : 1, pointerEvents: revealed ? 'none' : 'auto', cursor: 'crosshair' }}
          onPointerDown={(e) => { drawing.current = true; e.currentTarget.setPointerCapture(e.pointerId); scratch(e) }}
          onPointerMove={scratch}
          onPointerUp={() => (drawing.current = false)}
          onPointerCancel={() => (drawing.current = false)}
        />
        {!revealed && (
          <>
            <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-black/45 px-3 py-1 text-[11px] text-white">
              👆 Scratch to reveal our date
            </span>
            <button onClick={() => setRevealed(true)} className="absolute bottom-1.5 right-1.5 rounded bg-white/90 px-2 py-0.5 text-[10px] text-[#6a0820]">
              Reveal
            </button>
          </>
        )}
      </div>
    </motion.div>
  )
}

function Words({ text, className = '' }: { text: string; className?: string }) {
  return (
    <p className={className}>
      {text.split(' ').map((w, i) => (
        <motion.span key={i} className="inline-block" initial={{ opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: 0.5 + i * 0.07, duration: 0.5 }}>
          {w}&nbsp;
        </motion.span>
      ))}
    </p>
  )
}

export function Invitation({ data }: { data: InviteData }) {
  const t = useCountdown(data.weddingDate)
  return (
    <section className="relative px-6 pb-16 pt-8 text-center">
      <div className="pointer-events-none absolute left-1/2 top-4 h-[260px] w-[360px] -translate-x-1/2 rounded-full" style={{ background: 'radial-gradient(ellipse, rgba(255,255,255,.75), transparent 70%)', animation: 'rv-breathe 5s ease-in-out infinite' }} />
      <motion.div className="relative mx-auto mb-1 h-10 w-10" initial={{ scale: 0, rotate: -120, opacity: 0 }} whileInView={{ scale: [0, 1, 1, 0], rotate: [-120, 0, 160, 300], opacity: [0, 1, 1, 0] }} viewport={{ once: true }} transition={{ duration: 2.2, times: [0, 0.3, 0.75, 1] }}>
        <Mandala className="h-full w-full" />
      </motion.div>
      <motion.div className="relative" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 1.6 }}>
        <p className="rv-script text-[34px] leading-none @3xl:text-[52px]" style={{ color: 'var(--rv-gold)' }}>Together with their families</p>
        <Words className="mx-auto mt-3 max-w-[300px] text-[17px] italic leading-snug @3xl:max-w-[540px] @3xl:text-[23px]" text={`request the honour of your presence ${data.invitationText.replace(/^request the honou?r of your presence\s*/i, '')}`} />
        <Diamond className="my-5" />
        <p className="rv-script text-[28px]" style={{ color: 'var(--rv-gold)' }}>Counting the moments</p>
      </motion.div>
      <div className="mt-4 flex justify-center gap-2.5 @3xl:gap-5">
        <CountTile i={0} value={t.days} label="Days" />
        <CountTile i={1} value={t.hours} label="Hours" />
        <CountTile i={2} value={t.minutes} label="Minutes" />
        <CountTile i={3} value={t.seconds} label="Seconds" />
      </div>
      <div className="mt-10"><ScratchCard data={data} /></div>
    </section>
  )
}
