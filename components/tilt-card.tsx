"use client"

import type React from "react"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

type TiltCardProps = {
  className?: string
  children: React.ReactNode
  intensity?: number // rotation intensity in degrees
  reverse?: boolean
}

function isPointerFine() {
  if (typeof window === "undefined" || !("matchMedia" in window)) return false
  return window.matchMedia("(pointer: fine)").matches
}

export default function TiltCard({ className, children, intensity = 10, reverse = false }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)
  const boundsRef = useRef<DOMRect | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const setVars = (rX: number, rY: number) => {
      el.style.setProperty("--rX", String(rX))
      el.style.setProperty("--rY", String(rY))
    }

    const onEnter = () => {
      boundsRef.current = el.getBoundingClientRect()
      el.style.transition = "transform .2s ease-out"
    }

    const onMove = (e: MouseEvent) => {
      if (!boundsRef.current) boundsRef.current = el.getBoundingClientRect()
      const b = boundsRef.current
      const x = e.clientX - b.left
      const y = e.clientY - b.top
      const px = (x / b.width) * 2 - 1 // [-1, 1]
      const py = (y / b.height) * 2 - 1

      const rX = (reverse ? 1 : -1) * py * intensity
      const rY = (reverse ? -1 : 1) * px * intensity

      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => setVars(rX, rY))
    }

    const onLeave = () => {
      el.style.transition = "transform .4s ease"
      setVars(0, 0)
    }

    if (!isPointerFine()) return

    el.addEventListener("mouseenter", onEnter)
    el.addEventListener("mousemove", onMove)
    el.addEventListener("mouseleave", onLeave)

    return () => {
      el.removeEventListener("mouseenter", onEnter)
      el.removeEventListener("mousemove", onMove)
      el.removeEventListener("mouseleave", onLeave)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [intensity, reverse])

  return (
    <div
      ref={ref}
      className={cn("tilt-card will-change-transform", className)}
      style={{
        transform: "perspective(1000px) rotateX(calc(var(--rX, 0) * 1deg)) rotateY(calc(var(--rY, 0) * 1deg))",
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </div>
  )
}
