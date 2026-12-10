import { motion } from 'framer-motion'
import type { InviteData, Venue } from '../../schema/inviteData'
import { SectionTitle } from './art'

function Info({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5 ring-1 ring-[#d9a73a]/40">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] text-[#f3dc93] ring-1 ring-[#d9a73a]">{icon}</span>
      <div className="min-w-0">
        <p className="rv-display text-[7px] tracking-[0.3em] text-[#f3dc93]/70">{label}</p>
        <p className="text-[15px] leading-tight text-[#fdf3e1]">{value}</p>
      </div>
    </div>
  )
}

function VenueCard({ v }: { v: Venue }) {
  const link = v.mapLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.mapQuery || v.address)}`
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9 }}
      className="rv-maroon-bg relative mx-auto mb-6 grid w-full rounded-[10px] p-5 ring-1 ring-[#d9a73a]/70 @3xl:grid-cols-2 @3xl:gap-x-8 @3xl:p-8"
      style={{ boxShadow: '0 22px 36px -16px rgba(90,6,26,.7), inset 0 0 0 5px rgba(0,0,0,.08)' }}
    >
      <span className="absolute -top-[13px] left-[-10px] right-[-10px] h-[9px] rounded-full" style={{ background: 'linear-gradient(180deg,#f3dc93,#a3701a 60%,#6a4210)', boxShadow: '0 4px 6px rgba(0,0,0,.35)' }} />
      {['-left-1.5 -top-1.5', '-right-1.5 -top-1.5', '-left-1.5 -bottom-1.5', '-right-1.5 -bottom-1.5'].map((p) => (
        <span key={p} className={`absolute ${p} h-3 w-3 rotate-45`} style={{ background: 'linear-gradient(135deg,#ff6b8a,#a3123a)', boxShadow: '0 0 0 1.5px #f3dc93' }} />
      ))}
      <div><p className="rv-script text-[26px] leading-none text-[#f3dc93]">Join us at</p>
      <h3 className="rv-display mt-1 text-[28px] font-bold uppercase leading-[1.05] rv-gold-text">{v.name}</h3>
      <div className="mt-4 space-y-2.5">
        <Info icon="✦" label="CELEBRATIONS" value={v.celebrations} />
        <Info icon="⌖" label="ADDRESS" value={v.address} />
      </div></div>
      <div className="relative mt-4 h-[190px] overflow-hidden rounded-2xl border-[5px] border-white/90 shadow-[0_14px_28px_-8px_rgba(0,0,0,.55)] ring-1 ring-[#d9a73a]/60 @3xl:col-start-2 @3xl:row-span-2 @3xl:row-start-1 @3xl:mt-0 @3xl:h-full @3xl:min-h-[280px]">
        <iframe
          title={`Map of ${v.name}`}
          src={`https://maps.google.com/maps?q=${encodeURIComponent(v.mapQuery || v.address)}&output=embed`}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <a href={link} target="_blank" rel="noreferrer" className="rv-gold-bg rv-display relative mt-4 flex w-full @3xl:self-end items-center justify-center gap-2 overflow-hidden rounded-full py-2.5 text-[12px] font-semibold tracking-[0.2em] text-[#5a0a1a] ring-1 ring-[#f3dc93]">
        <span className="absolute inset-y-0 w-10 bg-white/40" style={{ animation: 'rv-shine 3.2s ease-in-out infinite' }} />
        ➤ GET DIRECTIONS ›
      </a>
    </motion.div>
  )
}

export function Venues({ data }: { data: InviteData }) {
  if (!data.venues.length) return null
  return (
    <section className="px-4 pb-8 pt-4">
      <SectionTitle script="Where hearts unite" title="The Venues" />
      <div className="mt-6">{data.venues.map((v, i) => <VenueCard key={i} v={v} />)}</div>
    </section>
  )
}
