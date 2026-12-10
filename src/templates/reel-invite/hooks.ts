import { useEffect, useState } from 'react'

export function useCountdown(target: string) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const diff = Math.max(0, (new Date(target).getTime() || now) - now)
  const s = Math.floor(diff / 1000)
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 }
}

export function fmtDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) {
  const d = new Date(iso.length <= 10 ? iso + 'T00:00:00' : iso)
  return isNaN(d.getTime()) ? iso : d.toLocaleDateString('en-GB', opts)
}

/** Tell the host page something happened (RSVP, wish). Safe no-op when not embedded. */
export function emit(type: string, payload: unknown) {
  try {
    if (window.parent !== window) window.parent.postMessage({ source: 'reel-invite', type, payload }, '*')
  } catch {
    /* ignore */
  }
}

import { createContext, useContext } from 'react'
/** True when the template's own container is laptop-sized (>= 768px). */
export const WideContext = createContext(false)
export const useWide = () => useContext(WideContext)
