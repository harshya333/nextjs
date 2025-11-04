"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import SKYShaderBackground from "./SKYShaderBackground"
import { gsap } from "gsap"
import { TextPlugin } from "gsap/TextPlugin"

// Register the TextPlugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(TextPlugin)
}

export default function ContactUs() {
  const headingRef = React.useRef<HTMLHeadingElement>(null)
  const paragraphRef = React.useRef<HTMLParagraphElement>(null)
  const router = useRouter()

  // GSAP animation for the text
  React.useEffect(() => {
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
    if (prefersReduced) return

    const tl = gsap.timeline({ delay: 0.5 })

    // Animate the heading
    if (headingRef.current) {
      tl.fromTo(headingRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" })
    }

    // Animate the paragraph
    if (paragraphRef.current) {
      tl.fromTo(
        paragraphRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
        "-=0.5", // Overlap with previous animation
      )
    }

    return () => {
      tl.kill()
    }
  }, [])

  const handleClick = () => {
    try {
      const base = window.location.pathname || "/"
      window.history.replaceState(null, "", `${base}#contact`)
    } catch {}
    // Use router.push with options to prevent any default animations
    router.push("/conversation", { scroll: false })
  }

  return (
    <section className="relative min-h-[600px] max-sm:min-h-[200px] flex justify-center items-center overflow-hidden px-4 max-sm:pt-20 max-sm:pb-48 max-xl:py-64 xl:py-48 text-white">
      {/* Shader Background */}
      <div className="fixed inset-0 z-0">
        <SKYShaderBackground />
      </div>

      {/* Foreground content */}
      <div className="container mx-auto flex flex-col justify-center items-center gap-5 relative z-20 py-12 w-full">
        <div className="p-8 sm:p-10 rounded-2xl w-full max-w-4xl mx-auto mb-8">
          <div className="flex flex-col items-center text-center gap-6">
            <h3 ref={headingRef} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-poppins text-white">
              Why Contact Us
            </h3>
            <p ref={paragraphRef} className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto text-white">
              Because your next big idea deserves more than just a "we'll get back to you" — we actually will.
            </p>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleClick}
          className="relative group py-5 px-8 rounded-full w-full max-w-xl text-2xl max-sm:text-xl md:text-4xl lg:text-5xl font-bold uppercase text-white overflow-hidden transition-all duration-300 flex justify-center items-center"
          aria-label="Start the conversation"
        >
          {/* Glass effect background */}
          <div className="absolute inset-0 bg-white/5 backdrop-blur-md border border-white/10 rounded-full"></div>

          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-50 rounded-full"></div>

          {/* Hover effect - blue glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#10a5e6]/0 via-[#10a5e6]/0 to-[#10a5e6]/0 group-hover:from-[#10a5e6]/10 group-hover:via-[#10a5e6]/15 group-hover:to-[#10a5e6]/10 transition-all duration-500 rounded-full"></div>

          {/* Light reflection effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/5 to-white/0 opacity-30 rounded-full"></div>

          {/* Text with hover effect */}
          <div className="relative z-10 text-white group-hover:text-[#E1F2FE] transition-colors duration-300">
            Let's collaborate
          </div>

          {/* Subtle shadow on hover */}
          <div className="absolute inset-0 shadow-lg group-hover:shadow-[0_0_30px_rgba(16,165,230,0.3)] transition-all duration-500 rounded-full"></div>
        </motion.button>
      </div>
    </section>
  )
}
