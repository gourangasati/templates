import { useEffect, useMemo, useRef, useState } from 'react'
import { defaultInviteData, type GalleryItem, type InviteData, type Venue } from '../schema/inviteData'
import { Area, ArrayEditor, Field, ImageField, Text } from './fields'

const STORE = 'invite-builder:v1'
const STEPS = ['Couple', 'Events', 'Family & Story', 'Venues & Gallery', 'Extras'] as const

function load(): InviteData {
  try {
    const s = localStorage.getItem(STORE)
    return s ? { ...defaultInviteData, ...JSON.parse(s) } : defaultInviteData
  } catch {
    return defaultInviteData
  }
}
const b64 = (s: string) => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_')

export default function InviteBuilderForm() {
  const [data, setData] = useState<InviteData>(load)
  const [step, setStep] = useState(0)
  const [view, setView] = useState<'edit' | 'invite'>('edit')
  const frame = useRef<HTMLIFrameElement>(null)
  const ready = useRef(false)
  const [device, setDevice] = useState<'phone' | 'laptop'>('phone')
  const [box, setBox] = useState({ w: 600, h: 800 })
  const aside = useRef<HTMLElement>(null)
  const [replayKey, setReplayKey] = useState(0)

  const patch = (p: Partial<InviteData>) => setData((d) => ({ ...d, ...p }))
  const json = useMemo(() => JSON.stringify(data, null, 2), [data])

  // live isolated preview: the template lives in an iframe and only receives JSON via postMessage
  const push = () => frame.current?.contentWindow?.postMessage({ type: 'invite:data', data }, '*')
  useEffect(() => {
    const on = (e: MessageEvent) => { if (e.data?.type === 'invite:ready') { ready.current = true; push() } }
    window.addEventListener('message', on)
    return () => window.removeEventListener('message', on)
  })
  useEffect(() => {
    localStorage.setItem(STORE, json)
    if (ready.current) push()
  }, [json])
  useEffect(() => { ready.current = false }, [replayKey, view])

  useEffect(() => {
    const el = aside.current
    if (!el) return
    const ro = new ResizeObserver(() => setBox({ w: el.clientWidth - 32, h: Math.max(window.innerHeight - 120, 400) }))
    ro.observe(el); window.addEventListener('resize', () => setBox((b) => ({ ...b, h: Math.max(window.innerHeight - 120, 400) })))
    return () => ro.disconnect()
  }, [])
  const [dw, dh] = device === 'phone' ? [390, 844] : [1280, 760]
  const scale = Math.min(1, box.w / dw, box.h / dh)

  const person = (k: 'groom' | 'bride', title: string) => (
    <div className="space-y-3 rounded-xl border border-stone-200 p-4">
      <h3 className="text-sm font-semibold text-stone-800">{title}</h3>
      <div className="grid grid-cols-2 gap-3">
        <Text label="First name" value={data[k].firstName} onChange={(v) => patch({ [k]: { ...data[k], firstName: v } })} />
        <Text label="Full name" value={data[k].fullName} onChange={(v) => patch({ [k]: { ...data[k], fullName: v } })} />
      </div>
      <Text label="Parents" value={data[k].parents} onChange={(v) => patch({ [k]: { ...data[k], parents: v } })} placeholder="Father & Mother" />
      <ImageField label="Photo (optional)" value={data[k].photo} onChange={(v) => patch({ [k]: { ...data[k], photo: v } })} />
    </div>
  )

  const panels = [
    <div key="0" className="space-y-4">
      <Text label="Opening blessing" value={data.blessing} onChange={(v) => patch({ blessing: v })} />
      {person('groom', 'Groom')}
      {person('bride', 'Bride')}
      <Area label="Invitation text" value={data.invitationText} onChange={(v) => patch({ invitationText: v })} />
    </div>,

    <div key="1" className="space-y-5">
      <Text label="Main wedding date & time (countdown target)" type="datetime-local" value={data.weddingDate.slice(0, 16)} onChange={(v) => patch({ weddingDate: v })} />
      <ArrayEditor title="Events / itinerary" items={data.events} onChange={(events) => patch({ events })} blank={() => ({ title: 'New Event', date: data.weddingDate.slice(0, 10), time: '6:00 PM', venueName: '', dressCode: '' })}
        render={(e, set) => (
          <>
            <div className="grid grid-cols-2 gap-3">
              <Text label="Title" value={e.title} onChange={(v) => set({ title: v })} />
              <Text label="Date" type="date" value={e.date} onChange={(v) => set({ date: v })} />
              <Text label="Time" value={e.time} onChange={(v) => set({ time: v })} />
              <Text label="Venue name" value={e.venueName} onChange={(v) => set({ venueName: v })} />
            </div>
            <Text label="Dress code (optional)" value={e.dressCode ?? ''} onChange={(v) => set({ dressCode: v })} />
          </>
        )} />
    </div>,

    <div key="2" className="space-y-6">
      <ArrayEditor title="Family members" items={data.family} onChange={(family) => patch({ family })} blank={() => ({ side: 'groom' as const, role: 'Brother of the Groom', name: '' })}
        render={(m, set) => (
          <>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Side">
                <select className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm" value={m.side} onChange={(e) => set({ side: e.target.value as 'groom' | 'bride' })}>
                  <option value="groom">Groom’s family</option><option value="bride">Bride’s family</option>
                </select>
              </Field>
              <Text label="Role" value={m.role} onChange={(v) => set({ role: v })} />
            </div>
            <Text label="Name" value={m.name} onChange={(v) => set({ name: v })} />
            <ImageField label="Photo (optional)" value={m.photo} onChange={(v) => set({ photo: v })} />
          </>
        )} />
      <ArrayEditor title="Our love story" items={data.loveStory} onChange={(loveStory) => patch({ loveStory })} blank={() => ({ year: '2024', title: 'A new chapter', text: '' })}
        render={(s, set) => (
          <>
            <div className="grid grid-cols-3 gap-3">
              <Text label="Year" value={s.year} onChange={(v) => set({ year: v })} />
              <div className="col-span-2"><Text label="Title" value={s.title} onChange={(v) => set({ title: v })} /></div>
            </div>
            <Area label="Story" rows={2} value={s.text} onChange={(v) => set({ text: v })} />
          </>
        )} />
    </div>,

    <div key="3" className="space-y-6">
      <ArrayEditor title="Venues" items={data.venues} onChange={(venues) => patch({ venues })} blank={() => ({ name: '', celebrations: '', address: '', mapQuery: '' } as Venue)}
        render={(v, set) => (
          <>
            <Text label="Venue name" value={v.name} onChange={(x) => set({ name: x })} />
            <Text label="Celebrations held here" value={v.celebrations} onChange={(x) => set({ celebrations: x })} />
            <Text label="Address" value={v.address} onChange={(x) => set({ address: x })} />
            <Text label="Map search text" value={v.mapQuery} onChange={(x) => set({ mapQuery: x })} placeholder="Name + city, used to place the map" />
            <Text label="Directions link (optional)" value={v.mapLink ?? ''} onChange={(x) => set({ mapLink: x })} placeholder="https://maps.google.com/…" />
          </>
        )} />
      <ArrayEditor title="Gallery" items={data.gallery} onChange={(gallery) => patch({ gallery })} blank={() => ({ caption: 'New photo' } as GalleryItem)}
        render={(g, set) => (
          <>
            <Text label="Caption" value={g.caption} onChange={(v) => set({ caption: v })} />
            <ImageField label="Photo (blank = decorative placeholder)" value={g.src} onChange={(v) => set({ src: v })} />
          </>
        )} />
    </div>,

    <div key="4" className="space-y-6">
      <div className="space-y-3 rounded-xl border border-stone-200 p-4">
        <label className="flex items-center gap-2 text-sm font-medium"><input type="checkbox" checked={data.rsvp.enabled} onChange={(e) => patch({ rsvp: { ...data.rsvp, enabled: e.target.checked } })} /> Show RSVP section</label>
        <Text label="RSVP heading" value={data.rsvp.heading} onChange={(v) => patch({ rsvp: { ...data.rsvp, heading: v } })} />
      </div>
      <ArrayEditor title="Contacts" items={data.contacts} onChange={(contacts) => patch({ contacts })} blank={() => ({ name: '', role: '', phone: '' })}
        render={(c, set) => (
          <div className="grid grid-cols-3 gap-3">
            <Text label="Name" value={c.name} onChange={(v) => set({ name: v })} />
            <Text label="Role" value={c.role} onChange={(v) => set({ role: v })} />
            <Text label="Phone" value={c.phone} onChange={(v) => set({ phone: v })} />
          </div>
        )} />
      <ArrayEditor title="Sample wishes" items={data.wishes} onChange={(wishes) => patch({ wishes })} blank={() => ({ author: '', message: '' })}
        render={(w, set) => (<><Text label="From" value={w.author} onChange={(v) => set({ author: v })} /><Area label="Message" rows={2} value={w.message} onChange={(v) => set({ message: v })} /></>)} />
      <div className="space-y-3 rounded-xl border border-stone-200 p-4">
        <h3 className="text-sm font-semibold">Background music (optional)</h3>
        <Text label="Audio URL (mp3)" value={data.music?.src ?? ''} onChange={(v) => patch({ music: v ? { src: v } : undefined })} />
        <h3 className="pt-2 text-sm font-semibold">Theme</h3>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Primary"><input type="color" className="h-10 w-full" value={data.theme?.primary ?? '#8b0a28'} onChange={(e) => patch({ theme: { primary: e.target.value, accent: data.theme?.accent ?? '#c9962e' } })} /></Field>
          <Field label="Accent (gold)"><input type="color" className="h-10 w-full" value={data.theme?.accent ?? '#c9962e'} onChange={(e) => patch({ theme: { primary: data.theme?.primary ?? '#8b0a28', accent: e.target.value } })} /></Field>
        </div>
      </div>
    </div>,

  ]

  if (view === 'invite') {
    return (
      <div className="fixed inset-0 bg-black">
        <iframe key="full" ref={frame} title="Invitation" src="/invite.html" onLoad={() => { ready.current = true; push() }} className="h-full w-full border-0" />
        <button onClick={() => setView('edit')} className="absolute left-3 top-3 z-50 rounded-full bg-black/55 px-3 py-1.5 text-xs font-medium text-white backdrop-blur hover:bg-black/75">← Edit details</button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 lg:flex">
      <div className="mx-auto w-full max-w-[640px] lg:mx-0 lg:h-screen lg:w-[56%] lg:max-w-none lg:overflow-y-auto">
        <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/95 px-5 py-4 backdrop-blur">
          <h1 className="text-lg font-bold text-rose-900">Invite Builder</h1>
          <nav className="mt-3 flex gap-1 overflow-x-auto">
            {STEPS.map((s, i) => (
              <button key={s} onClick={() => setStep(i)} className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium ${i === step ? 'bg-rose-800 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}>{i + 1}. {s}</button>
            ))}
          </nav>
        </header>
        <main className="p-5">
          {panels[step]}
          <div className="mt-8 flex justify-between">
            <button disabled={step === 0} onClick={() => setStep(step - 1)} className="rounded-full border border-stone-300 px-5 py-2 text-sm disabled:opacity-30">← Back</button>
            {step < STEPS.length - 1 ? (
              <button onClick={() => setStep(step + 1)} className="rounded-full bg-rose-800 px-5 py-2 text-sm font-medium text-white">Next →</button>
            ) : (
              <button onClick={() => setView('invite')} className="rounded-full bg-gradient-to-r from-rose-800 to-amber-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg">Open invitation ✨</button>
            )}
          </div>
        </main>
      </div>

      <aside ref={aside} className="flex flex-col items-center bg-stone-200 p-4 lg:sticky lg:top-0 lg:h-screen lg:flex-1 lg:justify-center">
        <div className="mb-2 flex items-center gap-3 text-xs text-stone-600">
          <div className="flex overflow-hidden rounded-full bg-white text-xs font-medium">
            {(['phone', 'laptop'] as const).map((d) => (
              <button key={d} onClick={() => { setDevice(d); setReplayKey((k) => k + 1) }} className={`px-3 py-1 ${device === d ? 'bg-rose-800 text-white' : ''}`}>{d === 'phone' ? '📱 Phone' : '💻 Laptop'}</button>
            ))}
          </div>
          <button onClick={() => setReplayKey((k) => k + 1)} className="rounded-full bg-white px-3 py-1 font-medium hover:bg-stone-50">↻ Replay opening</button>
        </div>
        <div style={{ width: dw * scale, height: dh * scale }}>
          <div className={`origin-top-left overflow-hidden bg-black shadow-2xl ring-stone-900 ${device === 'phone' ? 'rounded-[34px] ring-[8px]' : 'rounded-lg ring-[6px]'}`} style={{ width: dw, height: dh, transform: `scale(${scale})` }}>
            <iframe key={replayKey} ref={frame} title="Invite preview" src="/invite.html" onLoad={() => { ready.current = true; push() }} className="h-full w-full border-0" />
          </div>
        </div>
      </aside>
    </div>
  )
}
