import { AnimatePresence, motion } from 'framer-motion'
import { useState, type FormEvent } from 'react'
import type { InviteData, Wish } from '../../schema/inviteData'
import { DesertScene, Diamond, SectionTitle } from './art'
import { emit, useWide } from './hooks'

export function Rsvp({ data }: { data: InviteData }) {
  const [name, setName] = useState('')
  const [attend, setAttend] = useState<'yes' | 'no' | null>(null)
  const [msg, setMsg] = useState('')
  const [sent, setSent] = useState(false)
  if (!data.rsvp.enabled) return null

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !attend) return
    emit('rsvp', { name, attending: attend === 'yes', message: msg })
    setSent(true)
  }
  const input = 'w-full rounded-xl bg-white/10 px-3 py-2.5 text-[15px] text-[#fdf3e1] placeholder:text-[#fdf3e1]/45 outline-none ring-1 ring-[#d9a73a]/50 focus:ring-[#f3dc93]'
  const label = 'rv-display mb-1 block text-[8px] tracking-[0.3em] text-[#f3dc93]/80'
  return (
    <section className="px-5 pb-10 pt-4">
      <SectionTitle script="Kindly respond" title="RSVP" />
      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9 }}
        className="rv-maroon-bg relative mx-auto mt-6 rounded-[14px] p-5 ring-1 ring-[#d9a73a]/70 @3xl:max-w-[560px]"
        style={{ boxShadow: '0 22px 36px -16px rgba(90,6,26,.7)' }}
      >
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div key="ok" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
              <p className="text-[44px]">{attend === 'yes' ? '🪔' : '🌸'}</p>
              <p className="rv-script text-[34px] text-[#f3dc93]">Thank you, {name.split(' ')[0]}!</p>
              <p className="mt-1 text-[16px] text-[#fdf3e1]">{attend === 'yes' ? 'We can’t wait to celebrate with you.' : 'You will be missed — and in our hearts.'}</p>
            </motion.div>
          ) : (
            <motion.div key="form" exit={{ opacity: 0 }}>
              <p className="rv-script text-center text-[34px] leading-none text-[#f3dc93]">{data.rsvp.heading}</p>
              <p className="rv-display mt-1 text-center text-[9px] tracking-[0.3em] text-[#f3dc93]/80">{data.groom.firstName.toUpperCase()} &amp; {data.bride.firstName.toUpperCase()}</p>
              <Diamond className="my-3" />
              <label className={label}>YOUR NAME</label>
              <input className={input} placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} required />
              <label className={`${label} mt-4`}>WILL YOU ATTEND?</label>
              <div className="grid grid-cols-2 gap-2.5">
                {([['yes', 'JOYFULLY ACCEPT', 'We will be there'], ['no', 'REGRETFULLY DECLINE', 'With you in spirit']] as const).map(([k, t, s]) => (
                  <button type="button" key={k} onClick={() => setAttend(k)} className="rounded-xl px-2 py-3 text-center transition-all" style={attend === k ? { background: 'linear-gradient(135deg,#f8e6a2,#c9962e)', color: '#5a0a1a', boxShadow: '0 4px 14px rgba(243,220,147,.35)' } : { background: 'rgba(255,255,255,.06)', color: '#fdf3e1', boxShadow: 'inset 0 0 0 1px rgba(217,167,58,.5)' }}>
                    <span className="block text-[15px]">{k === 'yes' ? '♡' : '♥'}</span>
                    <span className="rv-display block text-[9px] font-semibold tracking-wider">{t}</span>
                    <span className="block text-[11px] italic opacity-80">{s}</span>
                  </button>
                ))}
              </div>
              <label className={`${label} mt-4`}>BLESSINGS FOR THE COUPLE</label>
              <textarea className={`${input} h-20 resize-none`} placeholder="Write your wishes…" value={msg} onChange={(e) => setMsg(e.target.value)} />
              <button type="submit" disabled={!name.trim() || !attend} className="rv-gold-bg rv-display mt-5 w-full rounded-full py-3 text-[12px] font-semibold tracking-[0.25em] text-[#5a0a1a] transition-opacity disabled:opacity-50">
                ➤ SEND RSVP
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.form>
    </section>
  )
}

export function Wishes({ data }: { data: InviteData }) {
  const [list, setList] = useState<Wish[]>(data.wishes)
  const [author, setAuthor] = useState('')
  const [message, setMessage] = useState('')
  const base = data.wishes
  const all = [...list.filter((w) => !base.includes(w)), ...base]
  const add = (e: FormEvent) => {
    e.preventDefault()
    if (!author.trim() || !message.trim()) return
    const w = { author: author.trim(), message: message.trim() }
    emit('wish', w)
    setList((l) => [w, ...l])
    setAuthor(''); setMessage('')
  }
  const field = 'w-full rounded-lg border border-[#e6d3b5] bg-white px-3 py-2 text-[14px] text-[#4a2a20] outline-none focus:border-[#c9962e]'
  return (
    <section className="px-5 pb-10">
      <div className="rounded-[18px] bg-[#fff8ea] p-5 @3xl:mx-auto @3xl:max-w-[640px]" style={{ border: '1.5px solid #d9a73a', boxShadow: '0 16px 30px -14px rgba(120,60,20,.5)' }}>
        <h3 className="rv-display text-center text-[20px] uppercase tracking-[0.08em]" style={{ color: 'var(--rv-primary-dark)' }}>Wishes Wall</h3>
        <div className="mt-4 space-y-2.5">
          <AnimatePresence initial={false}>
            {all.map((w, i) => (
              <motion.div key={w.author + w.message + i} layout initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="rounded-lg bg-white p-3 text-left shadow-sm">
                <p className="text-[14px] leading-snug text-[#4a2a20]">“{w.message}”</p>
                <p className="mt-1 text-[11px] text-[#8a6a50]">— {w.author}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <form onSubmit={add} className="mt-4 space-y-2">
          <input className={field} placeholder="Your name" value={author} onChange={(e) => setAuthor(e.target.value)} />
          <textarea className={`${field} h-16 resize-none`} placeholder="Leave a wish for the couple" value={message} onChange={(e) => setMessage(e.target.value)} />
          <button className="w-full rounded-full py-2.5 text-[14px] font-semibold text-white" style={{ background: 'var(--rv-primary)' }}>Leave a Wish</button>
        </form>
      </div>
    </section>
  )
}

export function Contact({ data }: { data: InviteData }) {
  const wide = useWide()
  return (
    <section className="pb-0 pt-2 text-center">
      {data.contacts.length > 0 && (
        <div className="px-6 pb-8">
          <SectionTitle script="For any assistance" title="Contact Us" />
          <div className="mt-5 space-y-3 @3xl:mx-auto @3xl:grid @3xl:max-w-[640px] @3xl:grid-cols-2 @3xl:gap-4 @3xl:space-y-0">
            {data.contacts.map((c, i) => (
              <motion.a key={i} href={`tel:${c.phone.replace(/\s/g, '')}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="block rounded-xl bg-white/60 py-3 ring-1 ring-[#d9a73a]/60 backdrop-blur-sm">
                <p className="rv-display text-[8px] tracking-[0.3em] text-[#9a6b4a]">{c.role.toUpperCase()}</p>
                <p className="rv-display text-[16px] font-semibold uppercase">{c.name}</p>
                <p className="text-[15px] text-[#b27a1f]">✆ {c.phone}</p>
              </motion.a>
            ))}
          </div>
        </div>
      )}
      <div className="relative" style={wide ? { background: 'linear-gradient(180deg, transparent 72%, #dba957 72%)' } : undefined}>
        <DesertScene fit={wide ? 'meet' : 'slice'} className={wide ? 'mx-auto w-[900px]' : 'h-[210px] w-full'} />
        <p className="absolute inset-x-0 bottom-3 text-[11px] tracking-wider text-[#8a5a30]">Made with <span className="text-[#c0182f]">♥</span> for {data.groom.firstName} &amp; {data.bride.firstName}</p>
      </div>
    </section>
  )
}
