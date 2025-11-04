"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import SKYShaderBackground from "./SKYShaderBackground"

interface HeroSectionProps {
  onAnimationComplete?: () => void
}

export default function HeroSection({ onAnimationComplete }: HeroSectionProps) {
  const heroTitleRef = useRef<HTMLUListElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const animateHeroText = () => {
      if (heroTitleRef.current) {
        const spans = heroTitleRef.current.querySelectorAll("span")
        gsap.fromTo(
          spans,
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "power1.out",
            stagger: 0.08,
          },
        )
      }

      if (servicesRef.current) {
        const spans = servicesRef.current.querySelectorAll("span")
        gsap.fromTo(
          spans,
          { opacity: 0, scale: 0.98 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: "power1.out",
            stagger: 0.03,
            delay: 0.5,
            onComplete: onAnimationComplete,
          },
        )
      }
    }

    animateHeroText()
  }, [onAnimationComplete])

  return (
    <div className="w-full min-h-screen relative overflow-hidden">
      {/* SKY Shader Background */}
      <div className="absolute inset-0 z-0">
        <SKYShaderBackground />
      </div>

      {/* Optional: Gradient overlay for better text readability */}
      <div 
        className="absolute inset-0 z-5 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.2) 100%)",
        }}
      />

      {/* Content */}
      <main className="w-full min-h-screen flex flex-col items-center justify-between font-poppins text-white z-10 relative pt-20 pb-8">
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="hero-text-container text-center">
            <ul
              ref={heroTitleRef}
              className="list-none text-center flex justify-center items-center gap-2 md:gap-4 mb-12 md:mb-16"
            >
              {["I", "T", " ", "S", "O", "L", "U", "T", "I", "O", "N", "S"].map((letter, index) => (
                <li
                  key={`it-${index}`}
                  className={`text-[8vw] md:text-[6vw] lg:text-[5vw] font-normal ${letter === " " ? "w-8 md:w-12" : ""} tracking-wider text-white overflow-hidden`}
                >
                  <span
                    className="block font-poppins font-normal"
                    style={{
                      opacity: "0",
                      transform: "scale(0.95)",
                    }}
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </span>
                </li>
              ))}
            </ul>

            <div
              ref={servicesRef}
              className="font-poppins font-normal text-center overflow-hidden mb-8"
              style={{ fontSize: "clamp(14px, 1.8vw, 20px)" }}
            >
              <div className="flex flex-wrap justify-center items-center gap-2 md:gap-4">
                <span
                  className="block text-white"
                  style={{
                    opacity: "0",
                    transform: "scale(0.98)",
                  }}
                >
                  Hardware Solutions
                </span>
                <span
                  className="block text-white text-lg md:text-xl"
                  style={{
                    transform: "translateY(100%)",
                    opacity: "0",
                  }}
                >
                  +
                </span>
                <span
                  className="block text-white"
                  style={{
                    opacity: "0",
                    transform: "scale(0.98)",
                  }}
                >
                  Security Systems
                </span>
                <span
                  className="block text-white text-lg md:text-xl"
                  style={{
                    transform: "translateY(100%)",
                    opacity: "0",
                  }}
                >
                  +
                </span>
                <span
                  className="block text-white"
                  style={{
                    opacity: "0",
                    transform: "scale(0.98)",
                  }}
                >
                  Maintenance Services
                </span>
                <span
                  className="block text-white text-lg md:text-xl"
                  style={{
                    transform: "translateY(100%)",
                    opacity: "0",
                  }}
                >
                  +
                </span>
                <span
                  className="block text-white"
                  style={{
                    opacity: "0",
                    transform: "scale(0.98)",
                  }}
                >
                  Cloud & Data
                </span>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  )
}