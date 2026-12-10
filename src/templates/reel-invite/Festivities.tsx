import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, type RefObject } from 'react'
import type { InviteData, InviteEvent } from '../../schema/inviteData'
import { SectionTitle, Taxi } from './art'
import { fmtDate } from './hooks'

function Scroll({ ev, n, side }: { ev: InviteEvent; n: number; side: 'l' | 'r' }) {
  const rod = (
    <div className="relative mx-auto h-[16px] w-full rounded-full" style={{ background: 'linear-gradient(180deg,#f8e6a2,#b07a1c)', boxShadow: '0 3px 6px rgba(0,0,0,.35)' }}>
      {[-1, 1].map((s) => (
        <span key={s} className="absolute top-1/2 h-[26px] w-[12px] -translate-y-1/2 rounded-full" style={{ [s < 0 ? 'left' : 'right']: -6, background: 'linear-gradient(90deg,#b07a1c,#f8e6a2,#b07a1c)' }} />
      ))}
    </div>
  )
  return (
    <motion.div
      initial={{ opacity: 0, x: side === 'l' ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9 }}
      className="relative w-[232px] @3xl:w-[330px]"
    >
      {rod}
      <motion.div
        initial={{ scaleY: 0.2 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.1, delay: 0.2, ease: 'easeOut' }}
        style={{ transformOrigin: 'top', willChange: 'transform' }}
        className="rv-maroon-bg relative mx-[11px] -mt-[3px] px-4 pb-7 pt-7 text-center @3xl:px-6 @3xl:pb-10 @3xl:pt-10 ring-2 ring-inset ring-[#d9a73a]"
      >
        <p className="rv-display text-[10px] tracking-[0.35em] text-[#f3dc93]/80 @3xl:text-[12px]">EVENT {n}</p>
        <h3 className="rv-display mt-1.5 text-[26px] font-semibold uppercase tracking-[0.04em] rv-gold-text @3xl:text-[38px]">{ev.title}</h3>
        <span className="mx-auto mt-2 block h-2 w-2 rotate-45 bg-[#d9a73a]" />
        <p className="mt-3 text-[17px] italic text-[#fdf3e1] @3xl:text-[21px]">{fmtDate(ev.date)}</p>
        <p className="text-[17px] italic text-[#fdf3e1] @3xl:text-[21px]">{ev.time}</p>
        <p className="mt-1.5 text-[16px] text-[#f3dc93] @3xl:text-[20px]">⌖ {ev.venueName}</p>
        {ev.dressCode && (
          <>
            <p className="rv-display mt-3 text-[9px] tracking-[0.3em] text-[#f3dc93]/70 @3xl:text-[11px]">DRESS CODE</p>
            <span className="mt-1.5 inline-block rounded-full border border-[#d9a73a] px-3.5 py-[3px] text-[15px] italic text-[#fdf3e1] @3xl:text-[18px]">{ev.dressCode}</span>
          </>
        )}
      </motion.div>
      <div className="mx-auto -mt-[3px]">{rod}</div>
      {[-1, 1].map((s) => (
        <span key={s} className="absolute top-[30px] h-[70px] w-[11px] origin-top rounded-b-full" style={{ [s < 0 ? 'left' : 'right']: 0, background: 'linear-gradient(180deg,#c0182f,#7a0a20)', animation: 'rv-sway 4s ease-in-out infinite' }} />
      ))}
    </motion.div>
  )
}

export function Festivities({ data, scroller }: { data: InviteData; scroller: RefObject<HTMLDivElement | null> }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, container: scroller, offset: ['start 0.7', 'end 0.5'] })
  const top = useTransform(scrollYProgress, [0, 1], ['1%', '97%'])
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])
  if (!data.events.length) return null
  return (
    <section className="px-3 pb-10 pt-6">
      <SectionTitle script={`${data.events.length} days of celebration`} title="The Royal Festivities" />
      <div ref={ref} className="relative mt-8">
        <div className="absolute inset-y-0 left-1/2 w-px bg-[#d9a73a]/30" />
        <motion.div className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 origin-top bg-[#c9962e]" style={{ scaleY: lineScale }} />
        <motion.div className="absolute left-1/2 w-[46px] -translate-x-1/2 drop-shadow-lg @3xl:w-[60px]" style={{ top }}>
          <Taxi className="w-full" />
        </motion.div>
        {data.events.map((ev, i) => {
          const left = i % 2 === 0
          return (
            <div key={i} className={`relative mb-10 flex min-h-[430px] flex-col @3xl:min-h-[520px] ${left ? 'items-start pl-1' : 'items-end pr-1'}`}>
              <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={`rv-script mb-2 w-[232px] text-[34px] leading-none text-[#b27a1f] @3xl:w-[330px] @3xl:text-[46px] ${left ? 'text-left' : 'text-right'}`}>
                {fmtDate(ev.date, { day: 'numeric', month: 'short', year: 'numeric' })}
              </motion.p>
              <Scroll ev={ev} n={i + 1} side={left ? 'l' : 'r'} />
            </div>
          )
        })}
      </div>
    </section>
  )
}
