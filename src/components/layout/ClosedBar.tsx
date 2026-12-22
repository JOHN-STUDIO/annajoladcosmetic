// ---------------------------------------------------------------------------
// "Closed for the year" notice — black strip shown directly under the
// Christmas bar. Set ENABLED to false to remove it site-wide once you reopen.
// ---------------------------------------------------------------------------
const ENABLED = true

export default function ClosedBar() {
  if (!ENABLED) return null

  return (
    <div className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 py-2.5 text-center text-[13px] sm:px-6">
        <p>
          We're closed for the year. Orders placed now will be processed from Monday, 4 January 2027.
        </p>
      </div>
    </div>
  )
}
