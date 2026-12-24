import { useProgress } from '@react-three/drei'
import { useState } from 'react'
import { svg } from './content/letters'

// The studio before the lights go on: DARREN in unlit blocks. Each letter
// takes its colour as the set loads; then the switch. Same job as the
// template's terminal, in this site's own lettering.

const still = matchMedia('(prefers-reduced-motion: reduce)').matches
const ART = [0, 1, 2, 3, 4, 5].map((i) => `url("data:image/svg+xml,${encodeURIComponent(svg(i, true))}")`)

type Props = { ready: boolean; onLights: () => void }

export function Intro({ ready, onLights }: Props) {
  const { active, progress } = useProgress()
  const [out, setOut] = useState(false)
  const [gone, setGone] = useState(false)
  const done = ready && !active
  const lit = done ? 6 : Math.min(5, Math.floor(progress / 18))

  if (gone) return null
  return (
    <div className={out ? 'intro intro--out' : 'intro'}>
      <div className="intro__word" aria-hidden="true">
        {ART.map((art, i) => (
          <i key={i} className={i < lit ? 'is-lit' : ''} style={{ backgroundImage: art, transitionDelay: `${i * 60}ms` }} />
        ))}
      </div>
      <button
        className="intro__go"
        disabled={!done || out}
        onClick={() => {
          onLights()
          setOut(true)
          setTimeout(() => setGone(true), still ? 300 : 1100)
        }}
      >
        {done ? '開燈' : '佈置桌面'}
      </button>
    </div>
  )
}
