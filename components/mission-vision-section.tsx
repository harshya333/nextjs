"use client"
import { motion } from "framer-motion"
import { useEffect, useRef, useState, useCallback, useMemo } from "react"
import SKYShaderBackground from "./SKYShaderBackground"

export default function MissionVisionSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const scrollFillPathRef = useRef<SVGPathElement>(null)

  const [svgPathD, setSvgPathD] = useState("")
  const pathLengthRef = useRef(0)
  const [svgDimensions, setSvgDimensions] = useState({ width: 0, height: 0 })
  const [scrollStrokeDashoffset, setScrollStrokeDashoffset] = useState(0)
  const [isFillActive, setIsFillActive] = useState(false)
  const [visibleCards, setVisibleCards] = useState<number[]>([])
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const cards = useMemo(
    () => [
      {
        title: "Old-school service ethics",
        subtitle:
          "Relationship-driven IT service with honest communication. Personal accountability at every level. We treat clients like family. Transparency builds lasting partnerships. Quarterly service reviews ensure quality.",
      },
      {
        title: "On-time delivery",
        subtitle:
          "Precise scheduling with clear milestones. Transparent progress tracking at all stages. 98% on-time completion rate. Risk mitigation planning included. Post-implementation audits for quality.",
      },
      {
        title: "Hands-on support",
        subtitle:
          "Real people solving real problems. On-site visits within 4 hours. 24/7 remote assistance. Emergency response under 30 minutes. Certified technicians always available.",
      },
      {
        title: "Modern automation",
        subtitle:
          "Intelligent systems with predictive maintenance. Streamlined operations through AI. IoT device integration. Automated patch management. Continuous optimization cycles.",
      },
    ],
    [],
  )

  const calculatePaths = useCallback(() => {
    if (!sectionRef.current || !headingRef.current || cardRefs.current.length === 0) return { pathD: "" }

    const sectionRect = sectionRef.current.getBoundingClientRect()
    const headingRect = headingRef.current.getBoundingClientRect()
    const sectionOffsetX = sectionRect.left
    const sectionOffsetY = sectionRect.top
    const sectionWidth = sectionRect.width
    const round = (n: number) => Math.round(n * 100) / 100

    let path = ""
    const startX = round(sectionWidth - (headingRect.left + headingRect.width / 2 - sectionOffsetX))
    const startY = round(headingRect.bottom - sectionOffsetY)
    path += `M ${startX} ${startY}`
    let prevX = startX
    let prevY = startY
    const verticalControlOffset = 100

    cards.forEach((_, index) => {
      const el = cardRefs.current[index]
      if (!el) return
      const rect = el.getBoundingClientRect()
      const cardCenterY = round(rect.top + rect.height / 2 - sectionOffsetY)
      const isLeftAligned = index % 2 === 0
      const currentCardConnectX = round((isLeftAligned ? rect.right : rect.left) - sectionOffsetX)
      const mirroredX = round(sectionWidth - currentCardConnectX)
      const cp1x = round(prevX)
      const cp1y = round(prevY + verticalControlOffset)
      const cp2x = round(mirroredX)
      const cp2y = round(cardCenterY - verticalControlOffset)
      path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${mirroredX} ${cardCenterY}`
      prevX = mirroredX
      prevY = cardCenterY
    })

    const endX = round(sectionWidth / 2)
    const endY = round(sectionRect.height)
    path += ` C ${round(prevX)} ${round(prevY + verticalControlOffset)}, ${endX} ${round(endY - verticalControlOffset)}, ${endX} ${endY}`
    return { pathD: path }
  }, [cards])

  const updateSvgDimensions = useCallback(() => {
    if (!sectionRef.current) return
    const r = sectionRef.current.getBoundingClientRect()
    setSvgDimensions({ width: r.width, height: r.height })
  }, [])

  // Debounce function for resize events
  const debounce = (func: Function, wait: number) => {
    let timeout: NodeJS.Timeout
    return (...args: any[]) => {
      clearTimeout(timeout)
      timeout = setTimeout(() => func.apply(null, args), wait)
    }
  }

  useEffect(() => {
    updateSvgDimensions()
    const { pathD } = calculatePaths()
    setSvgPathD(pathD)
  }, [updateSvgDimensions, calculatePaths])

  useEffect(() => {
    if (scrollFillPathRef.current && svgPathD) {
      try {
        const len = scrollFillPathRef.current.getTotalLength()
        pathLengthRef.current = len
        setScrollStrokeDashoffset(len)
      } catch (e) {
        console.error("Error calculating path length:", e)
      }
    }
  }, [svgPathD])

  useEffect(() => {
    const threshold = 40
    let rafId: number | null = null

    const checkHeadingCenter = () => {
      if (!headingRef.current) return
      const rect = headingRef.current.getBoundingClientRect()
      const centerY = rect.top + rect.height / 2
      const diff = Math.abs(centerY - window.innerHeight / 2)
      if (diff <= threshold) setIsFillActive(true)
    }

    const onScrollOrResize = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(checkHeadingCenter)
    }

    onScrollOrResize()
    window.addEventListener("scroll", onScrollOrResize, { passive: true })
    window.addEventListener("resize", onScrollOrResize)

    return () => {
      window.removeEventListener("scroll", onScrollOrResize)
      window.removeEventListener("resize", onScrollOrResize)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  useEffect(() => {
    if (!isFillActive) return
    let rafId: number | null = null

    const handleScrollFill = () => {
      if (!scrollFillPathRef.current || !sectionRef.current) return
      const len = pathLengthRef.current
      const rect = sectionRef.current.getBoundingClientRect()
      const vh = window.innerHeight
      const start = rect.top + window.scrollY - vh * 0.8
      const end = rect.bottom + window.scrollY - vh * 0.2
      const cur = window.scrollY
      let progress = 0
      if (cur > start) progress = (cur - start) / (end - start)
      progress = Math.max(0, Math.min(1, progress))
      const offset = Math.max(0, len - len * progress)

      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => setScrollStrokeDashoffset(offset))
    }

    window.addEventListener("scroll", handleScrollFill, { passive: true })
    handleScrollFill()

    return () => {
      window.removeEventListener("scroll", handleScrollFill)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [isFillActive])

  useEffect(() => {
    const debouncedResize = debounce(() => {
      updateSvgDimensions()
      const { pathD } = calculatePaths()
      setSvgPathD(pathD)
      if (scrollFillPathRef.current) {
        const len = scrollFillPathRef.current.getTotalLength()
        pathLengthRef.current = len
        setScrollStrokeDashoffset(len)
      }
    }, 100)

    window.addEventListener("resize", debouncedResize)
    return () => window.removeEventListener("resize", debouncedResize)
  }, [updateSvgDimensions, calculatePaths])

  // Detect cards entering center
  useEffect(() => {
    const threshold = 40
    let rafId: number | null = null

    const check = () => {
      const centerY = window.innerHeight / 2
      const newVisible: number[] = []

      cardRefs.current.forEach((el, i) => {
        if (!el) return
        const r = el.getBoundingClientRect()
        const diff = Math.abs(r.top + r.height / 2 - centerY)
        if (diff <= threshold) newVisible.push(i)
      })

      setVisibleCards((prev) => {
        const merged = [...prev]
        newVisible.forEach((i) => {
          if (!merged.includes(i)) merged.push(i)
        })
        return merged
      })
    }

    const onScrollOrResize = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(check)
    }

    window.addEventListener("scroll", onScrollOrResize, { passive: true })
    window.addEventListener("resize", onScrollOrResize)
    onScrollOrResize()

    return () => {
      window.removeEventListener("scroll", onScrollOrResize)
      window.removeEventListener("resize", onScrollOrResize)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative text-white overflow-hidden min-h-screen py-16 sm:py-24 md:py-32 px-4 sm:px-8 lg:px-24 font-['Poppins']"
    >
      <div className="absolute inset-0 z-0">
        <SKYShaderBackground />
      </div>

      {/* Sky gradient background elements */}
      <div className="bg-gradient-to-br from-sky-500/20 via-sky-400/20 to-blue-800/20 w-96 h-96 absolute top-1/2 -translate-y-3/4 -left-40 rounded-full blur-3xl z-[5]" />
      <div className="bg-gradient-to-br from-sky-500/20 via-sky-400/20 to-blue-800/20 w-96 h-96 absolute top-1/2 -right-44 rounded-full blur-3xl z-[5]" />

      {/* heading */}
      <div className="relative z-40 mb-16 sm:mb-20 md:mb-28">
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="p-6 sm:p-8 md:p-10 rounded-2xl max-w-4xl mx-auto text-center"
        >
          <h1 className="text-3xl sm:text-5xl md:text-6xl leading-tight text-white font-poppins">
            20 Years of Trust & Service
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-base sm:text-lg md:text-xl mt-4 sm:mt-6 text-white font-['Poppins']"
          >
            Proven expertise delivering reliable IT solutions since 2003
          </motion.p>
        </motion.div>
      </div>

      {/* SVG path */}
      {svgDimensions.width > 0 && svgDimensions.height > 0 && (
        <svg
          className="absolute inset-0 w-full h-full z-10 pointer-events-none"
          viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="scrollGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10a5e6" />
              <stop offset="50%" stopColor="#10a5e6" />
              <stop offset="100%" stopColor="#10a5e6" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="80" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path d={svgPathD} fill="none" stroke="#10a5e6" strokeWidth="2" strokeDasharray="4 8" strokeLinecap="round" />
          <path
            ref={scrollFillPathRef}
            d={svgPathD}
            fill="none"
            stroke="url(#scrollGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={pathLengthRef.current || 0}
            strokeDashoffset={scrollStrokeDashoffset}
            filter="url(#glow)"
            style={{ transition: "stroke-dashoffset 0.05s linear" }}
          />
        </svg>
      )}

      {/* Glass Cards */}
      <div className="relative z-40 space-y-20 sm:space-y-28 md:space-y-36 pb-32">
        {cards.map((card, index) => (
          <div
            key={index}
            ref={(el) => (cardRefs.current[index] = el)}
            className={`flex ${index % 2 === 0 ? "justify-start" : "justify-end"} w-full`}
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="relative w-full max-w-xl rounded-2xl overflow-hidden cursor-pointer"
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Glass card with gradient */}
              <div className="backdrop-blur-md bg-gradient-to-br from-sky-500/20 via-sky-400/15 to-blue-800/20 border border-sky-500/30 rounded-2xl p-8 shadow-2xl shadow-sky-500/10 transition-all duration-500 hover:from-sky-500/30 hover:to-blue-800/30">
                <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 via-transparent to-blue-800/5 z-0" />

                <div className="relative z-10">
                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">{card.title}</h3>

                  {/* Description (shown on hover) */}
                  <motion.div
                    className="overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: hoveredCard === index ? "auto" : 0,
                      opacity: hoveredCard === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-sky-100/80 text-base md:text-lg leading-relaxed pt-4">{card.subtitle}</p>
                  </motion.div>

                  {/* Static preview text (shown when not hovered) */}
                  <motion.div
                    className="overflow-hidden"
                    initial={{ height: "auto", opacity: 1 }}
                    animate={{
                      height: hoveredCard === index ? 0 : "auto",
                      opacity: hoveredCard === index ? 0 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-sky-100/80 text-base md:text-lg leading-relaxed">
                      {card.subtitle.substring(0, 100)}...
                    </p>
                    <div className="text-sky-300/70 text-sm mt-2 italic">Hover to read more</div>
                  </motion.div>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-sky-400/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-xl" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-600/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-xl" />
              </div>

              {/* Glow effect */}
              <div className="absolute inset-0 bg-sky-400/10 rounded-2xl blur-xl -z-10" />
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  )
}
