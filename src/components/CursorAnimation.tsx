'use client'

import { useEffect, useRef } from 'react'

export default function CursorAnimation() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
    if (isMobile) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let pointerX = window.innerWidth / 2
    let pointerY = window.innerHeight / 2
    let ringX = pointerX
    let ringY = pointerY
    let clickTimer: number | null = null
    let raf: number

    const setPosition = (el: HTMLDivElement, x: number, y: number) => {
      el.style.left = x + 'px'
      el.style.top = y + 'px'
    }

    const setPointer = (x: number, y: number) => {
      pointerX = x
      pointerY = y
      setPosition(dot, pointerX, pointerY)
    }

    const onPointerMove = (e: PointerEvent) => {
      setPointer(e.clientX, e.clientY)
    }

    const onMouseMove = (e: MouseEvent) => {
      setPointer(e.clientX, e.clientY)
    }

    const onPointerDown = () => {
      dot.classList.add('clicked')
      ring.classList.add('clicked')
      if (clickTimer) window.clearTimeout(clickTimer)
      clickTimer = window.setTimeout(() => {
        dot.classList.remove('clicked')
        ring.classList.remove('clicked')
        clickTimer = null
      }, 180)
    }

    const animate = () => {
      // Keep a subtle trailing effect but avoid heavy lag.
      ringX += (pointerX - ringX) * 0.32
      ringY += (pointerY - ringY) * 0.32
      setPosition(ring, ringX, ringY)
      raf = requestAnimationFrame(animate)
    }

    const setHoverState = (isHovered: boolean) => {
      dot.classList.toggle('hovered', isHovered)
      ring.classList.toggle('hovered', isHovered)
    }

    const setDarkState = (isDark: boolean) => {
      dot.classList.toggle('on-dark', isDark)
      ring.classList.toggle('on-dark', isDark)
    }

    const onPointerOver = (e: Event) => {
      const target = e.target as Element | null
      if (!target) return
      if (target.closest('a, button, [role="button"], .work-item')) {
        setHoverState(true)
      }
      if (target.closest('.nav-overlay-panel')) {
        setDarkState(true)
      }
    }

    const onPointerOut = (e: Event) => {
      const target = e.target as Element | null
      if (!target) return
      if (target.closest('a, button, [role="button"], .work-item')) {
        setHoverState(false)
      }
      if (target.closest('.nav-overlay-panel')) {
        setDarkState(false)
      }
    }

    // Initial state: center cursor is visible even before first move.
    setPosition(dot, pointerX, pointerY)
    setPosition(ring, ringX, ringY)
    document.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('pointerdown', onPointerDown, { passive: true })
    document.addEventListener('pointerover', onPointerOver)
    document.addEventListener('pointerout', onPointerOut)
    raf = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('pointerover', onPointerOver)
      document.removeEventListener('pointerout', onPointerOut)
      if (clickTimer) window.clearTimeout(clickTimer)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
