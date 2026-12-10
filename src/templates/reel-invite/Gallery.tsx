import { motion } from 'framer-motion'
import { useState } from 'react'
import type { InviteData } from '../../schema/inviteData'
import { SectionTitle } from './art'
import { useWide } from './hooks'

const SCENES = [
  'linear-gradient(180deg,#f6b38a,#c9602f 60%,#7a2a1a)',
  'linear-gradient(180deg,#3a2a40,#a85a3a 55%,#e8a45a)',
  'linear-gradient(180deg,#f7e0b0,#e6a24a 50%,#8a3a2a)',
  'linear-gradient(180deg,#f9c97a,#e9743a 55%,#6a2a2a)',
  'linear-gradient(180deg,#ffb07a,#e8627a 50%,#4a3a6a)',
  'linear-gradient(180deg,#f3c1c6,#d9788a 55%,#7a2a4a)',
  'linear-gradient(180deg,#1f2a4a,#6a3a6a 50%,#f0a45a)',
]
const GEMS = ['#2fb86a', '#c0182f']

function Frame({ src, i, active }: { src?: string; i: number; active: boolean }) {
  return (
    <div
      className="relative h-full w-full rounded-t-[70px] rounded-b-[10px] p-[10px]"
      style={{ background: 'linear-gradient(135deg,#f8e6a2,#c9962e 50%,#f3dc93)', boxShadow: active ? '0 22px 34px -12px rgba(90,40,10,.6)' : '0 10px 18px -10px rgba(90,40,10,.5)' }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-t-[52px] rounded-b-[6px]" style={{ border: '3px solid #8b0a28', background: SCENES[i % SCENES.length] }}>
        {src ? <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" /> : (
          <div className="flex h-full items-end justify-center pb-6">
            <div className="h-16 w-24 rounded-t-full opacity-40" style={{ background: 'linear-gradient(#fff6, transparent)' }} />
          </div>
        )}
      </div>
      <span className="absolute -top-[22px] left-1/2 h-[22px] w-[34px] -translate-x-1/2 rounded-t-full" style={{ background: 'linear-gradient(90deg,#b8801f,#f8e6a2,#b8801f)' }} />
      <span className="absolute -top-[28px] left-1/2 h-[9px] w-[9px] -translate-x-1/2 rounded-full" style={{ background: '#c0182f', boxShadow: '0 0 0 2px #f3dc93' }} />
      <div className="pointer-events-none absolute inset-[10px] rounded-t-[60px] rounded-b-[6px]" style={{ background: 'linear-gradient(115deg, rgba(255,255,255,.22), transparent 35%, transparent 70%, rgba(255,230,160,.18))', mixBlendMode: 'screen' }} />
      {[10, 30, 50, 70, 90].map((y, k) => (
        <span key={k} className="absolute h-[7px] w-[7px] rounded-full" style={{ left: -3, top: `${y}%`, background: GEMS[k % 2] }} />
      ))}
      {[10, 30, 50, 70, 90].map((y, k) => (
        <span key={k} className="absolute h-[7px] w-[7px] rounded-full" style={{ right: -3, top: `${y}%`, background: GEMS[(k + 1) % 2] }} />
      ))}
    </div>
  )
}

export function Gallery({ data }: { data: InviteData }) {
  const items = data.gallery
  const wide = useWide()
  const [idx, setIdx] = useState(0)
  if (!items.length) return null
  const go = (d: number) => setIdx((v) => (v + d + items.length) % items.length)
  const pad = (n: number) => String(n).padStart(2, '0')
  return (
    <section className="overflow-hidden pb-12 pt-4">
      <SectionTitle script="Moments to treasure" title="Royal Gallery" />
      <motion.div
        className="relative mx-auto mt-6 h-[360px] w-full touch-pan-y select-none"
        onPanEnd={(_, info) => { if (info.offset.x < -40) go(1); else if (info.offset.x > 40) go(-1) }}
      >
        {items.map((it, i) => {
          let off = i - idx
          if (off > items.length / 2) off -= items.length
          if (off < -items.length / 2) off += items.length
          const abs = Math.abs(off)
          if (abs > (wide ? 3 : 2)) return null
          return (
            <motion.div
              key={i}
              onClick={() => setIdx(i)}
              className="absolute left-1/2 top-[26px] w-[190px]"
              style={{ marginLeft: -95, zIndex: 10 - abs, willChange: 'transform', transformPerspective: 900 }}
              animate={{ x: off * (wide ? 200 : 150), scale: off === 0 ? 1 : 0.78, opacity: abs > 1 ? 0.55 : 1, y: off === 0 ? 0 : 22, rotateY: off * -28, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 26 }}
            >
              <div className="h-[290px]"><Frame src={it.src} i={i} active={off === 0} /></div>
              <div className="mt-1 flex justify-between px-4">{[0, 1, 2].map((k) => <span key={k} className="block h-2.5 w-2 rotate-45" style={{ background: '#a3123a' }} />)}</div>
            </motion.div>
          )
        })}
      </motion.div>
      <motion.div key={idx} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rv-ribbon relative z-20 mx-auto -mt-1 w-[210px] py-1.5 text-center">
        <p className="rv-script text-[22px] leading-none text-[#f3dc93]">{items[idx].caption}</p>
        <p className="rv-display text-[7px] tracking-[0.3em] text-[#f3dc93]/70">{pad(idx + 1)} / {pad(items.length)}</p>
      </motion.div>
      <div className="mt-5 flex items-center justify-center gap-3">
        {[-1, 1].map((d) => (
          <button key={d} onClick={() => go(d)} aria-label={d < 0 ? 'Previous' : 'Next'} className="flex h-8 w-8 items-center justify-center rounded-full text-[#f3dc93] ring-2 ring-[#d9a73a]" style={{ background: '#8b0a28', order: d < 0 ? 0 : 2 }}>
            {d < 0 ? '‹' : '›'}
          </button>
        ))}
        <div className="flex max-w-[210px] gap-1 overflow-hidden" style={{ order: 1 }}>
          {items.map((it, i) => (
            <button key={i} onClick={() => setIdx(i)} aria-label={it.caption} className="h-[30px] w-[22px] shrink-0 overflow-hidden rounded-t-full transition-transform" style={{ background: SCENES[i % SCENES.length], outline: i === idx ? '2px solid #c9962e' : 'none', transform: i === idx ? 'scale(1.2)' : 'none', opacity: i === idx ? 1 : 0.6 }}>
              {it.src && <img src={it.src} alt="" className="h-full w-full object-cover" />}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
