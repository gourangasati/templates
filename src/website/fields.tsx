import type { ReactNode } from 'react'

const base = 'w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 outline-none focus:border-rose-700 focus:ring-2 focus:ring-rose-200'

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-stone-500">{label}</span>
      {children}
    </label>
  )
}
export function Text({ label, value, onChange, placeholder, type = 'text' }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return <Field label={label}><input type={type} className={base} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} /></Field>
}
export function Area({ label, value, onChange, rows = 3 }: { label: string; value: string; onChange: (v: string) => void; rows?: number }) {
  return <Field label={label}><textarea rows={rows} className={base} value={value} onChange={(e) => onChange(e.target.value)} /></Field>
}

/** Image input: paste URL or upload (stored as data-URL so the JSON stays portable). */
export function ImageField({ label, value, onChange }: { label: string; value?: string; onChange: (v: string | undefined) => void }) {
  const onFile = (f?: File) => {
    if (!f) return
    const r = new FileReader()
    r.onload = () => onChange(String(r.result))
    r.readAsDataURL(f)
  }
  return (
    <Field label={label}>
      <div className="flex items-center gap-2">
        {value && <img src={value} alt="" className="h-10 w-8 rounded object-cover ring-1 ring-stone-300" />}
        <input className={base} placeholder="https://… or upload" value={value?.startsWith('data:') ? '(uploaded image)' : value ?? ''} onChange={(e) => onChange(e.target.value || undefined)} readOnly={value?.startsWith('data:')} />
        <label className="cursor-pointer whitespace-nowrap rounded-lg bg-stone-200 px-3 py-2 text-xs font-medium hover:bg-stone-300">
          Upload<input type="file" accept="image/*" hidden onChange={(e) => onFile(e.target.files?.[0])} />
        </label>
        {value && <button type="button" onClick={() => onChange(undefined)} className="text-xs text-stone-500 hover:text-rose-700">✕</button>}
      </div>
    </Field>
  )
}

export function ArrayEditor<T>({ title, items, onChange, blank, render, max }: {
  title: string; items: T[]; onChange: (v: T[]) => void; blank: () => T; max?: number
  render: (item: T, set: (patch: Partial<T>) => void, i: number) => ReactNode
}) {
  const set = (i: number, patch: Partial<T>) => onChange(items.map((it, k) => (k === i ? { ...it, ...patch } : it)))
  const move = (i: number, d: number) => {
    const j = i + d
    if (j < 0 || j >= items.length) return
    const c = [...items]; [c[i], c[j]] = [c[j], c[i]]; onChange(c)
  }
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-stone-800">{title} <span className="font-normal text-stone-400">({items.length})</span></h3>
        <button type="button" disabled={max !== undefined && items.length >= max} onClick={() => onChange([...items, blank()])} className="rounded-full bg-rose-800 px-3 py-1 text-xs font-medium text-white hover:bg-rose-900 disabled:opacity-40">+ Add</button>
      </div>
      {items.map((it, i) => (
        <div key={i} className="space-y-3 rounded-xl border border-stone-200 bg-stone-50 p-3">
          {render(it, (p) => set(i, p), i)}
          <div className="flex gap-3 text-xs text-stone-500">
            <button type="button" onClick={() => move(i, -1)} className="hover:text-stone-900">↑ Up</button>
            <button type="button" onClick={() => move(i, 1)} className="hover:text-stone-900">↓ Down</button>
            <button type="button" onClick={() => onChange(items.filter((_, k) => k !== i))} className="ml-auto hover:text-rose-700">Remove</button>
          </div>
        </div>
      ))}
    </div>
  )
}
