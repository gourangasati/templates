import { motion, useTransform, type MotionValue } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { InviteData } from '../../schema/inviteData'
import { fmtDate, useWide } from './hooks'
import palaceUrl from './assets/palace.webp'
import { Bird, Flourish, Lamp } from './ambient'
import { Sparkles } from './art'

function NameLetters({ text, show, delay = 0 }: { text: string; show: boolean; delay?: number }) {
  return (
    <span aria-label={text} className="inline-block" style={{ perspective: 600 }}>
      {[...text].map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block"
          style={{ willChange: 'transform, opacity' }}
          initial={{ opacity: 0, y: 46, rotateX: -80, scale: 1.25, filter: 'blur(7px)' }}
          animate={show ? { opacity: 1, y: 0, rotateX: 0, scale: 1, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1.1, delay: delay + i * 0.11, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <span
            className="inline-block"
            style={{
              backgroundImage: 'linear-gradient(105deg, var(--rv-primary) 0 38%, #f2c75a 48%, #fff0b8 50%, #f2c75a 52%, var(--rv-primary) 62% 100%)',
              backgroundSize: '320% 100%',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              animation: `rv-wave 3.8s ease-in-out ${delay + 1.5 + i * 0.16}s infinite, rv-shimmer 6s ease-in-out ${delay + 2 + i * 0.22}s infinite`,
              filter: 'drop-shadow(0 2px 0 rgba(255,255,255,.35))',
            }}
          >
            {ch}
          </span>
        </motion.span>
      ))}
    </span>
  )
}

export function Hero({ data, scrollY, show }: { data: InviteData; scrollY: MotionValue<number>; show: boolean }) {
  const wide = useWide()
  const ref = useRef<HTMLElement>(null)
  const [W, setW] = useState(390)
  const [H, setH] = useState(844)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      setW(el.clientWidth)
      setH(el.parentElement?.parentElement?.clientHeight || window.innerHeight)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // palace is a tall artwork: its gateway sits below the first screen and is revealed by scrolling
  const pw = wide ? Math.min(W * 0.9, H * 1.05) : W * 2.7
  const ph = pw * (808 / 1560)
  const gateH = ph * 0.24 + 56
  const palTop = H - ph * 0.76 // top of the palace in the first screen
  const S = Math.min(pw * 0.34, W * 0.78) // sun diameter
  const sunY = palTop + ph * 0.16 // sun centre, tucked behind the central dome

  const zoom = useTransform(scrollY, [0, 650], [1, 2.2])
  const textY = useTransform(scrollY, [0, 500], [0, -70])
  const textOp = useTransform(scrollY, [0, 380], [1, 0])
  const cueOp = useTransform(scrollY, [0, 120], [1, 0])
  const sunScrollY = useTransform(scrollY, [0, 500], [0, 60])
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: show ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1.2, delay, ease: 'easeOut' as const },
  })

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ height: `calc(var(--rv-h, 100dvh) + ${gateH}px)`, background: 'linear-gradient(180deg,#4f6fc8 0%,#8f86d2 16%,#d98fb8 32%,#f99a7c 48%,#ffbf6c 62%,#ffe1a2 80%)' }}>
      <div className="absolute inset-x-0 top-0 overflow-hidden" style={{ height: 'var(--rv-h, 100dvh)' }}>
        {/* the sky warms as the sun comes up */}
        <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={show ? { opacity: 1 } : {}} transition={{ duration: 4 }} style={{ background: 'linear-gradient(180deg, transparent 20%, rgba(255,120,70,.28) 60%, rgba(255,190,90,.4) 100%)' }} />

        {/* ── sunset from behind the palace ── */}
        <motion.div className="absolute inset-0" style={{ y: sunScrollY }}>
          <motion.div className="absolute rounded-full" style={{ left: W / 2 - S * 2.2, top: sunY - S * 2.2, width: S * 4.4, height: S * 4.4, background: 'radial-gradient(circle, rgba(255,214,120,.85) 0%, rgba(255,160,70,.5) 28%, rgba(255,110,90,.22) 52%, transparent 72%)', willChange: 'transform, opacity' }} initial={{ opacity: 0, scale: 0.4 }} animate={show ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 3.5, ease: 'easeOut' }} />
          <motion.div className="absolute" style={{ left: W / 2 - S * 4, top: sunY - S * 4, width: S * 8, height: S * 8 }} initial={{ opacity: 0 }} animate={show ? { opacity: 1 } : {}} transition={{ duration: 3, delay: 0.6 }}>
            <div className="h-full w-full" style={{ background: 'repeating-conic-gradient(from 0deg, rgba(255,240,190,.38) 0 4deg, transparent 4deg 13deg)', maskImage: 'radial-gradient(circle, #000 0%, transparent 56%)', WebkitMaskImage: 'radial-gradient(circle, #000 0%, transparent 56%)', animation: 'rv-spin 150s linear infinite' }} />
          </motion.div>
          <motion.div className="absolute rounded-full" style={{ left: W / 2 - S / 2, top: sunY - S / 2, width: S, height: S, background: 'radial-gradient(circle at 50% 50%, #fffdf0 0%, #ffeaa0 30%, #ffc04a 62%, #ff8a3c 100%)', boxShadow: '0 0 60px 28px rgba(255,190,80,.65), 0 0 140px 70px rgba(255,130,70,.4)', willChange: 'transform' }} initial={{ y: S * 0.9, opacity: 0 }} animate={show ? { y: 0, opacity: 1 } : {}} transition={{ duration: 3.4, ease: [0.2, 0.7, 0.2, 1] }}>
            <div className="h-full w-full rounded-full" style={{ animation: 'rv-sunpulse 6s ease-in-out 3.5s infinite' }} />
          </motion.div>
          {/* streaks of cloud crossing the sun */}
          {[{ y: 0.16, h: 12, c: 'rgba(255,110,90,.55)', d: 18 }, { y: 0.34, h: 16, c: 'rgba(214,100,150,.5)', d: 24 }, { y: 0.52, h: 10, c: 'rgba(255,150,80,.55)', d: 21 }].map((c, i) => (
            <div key={i} className="absolute rounded-full" style={{ left: W / 2 - S * 1.5, top: sunY - S / 2 + S * c.y, width: S * 3, height: c.h, background: `linear-gradient(90deg, transparent, ${c.c}, transparent)`, filter: 'blur(3px)', animation: `rv-streak ${c.d}s ease-in-out ${i}s infinite` }} />
          ))}
        </motion.div>

        {/* soft clouds */}
        {[
          { top: '3%', left: '-25%', w: 320, c: '#ffc79a', d: 28 },
          { top: '9%', left: '45%', w: 340, c: '#b79ad8', d: 34 },
          { top: '24%', left: '52%', w: 300, c: '#f08aa6', d: 30 },
          { top: '34%', left: '-30%', w: 340, c: '#f7a39b', d: 38 },
        ].map((c, i) => (
          <div key={i} className="absolute rounded-full" style={{ top: c.top, left: c.left, width: c.w * (wide ? 2.2 : 1), height: c.w * 0.4, background: `radial-gradient(ellipse, ${c.c} 0%, transparent 70%)`, filter: 'blur(16px)', opacity: 0.8, animation: `rv-drift ${c.d}s ease-in-out infinite`, willChange: 'transform' }} />
        ))}

        {/* birds, gold glints, hanging lamps, corner flourishes */}
        <Bird top="24%" delay={2} dur={32} />
        <Bird top="29%" delay={3.2} dur={36} scale={0.8} />
        <Bird top="21%" delay={6} dur={40} scale={0.65} />
        <Bird top="33%" delay={9} dur={34} scale={0.7} />
        <Sparkles count={wide ? 16 : 10} />
        {show && (
          <>
            <Lamp length={wide ? 70 : 54} className="left-[5%] top-[28px]" delay={0} />
            <Lamp length={wide ? 96 : 76} className="right-[5%] top-[28px]" delay={1.4} />
            <motion.div className="absolute left-3 top-[52px] w-10 @3xl:w-14" initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} transition={{ delay: 2, duration: 1.5 }}><Flourish /></motion.div>
            <motion.div className="absolute right-3 top-[52px] w-10 @3xl:w-14" initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} transition={{ delay: 2, duration: 1.5 }}><Flourish flip /></motion.div>
          </>
        )}

        <motion.div style={{ y: textY, opacity: textOp }} className="absolute inset-x-0 top-[9%] z-10 text-center">
          <motion.p {...rise(0.1)} className="rv-script text-[26px] text-[#a8681a] @3xl:text-[38px]" style={{ textShadow: '0 0 18px rgba(255,235,170,.9)' }}>
            <span className="mr-1 text-[22px]">ॐ</span>
            <br />
            {data.blessing}
          </motion.p>
          <h1 className="rv-display mt-1 text-[56px] font-bold uppercase leading-none tracking-wide @3xl:text-[84px]"><NameLetters text={data.groom.firstName} show={show} delay={0.7} /></h1>
          <motion.div className="flex items-center justify-center gap-3" initial={{ opacity: 0 }} animate={show ? { opacity: 1 } : {}} transition={{ delay: 1.7, duration: 0.8 }}>
            <motion.span className="h-px w-14 origin-right bg-gradient-to-l from-[#c28a28] to-transparent" initial={{ scaleX: 0 }} animate={show ? { scaleX: 1 } : {}} transition={{ delay: 1.9, duration: 1 }} />
            <motion.span className="rv-script text-[48px] leading-none text-[#c28a28] @3xl:text-[72px]" style={{ textShadow: '0 0 20px rgba(255,220,120,.9)' }} initial={{ scale: 0.3, rotate: -40 }} animate={show ? { scale: [0.3, 1.25, 1], rotate: 0 } : {}} transition={{ delay: 1.7, duration: 1.1 }}>
              <span style={{ display: 'inline-block', animation: 'rv-sunpulse 4s ease-in-out 3s infinite' }}>&amp;</span>
            </motion.span>
            <motion.span className="h-px w-14 origin-left bg-gradient-to-r from-[#c28a28] to-transparent" initial={{ scaleX: 0 }} animate={show ? { scaleX: 1 } : {}} transition={{ delay: 1.9, duration: 1 }} />
          </motion.div>
          <h1 className="rv-display text-[56px] font-bold uppercase leading-none tracking-wide @3xl:text-[84px]"><NameLetters text={data.bride.firstName} show={show} delay={2.2} /></h1>
          <motion.p {...rise(3.3)} className="rv-display mt-4 text-[11px] tracking-[0.35em] text-[#7a3a2a] @3xl:text-[15px]">
            {fmtDate(data.weddingDate, { day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase()}
          </motion.p>
          <svg viewBox="0 0 160 14" className="mx-auto mt-2 w-40" fill="none" stroke="#c28a28" strokeWidth="1.2" strokeLinecap="round" aria-hidden>
            <motion.path d="M2 7 H62 M98 7 H158" initial={{ pathLength: 0 }} animate={show ? { pathLength: 1 } : {}} transition={{ delay: 3.6, duration: 1.4 }} />
            <motion.path d="M80 1 L86 7 L80 13 L74 7Z" fill="#c28a28" initial={{ scale: 0 }} animate={show ? { scale: 1 } : {}} transition={{ delay: 4.2, duration: 0.6 }} style={{ transformOrigin: '80px 7px' }} />
          </svg>
        </motion.div>
      </div>

      {/* palace: fades up, glows with the sun behind it, zooms towards the gateway on scroll */}
      <motion.div className="absolute left-1/2" style={{ bottom: 52, width: pw, marginLeft: -pw / 2, scale: zoom, transformOrigin: '50% 100%', willChange: 'transform' }}>
        <motion.div className="relative" initial={{ opacity: 0, y: 70 }} animate={show ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1.8, delay: 0.3, ease: 'easeOut' }}>
          {/* contact shadow + plinth so it stands on the ground */}
          <div className="absolute left-1/2 -translate-x-1/2" style={{ bottom: -10, width: '104%', height: 26, background: 'radial-gradient(ellipse at 50% 50%, rgba(70,30,10,.65), transparent 70%)', filter: 'blur(5px)' }} />
          <div className="absolute left-1/2 -translate-x-1/2" style={{ bottom: -4, width: '101%', height: 12, background: 'linear-gradient(180deg,#f0d3a2,#c99560 55%,#8d5a30)', boxShadow: '0 2px 0 #6d4220', borderRadius: 2 }} />
          <img src={data.images?.palace || palaceUrl} alt="" draggable={false} className="block w-full select-none" style={{ filter: 'drop-shadow(0 0 26px rgba(255,170,60,.85)) drop-shadow(0 12px 22px rgba(120,50,20,.35))' }} />
        </motion.div>
      </motion.div>

      {/* courtyard the palace stands on: solid paving in front of its base, melting into the page below */}
      <div className="absolute inset-x-0 bottom-0 h-[78px]" style={{ background: 'linear-gradient(180deg, #f3cf9a 0%, #d89c62 14%, #e8bd8a 42%, #f6dfb8 74%, #fdf0d9 100%)', boxShadow: '0 -6px 14px -4px rgba(90,40,10,.4)' }}>
        <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(90deg, rgba(120,70,30,.16) 0 1px, transparent 1px 64px), repeating-linear-gradient(0deg, rgba(120,70,30,.14) 0 1px, transparent 1px 18px)', maskImage: 'linear-gradient(#000 20%, transparent 95%)', WebkitMaskImage: 'linear-gradient(#000 20%, transparent 95%)' }} />
        <div className="absolute inset-x-0 top-0 h-[2px] bg-[#fff1cf]/70" />
      </div>
      <motion.div className="absolute z-10 w-full" style={{ top: 'calc(var(--rv-h, 100dvh) - 52px)', opacity: cueOp }}>
        <motion.div className="flex w-full flex-col items-center text-[#fff2cf]" initial={{ opacity: 0 }} animate={show ? { opacity: 1 } : {}} transition={{ delay: 4, duration: 1 }}>
          <span className="rv-display text-[9px] tracking-[0.35em]">SCROLL NOW</span>
          <span className="mt-1 block h-3 w-3 rotate-45 border-b-2 border-r-2 border-[#fff2cf]" style={{ animation: 'rv-bob 1.6s ease-in-out infinite' }} />
        </motion.div>
      </motion.div>
    </section>
  )
}

export function SaveTheDate({ data }: { data: InviteData }) {
  return (
    <section className="relative pt-2">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.94 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9 }}
        className="relative mx-auto w-[230px] rounded-t-[22px] p-[10px] text-center @3xl:w-[300px]"
        style={{ background: 'linear-gradient(180deg,#ee7d2c 0 24%,#f3c623 24%)', boxShadow: '0 14px 28px -10px rgba(90,20,30,.55)' }}
      >
        <div className="rv-maroon-bg relative overflow-hidden rounded-t-[14px] px-3 pb-5 pt-6 ring-2 ring-[#f3dc93]/70">
          <span className="pointer-events-none absolute inset-y-0 w-10 bg-white/25" style={{ animation: 'rv-shine 4s ease-in-out 1s infinite' }} />
          <p className="rv-display text-[15px] tracking-[0.22em] text-[#fdf3e1]">SAVE THE DATE</p>
          <p className="rv-script mt-1 text-[26px] leading-none text-[#f3dc93] @3xl:text-[34px]">
            {fmtDate(data.weddingDate, { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
      </motion.div>
      <span className="mx-auto mt-4 block h-2.5 w-2.5 rotate-45 border-b border-r border-[#c9962e]" style={{ animation: 'rv-bob 1.8s ease-in-out infinite' }} />
    </section>
  )
}
