import { useEffect, useRef } from 'react'

// ---------------------------------------------------------------------------
// The old full-screen Christmas countdown has been removed (website redesign).
// The seasonal note now lives in the slim, dismissible <ChristmasBar /> at the
// top of every page. Only the background-music player remains here.
// ---------------------------------------------------------------------------

/**
 * Plays the looping background track once, as quietly and politely as browsers
 * allow: it starts muted, then unmutes on the visitor's first interaction
 * (click / touch / key), since autoplay with sound is blocked otherwise.
 */
export const BackgroundMusic = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const unmutedRef = useRef(false)

  useEffect(() => {
    const audio = new Audio(encodeURI('/christmassong.mp3'))
    audioRef.current = audio
    audio.loop = true
    audio.volume = 0.6
    audio.muted = true

    audio.play().catch(() => {
      /* Autoplay blocked — we wait for a user gesture below. */
    })

    const gestures = ['click', 'touchend', 'keydown']
    const handler = () => {
      if (unmutedRef.current) return
      unmutedRef.current = true
      audio.muted = false
      audio.play().catch(() => {
        /* Still blocked — nothing more we can do politely. */
      })
    }

    gestures.forEach((event) => window.addEventListener(event, handler, { once: true }))

    return () => {
      gestures.forEach((event) => window.removeEventListener(event, handler))
      audio.pause()
      audioRef.current = null
    }
  }, [])

  return null
}

export default BackgroundMusic
