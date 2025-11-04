"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import SKYShaderBackground from "./SKYShaderBackground"

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export default function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const videoContainerRef = useRef<HTMLElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const setupVideoAnimation = () => {
      if (videoRef.current && videoContainerRef.current && overlayRef.current) {
        // Initial video setup
        gsap.set(videoRef.current, {
          width: "50%",
          scale: 1,
          opacity: 1,
        })

        // Initial overlay setup - starts visible and fades out
        gsap.set(overlayRef.current, {
          opacity: 1,
        })

        // Video expansion animation
        gsap.fromTo(
          videoRef.current,
          {
            width: "50%",
            scale: 1,
          },
          {
            width: "100%",
            scale: 1.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: videoContainerRef.current,
              start: "top 80%",
              end: "bottom 20%",
              scrub: 2,
              onUpdate: (self) => {
                const progress = self.progress
                const width = 50 + progress * 50
                if (videoRef.current) {
                  gsap.set(videoRef.current, {
                    width: `${width}%`,
                  })
                }
              },
            },
          }
        )

        // Overlay fade out animation - creates smooth transition
        gsap.to(overlayRef.current, {
          opacity: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: videoContainerRef.current,
            start: "top 60%",
            end: "top 30%",
            scrub: 1,
          },
        })
      }
    }

    setupVideoAnimation()

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  return (
    <section
      ref={videoContainerRef}
      id="video_container"
      className="w-full flex justify-center transition-all duration-300 relative overflow-hidden"
      style={{
        marginTop: "0px", // Remove gap
        minHeight: "67dvh",
      }}
    >
      {/* Shader Background - maintains consistency with HeroSection */}
      <div className="absolute inset-0 z-0">
        <SKYShaderBackground />
      </div>

      {/* Gradient overlay that fades out on scroll */}
      <div
        ref={overlayRef}
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.3) 100%)",
        }}
      />

      {/* Video */}
      <video
        ref={videoRef}
        src="https://wethinkelastic.com/assets/videos/video-start.mp4"
        muted
        autoPlay
        loop
        className="h-auto transition-all duration-300 rounded-lg relative z-20"
        style={{ 
          width: "50%", 
          opacity: 1,
          boxShadow: "0 20px 40px rgba(0,0,0,0.3)", // Add depth
        }}
      />

      {/* Optional: Subtle vignette effect */}
      <div className="absolute inset-0 z-30 pointer-events-none rounded-lg"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.1) 100%)",
        }}
      />
    </section>
  )
}