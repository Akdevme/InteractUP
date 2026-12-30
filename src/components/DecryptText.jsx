import { useEffect, useRef, useState } from 'react'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+/'

export default function DecryptText({ text, triggerKey = 0, className = '', speed = 28 }) {
  const [display, setDisplay] = useState(text)
  const frameRef = useRef(null)

  const scramble = () => {
    if (frameRef.current) clearInterval(frameRef.current)
    let iteration = 0
    frameRef.current = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' '
            if (idx < iteration) return text[idx]
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          })
          .join(''),
      )
      iteration += 0.55
      if (iteration >= text.length) {
        clearInterval(frameRef.current)
        setDisplay(text)
      }
    }, speed)
  }

  useEffect(() => {
    if (triggerKey > 0) scramble()
    return () => {
      if (frameRef.current) clearInterval(frameRef.current)
    }
  }, [triggerKey, text])

  return (
    <span
      onMouseEnter={scramble}
      onClick={scramble}
      className={className}
    >
      {display}
    </span>
  )
}
