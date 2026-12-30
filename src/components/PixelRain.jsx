import { useEffect, useRef } from 'react'

export default function PixelRain({ className = '', density = 42, opacity = 0.35 }) {
  const canvasRef = useRef(null)
  const mouseRef = useRef({ x: -1000, y: -1000 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let width = 0
    let height = 0
    let drops = []
    let rafId

    const resize = () => {
      const parent = canvas.parentElement
      width = parent ? parent.clientWidth : window.innerWidth
      height = parent ? parent.clientHeight : window.innerHeight
      canvas.width = width
      canvas.height = height

      drops = Array.from({ length: density }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() > 0.65 ? 8 : 5,
        vy: 0.45 + Math.random() * 1.15,
        alpha: 0.25 + Math.random() * 0.6,
        color:
          Math.random() > 0.55
            ? '255, 249, 235'
            : Math.random() > 0.4
              ? '159, 178, 172'
              : '31, 6, 10',
      }))
    }

    resize()
    window.addEventListener('resize', resize)

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }
    window.addEventListener('mousemove', onMove, { passive: true })

    const render = () => {
      rafId = requestAnimationFrame(render)
      ctx.clearRect(0, 0, width, height)

      for (const d of drops) {
        d.y += d.vy
        if (d.y > height + 16) {
          d.y = -12
          d.x = Math.random() * width
        }

        // Gentle mouse push
        const dx = d.x - mouseRef.current.x
        const dy = d.y - mouseRef.current.y
        const dist = Math.hypot(dx, dy)
        let drawX = d.x
        let drawY = d.y
        let boost = 1
        if (dist < 110 && dist > 1) {
          const push = (1 - dist / 110) * 24
          drawX += (dx / dist) * push
          drawY += (dy / dist) * push
          boost = 1.65
        }

        ctx.fillStyle = `rgba(${d.color}, ${Math.min(1, d.alpha * opacity * boost)})`
        ctx.fillRect(Math.round(drawX), Math.round(drawY), d.size, d.size)
      }
    }
    render()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
    }
  }, [density, opacity])

  return <canvas ref={canvasRef} className={`pointer-events-none ${className}`} />
}
