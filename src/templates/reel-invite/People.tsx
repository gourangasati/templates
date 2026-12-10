import { motion } from 'framer-motion'
import type { InviteData } from '../../schema/inviteData'
import { ArchFrame, Avatar, FRAME_COLORS, Ribbon, SectionTitle, kindFromRole, type AvatarKind } from './art'

const rise = {
  initial: { opacity: 0, y: 34 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.8 },
}

function Photo({ src, kind }: { src?: string; kind: AvatarKind }) {
  return src ? <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" /> : <Avatar kind={kind} />
}

export function Couple({ data }: { data: InviteData }) {
  const cards = [
    { label: 'The Groom', p: data.groom, rel: 'Son of', kind: 'groom' as const, c: FRAME_COLORS[0] },
    { label: 'The Bride', p: data.bride, rel: 'Daughter of', kind: 'bride' as const, c: FRAME_COLORS[1] },
  ]
  return (
    <section className="px-5 pb-14 pt-8 text-center">
      <motion.div {...rise}>
        <p className="rv-script text-[30px] leading-none" style={{ color: 'var(--rv-gold)' }}>With the blessings of our elders</p>
        <h2 className="rv-display mt-1 text-[26px] font-semibold uppercase tracking-[0.06em]">The Royal Couple</h2>
      </motion.div>
      <div className="mt-6 grid grid-cols-2 gap-4 @3xl:gap-16 @3xl:px-16">
        {cards.map((c, i) => (
          <motion.div key={c.label} {...rise} transition={{ duration: 0.8, delay: i * 0.15 }}>
            <motion.div className="relative mx-auto @3xl:max-w-[280px]" animate={{ y: [0, -6, 0] }} transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }} whileHover={{ rotate: i ? 1.5 : -1.5, scale: 1.03 }}>
              <ArchFrame colors={c.c as [string, string]}><Photo src={c.p.photo} kind={c.kind} /></ArchFrame>
              {['left-[7%]', 'right-[7%]'].map((pos) => (
                <svg key={pos} viewBox="0 0 40 30" className={`pointer-events-none absolute top-[3%] w-[16%] ${pos}`} aria-hidden>
                  {[-38, -19, 0, 19, 38].map((r) => <ellipse key={r} cx="20" cy="15" rx="4.2" ry="11" fill={r % 38 === 0 ? '#e0488a' : '#f27aa8'} stroke="#fff3" strokeWidth=".5" transform={`rotate(${r} 20 26) translate(0 -9)`} />)}
                  <ellipse cx="20" cy="26" rx="9" ry="3" fill="#2f9a5a" />
                </svg>
              ))}
            </motion.div>
            <p className="rv-script mt-3 text-[26px] leading-none" style={{ color: 'var(--rv-gold)' }}>{c.label}</p>
            <p className="rv-display text-[17px] font-semibold uppercase leading-tight tracking-[0.04em] @3xl:text-[22px]" style={{ color: 'var(--rv-primary)' }}>{c.p.fullName}</p>
            <p className="mt-1 text-[12px] italic text-[#9a6b4a]">{c.rel} {c.p.parents}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export function Story({ data }: { data: InviteData }) {
  if (!data.loveStory.length) return null
  return (
    <section className="px-6 pb-14 pt-4">
      <motion.div {...rise}><SectionTitle script="Once upon a time" title="Our Love" /></motion.div>
      <div className="relative mt-8 space-y-9">
        <div className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2" style={{ background: 'linear-gradient(transparent, var(--rv-gold), transparent)' }} />
        {data.loveStory.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8 }}
            className={`relative flex items-center gap-4 ${i % 2 ? 'flex-row-reverse text-right' : ''}`}
          >
            <div className="w-[88px] shrink-0 @3xl:w-[124px]">
              <ArchFrame colors={FRAME_COLORS[(i * 2) % FRAME_COLORS.length]} style={{ aspectRatio: '3/4' }}>
                <div className="rv-display flex h-full items-center justify-center text-[15px] font-semibold italic" style={{ color: 'var(--rv-primary)' }}>{s.year}</div>
              </ArchFrame>
            </div>
            <div className="flex-1">
              <p className="rv-display text-[12px] font-semibold uppercase tracking-wider">{s.title}</p>
              <p className="mt-1 text-[14px] leading-snug text-[#7a5a48] @3xl:text-[18px]">{s.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export function Family({ data }: { data: InviteData }) {
  const sides = [
    { key: 'groom' as const, title: 'The Groom’s Family' },
    { key: 'bride' as const, title: 'The Bride’s Family' },
  ]
  return (
    <section className="px-5 pb-12">
      {sides.map((s) => {
        const members = data.family.filter((m) => m.side === s.key)
        if (!members.length) return null
        return (
          <div key={s.key} className="mb-10">
            <motion.div {...rise} className="mb-6 flex items-center justify-center gap-3">
              <span className="h-px flex-1" style={{ background: 'linear-gradient(90deg, transparent, var(--rv-gold))' }} />
              <h3 className="rv-script text-[32px]" style={{ color: 'var(--rv-gold)' }}>{s.title}</h3>
              <span className="h-px flex-1" style={{ background: 'linear-gradient(270deg, transparent, var(--rv-gold))' }} />
            </motion.div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-7 @3xl:grid-cols-3 @3xl:gap-x-8">
              {members.map((m, i) => (
                <motion.div key={i} {...rise} transition={{ duration: 0.8, delay: (i % 2) * 0.12 }} className={i % 2 ? 'mt-12 @3xl:mt-0' : ''}>
                  <div className="mx-auto w-[128px] @3xl:w-[160px]">
                    <ArchFrame colors={FRAME_COLORS[(i + (s.key === 'bride' ? 1 : 0)) % FRAME_COLORS.length]}>
                      <Photo src={m.photo} kind={kindFromRole(m.role)} />
                    </ArchFrame>
                  </div>
                  <div className="-mt-1.5"><Ribbon>{m.role}</Ribbon></div>
                  <p className="rv-display mt-1.5 text-center text-[14px] font-semibold uppercase tracking-wide rv-gold-text" style={{ filter: 'saturate(1.2) brightness(.8)' }}>{m.name}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )
      })}
    </section>
  )
}
