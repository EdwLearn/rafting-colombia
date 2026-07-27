"use client"
import { useEffect, useRef } from "react"

type Props = { parentRef: React.RefObject<HTMLDivElement> }

export default function RainGlass({ parentRef }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const parent = parentRef.current
    if (!canvas || !parent) return

    // set up 2D ctx
    const ctx = canvas.getContext("2d", { alpha: true })!
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

    const resize = () => {
      const r = parent.getBoundingClientRect()
      canvas.width = Math.floor(r.width * dpr)
      canvas.height = Math.floor(r.height * dpr)
      canvas.style.width = `${r.width}px`
      canvas.style.height = `${r.height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(parent)

    // motion/accessibility
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const isMobile = window.matchMedia("(max-width: 768px)").matches
    const COUNT = reduced ? 0 : (isMobile ? 40 : 120)

    type Drop = { x:number; y:number; vx:number; vy:number; r:number }
    const rand = (a:number, b:number) => a + Math.random()*(b-a)
    const spawn = (): Drop => {
      const r = parent.getBoundingClientRect()
      const rad = rand(1.2, 3.2)
      return { x: rand(0, r.width), y: rand(0, r.height), vx: rand(-0.15, 0.15), vy: rand(0.15, 0.5), r: rad }
    }
    const drops: Drop[] = Array.from({ length: COUNT }, spawn)

    let mouse = { x: -9999, y: -9999 }
    const onPointerMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    const onPointerLeave = () => { mouse.x = -9999; mouse.y = -9999 }

    // Solo escuchar eventos dentro del hero
    parent.addEventListener("pointermove", onPointerMove)
    parent.addEventListener("pointerleave", onPointerLeave)

    // Solo animar cuando el hero está visible
    let visible = false, running = false, raf = 0
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !running) { running = true; raf = requestAnimationFrame(loop) }
      if (!visible && running) { running = false; cancelAnimationFrame(raf) }
    }, { threshold: 0.05 })
    io.observe(parent)

    function loop() {
      raf = requestAnimationFrame(loop)
      if (!visible) return
      const r = parent.getBoundingClientRect()
      ctx.clearRect(0, 0, r.width, r.height)

      // update physics
      for (const d of drops) {
        // leve atracción (adhesión al vidrio) hacia el mouse
        const dx = d.x - mouse.x, dy = d.y - mouse.y
        const dist2 = dx*dx + dy*dy
        if (dist2 < 140*140) {
          const inv = 1 / Math.sqrt(dist2 + 0.001)
          const f = 0.03
          d.vx -= dx * inv * f
          d.vy -= dy * inv * f
        }

        d.vy += 0.01  // gravedad suave
        d.vx *= 0.995 // fricción lateral
        d.x += d.vx
        d.y += d.vy

        // bordes
        if (d.x < 0) { d.x = 0; d.vx *= -0.5 }
        if (d.x > r.width) { d.x = r.width; d.vx *= -0.5 }
        if (d.y > r.height) {
          const s = spawn()
          d.x = s.x; d.y = -10; d.vx = s.vx; d.vy = s.vy; d.r = s.r
        }
      }

      // coalescencia/repulsión suave (cap simple)
      for (let i = 0; i < drops.length; i++) {
        for (let j = i + 1; j < drops.length && j < i + 24; j++) {
          const a = drops[i], b = drops[j]
          const dx = b.x - a.x, dy = b.y - a.y
          const dist = Math.hypot(dx, dy)
          const sum = a.r + b.r
          if (dist < sum) {
            if (a.r < 3.6 && b.r < 3.6) {
              // unir (área aprox)
              a.r = Math.min(5.0, Math.sqrt(a.r*a.r + b.r*b.r))
              const s = spawn()
              b.x = s.x; b.y = -10; b.vx = s.vx; b.vy = s.vy; b.r = s.r
            } else {
              const nx = (dx || 1) / (dist || 1), ny = (dy || 1) / (dist || 1)
              a.x -= nx * 0.35; a.y -= ny * 0.35
              b.x += nx * 0.35; b.y += ny * 0.35
            }
          }
        }
      }

      // render gotas (highlight + cuerpo translúcido)
      ctx.save()
      ctx.globalAlpha = 0.9
      for (const d of drops) {
        const grd = ctx.createRadialGradient(d.x - d.r*0.35, d.y - d.r*0.35, d.r*0.2, d.x, d.y, d.r)
        grd.addColorStop(0, "rgba(255,255,255,0.9)")
        grd.addColorStop(1, "rgba(255,255,255,0.06)")
        ctx.fillStyle = grd
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI*2)
        ctx.fill()
      }
      ctx.restore()
    }

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect(); io.disconnect()
      parent.removeEventListener("pointermove", onPointerMove)
      parent.removeEventListener("pointerleave", onPointerLeave)
    }
  }, [parentRef])

  // Importante: permitir eventos (para mouse) pero sin bloquear clicks del hero
  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full pointer-events-auto"
      aria-hidden="true"
    />
  )
}
