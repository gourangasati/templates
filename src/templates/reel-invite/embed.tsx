/**
 * Standalone host for the template. Accepts data via:
 *   1. postMessage  { type: 'invite:data', data }   (live preview from the builder)
 *   2. URL hash     #d=<base64url JSON>              (shareable link)
 * Falls back to the sample data. Uses nothing from the website folder.
 */
import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '../../index.css'
import { defaultInviteData, type InviteData } from '../../schema/inviteData'
import ReelInvite from './ReelInvite'

function fromHash(): InviteData | null {
  try {
    const m = location.hash.match(/d=([^&]+)/)
    if (!m) return null
    const json = decodeURIComponent(escape(atob(m[1].replace(/-/g, '+').replace(/_/g, '/'))))
    return JSON.parse(json)
  } catch {
    return null
  }
}

function Host() {
  const [data, setData] = useState<InviteData>(() => fromHash() ?? defaultInviteData)
  const open = new URLSearchParams(location.search).has('open')

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.data?.type === 'invite:data') setData(e.data.data)
    }
    window.addEventListener('message', onMsg)
    window.parent.postMessage({ type: 'invite:ready' }, '*')
    return () => window.removeEventListener('message', onMsg)
  }, [])

  return (
    <div className="h-dvh w-full">
      <ReelInvite data={data} initiallyOpen={open} />
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><Host /></StrictMode>)
