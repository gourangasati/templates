import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { InviteData } from '../../schema/inviteData'
import './reel.css'
import { Mandala, Sparkles } from './art'
import Gate from './Gate'
import { Hero, SaveTheDate } from './Hero'
import { Invitation } from './Invitation'
import { Couple, Family, Story } from './People'
import { Festivities } from './Festivities'
import { Gallery } from './Gallery'
import { Venues } from './Venues'
import { Contact, Rsvp, Wishes } from './Closing'
import { WideContext } from './hooks'
import { Garland, Lanterns, Watermarks } from './ambient'

/**
 * Self-contained interactive invitation. Fills its parent (h-full w-full) and adapts to the
 * parent's width (phone column below 768px, laptop layout above) via container queries.
 * The ONLY required input is `data`. `initiallyOpen` skips the door gate (useful for previews).
 */
export default function ReelInvite({ data, initiallyOpen = false }: { data: InviteData; initiallyOpen?: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const audio = useRef<HTMLAudioElement>(null)
  const [gateOpen, setGateOpen] = useState(initiallyOpen) // tapped
  const [heroShow, setHeroShow] = useState(initiallyOpen) // gate has faded enough for hero to animate
  const [gateGone, setGateGone] = useState(initiallyOpen)
  const [muted, setMuted] = useState(false)
  const [wide, setWide] = useState(false)
  const { scrollY, scrollYProgress } = useScroll({ container: scroller })
  // corner mandalas turn as you scroll (opposite directions, smoothed)
  const spin = useSpring(useTransform(scrollY, (v) => v * 0.1), { stiffness: 60, damping: 20, mass: 0.6 })
  const spinRev = useTransform(spin, (v) => -v)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      el.style.setProperty('--rv-h', `${el.clientHeight}px`)
      setWide(el.clientWidth >= 768)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (gateOpen && data.music?.src) audio.current?.play().catch(() => {})
  }, [gateOpen, data.music?.src])

  const theme: CSSProperties = data.theme ? ({ '--rv-primary': data.theme.primary, '--rv-gold': data.theme.accent } as CSSProperties) : {}

  return (
    <WideContext.Provider value={wide}>
      <div ref={root} className="reel-invite rv-bg @container relative h-full w-full overflow-hidden" style={theme}>
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <motion.div className="absolute -bottom-[100px] -left-[120px] h-[360px] w-[360px] opacity-85 @3xl:-bottom-[170px] @3xl:-left-[190px] @3xl:h-[580px] @3xl:w-[580px]" style={{ rotate: spin, willChange: 'transform' }}>
            <Mandala className="h-full w-full" />
          </motion.div>
          <motion.div className="absolute -right-[130px] -top-[120px] h-[340px] w-[340px] opacity-85 @3xl:-right-[190px] @3xl:-top-[190px] @3xl:h-[560px] @3xl:w-[560px]" style={{ rotate: spinRev, willChange: 'transform' }}>
            <Mandala className="h-full w-full" />
          </motion.div>
          <Sparkles count={wide ? 14 : 9} />
          {gateGone && <Lanterns count={wide ? 6 : 4} opacity={0.35} />}
        </div>

        <motion.div className="absolute inset-x-0 top-0 z-40 h-[3px] origin-left" style={{ scaleX: scrollYProgress, background: 'linear-gradient(90deg,#d9a73a,#8b0a28)' }} />

        <div ref={scroller} className="rv-scroll absolute inset-0 z-10 overflow-x-hidden" style={{ overflowY: gateGone ? 'auto' : 'hidden' }}>
          <Hero data={data} scrollY={scrollY} show={heroShow} />
          <SaveTheDate data={data} />
          <div className="relative">
            <Watermarks scrollY={scrollY} />
          <div className="relative mx-auto w-full max-w-[430px] @3xl:max-w-[900px]">
            <Invitation data={data} />
            <Couple data={data} />
            <Story data={data} />
            <Family data={data} />
            <Festivities data={data} scroller={scroller} />
            <Gallery data={data} />
            <Venues data={data} />
            <Rsvp data={data} />
            <Wishes data={data} />
          </div>
          </div>
          <Contact data={data} />
        </div>

        {gateGone && (
          <motion.div className="pointer-events-none absolute inset-x-0 top-0 z-30" initial={{ y: -60 }} animate={{ y: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }}>
            <div style={{ animation: 'rv-sway 8s ease-in-out infinite', transformOrigin: '50% 0', opacity: 0.95 }}><Garland scallops={wide ? 9 : 3} className="w-full" /></div>
          </motion.div>
        )}

        <div className="pointer-events-none absolute inset-2 z-20 rounded-sm" style={{ border: '1px solid rgba(201,150,46,.55)' }} />

        <AnimatePresence>
          {!gateGone && <Gate data={data} palace={data.images?.palace} onOpen={() => setGateOpen(true)} onReveal={() => setHeroShow(true)} onDone={() => setGateGone(true)} />}
        </AnimatePresence>

        {data.music?.src && (
          <>
            <audio ref={audio} src={data.music.src} loop muted={muted} preload="none" />
            {gateGone && (
              <button onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Unmute music' : 'Mute music'} className="absolute right-3 top-4 z-40 flex h-9 w-9 items-center justify-center rounded-full bg-[#8b0a28]/90 text-[14px] text-[#f3dc93] ring-1 ring-[#d9a73a]">
                {muted ? '🔇' : '♪'}
              </button>
            )}
          </>
        )}
      </div>
    </WideContext.Provider>
  )
}
