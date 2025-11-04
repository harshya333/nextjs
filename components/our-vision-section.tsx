"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import TiltCard from "@/components/tilt-card"
import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
gsap.registerPlugin(ScrollTrigger)

function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-black to-blue-900/20 backdrop-blur-[2px]" />
      <div className="absolute top-0 left-0 w-full bg-gradient-to-b h-[400px] from-black via-black/50 to-transparent z-20" />
      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t h-[300px] from-black via-black/50 to-transparent z-20" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0a0a1a] to-transparent z-30" />
    </div>
  )
}

export default function OurVisionSection() {
  const subtitle = "To be the most trusted name in office automation and IT management by 2030."
  const boxRef = useRef<HTMLDivElement>(null)
  const [textBoxHeight, setTextBoxHeight] = useState(0)

  useEffect(() => {
    const el = boxRef.current
    if (!el) return

    // Set the initial height
    setTextBoxHeight(el.offsetHeight)

    // Update height on window resize
    const handleResize = () => {
      setTextBoxHeight(el.offsetHeight)
    }

    window.addEventListener("resize", handleResize)

    gsap.fromTo(
      el,
      {
        opacity: 0,
        y: -100,
        filter: "blur(8px)",
        scale: 0.9,
        rotationX: -15,
      },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        scale: 1,
        rotationX: 0,
        duration: 1.5,
        ease: "elastic.out(1, 0.6)",
        force3D: true,
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
      },
    )

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <section
      id="vision"
      className="relative bg-black text-white overflow-hidden py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 font-poppins"
    >
      <AnimatedBackground />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-stretch">
          {/* Left: Text Block */}
          <div className="order-1 md:order-none">
            <div
              ref={boxRef}
              className="backdrop-blur-lg bg-white/5 p-6 sm:p-8 md:p-10 rounded-2xl border border-white/10 shadow-lg will-change-transform h-full"
            >
              <h2 className="text-4xl sm:text-5xl md:text-6xl leading-tight font-poppins">
                Our{" "}
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="inline-block bg-gradient-to-r from-white via-blue-200 to-white bg-clip-text text-transparent"
                >
                  Vision
                </motion.span>
              </h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-lg sm:text-xl text-gray-300 mt-4"
              >
                {subtitle}
              </motion.p>

              {/* Static Info from project */}
              <div className="pt-4 space-y-3">
                <h4 className="font-bold text-white text-xl">The System Team</h4>
                <ul className="list-disc ml-5 text-base text-gray-300 space-y-2">
                  <li>20+ years of practical IT experience</li>
                  <li>Specialist in SMB support, CCTV, and managed automation</li>
                  <li>Trusted by businesses across the region</li>
                </ul>
              </div>

              {/* CTA with marquee effect */}
              <div className="pt-6">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 bg-cyan-400/20 backdrop-blur-md border border-cyan-400/50 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 shadow-[0_8px_32px_0_rgba(34,211,238,0.3)] hover:shadow-[0_8px_64px_0_rgba(34,211,238,0.5)] hover:bg-cyan-400/30"
                >
                  <span>Join Journey</span>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </motion.button>
              </div>
            </div>
          </div>

          {/* Right: Image Block */}
          <div className="order-2 h-full">
            <TiltCard intensity={10} className="w-full h-full">
              <div
                className="relative w-full rounded-3xl overflow-hidden backdrop-blur-sm bg-black/30 border border-white/10 shadow-xl"
                style={{ height: `${textBoxHeight}px` }}
              >
                <div
                  className="absolute inset-0 bg-gradient-to-l from-transparent to-black/30 z-10"
                  aria-hidden="true"
                />
                <Image
                  src={"/images/vision.jpg"}
                  alt={"Intelligent automation and IoT integration illustration for vision section"}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </TiltCard>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');
      `}</style>
    </section>
  )
}
