import { useEffect, useState } from 'react'
import { site } from '../../data/site'

// ---------------------------------------------------------------------------
// Seasonal announcement bar (top of every page).
//
// EASY TO SWITCH OFF: set ENABLED to false and the bar disappears site-wide.
// Visitors can also dismiss it themselves; the choice is remembered per browser
// (keyed by MESSAGE_ID, so changing the id re-shows the bar to everyone).
// ---------------------------------------------------------------------------
const ENABLED = true
const MESSAGE_ID = 'christmas-2026'
const STORAGE_KEY = `ajolad-bar-dismissed-${MESSAGE_ID}`

export default function ChristmasBar() {
  const [dismissed, setDismissed] = useState(true)

  // Read the saved choice after mount (avoids a flash during prerender/hydration).
  useEffect(() => {
    if (!ENABLED) return
    try {
      setDismissed(window.localStorage.getItem(STORAGE_KEY) === '1')
    } catch {
      setDismissed(false)
    }
  }, [])

  if (!ENABLED || dismissed) return null

  const close = () => {
    setDismissed(true)
    try {
      window.localStorage.setItem(STORAGE_KEY, '1')
    } catch {
      /* storage unavailable — bar just reappears next visit */
    }
  }

  return (
    <div className="bg-burgundy-900 text-bone-50">
      <div className="relative mx-auto flex max-w-7xl items-center justify-center gap-x-4 gap-y-1 px-10 py-2.5 text-center text-[13px] sm:px-6">
        <p className="flex flex-wrap items-center justify-center gap-x-2">
          <span>
            <strong className="font-bold">Christmas orders:</strong> confirm your delivery date with us
            before you pay.
          </span>
          <a
            href={`https://wa.me/${site.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="font-bold text-copper-light underline underline-offset-2 hover:text-bone-50"
          >
            Ask on WhatsApp
          </a>
        </p>
        <button
          type="button"
          onClick={close}
          aria-label="Dismiss announcement"
          className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-bone-50/70 transition-colors hover:bg-white/10 hover:text-bone-50 sm:right-4"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>
  )
}
