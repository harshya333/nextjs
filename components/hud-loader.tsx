"use client"

import { useState, useEffect, useRef } from "react"
import SKYShaderBackground from "./SKYShaderBackground"

interface HUDLoaderProps {
  onLoadingComplete?: () => void
}

export default function HUDLoader({ onLoadingComplete }: HUDLoaderProps) {
  const [hudState, setHudState] = useState("")
  const [progress, setProgress] = useState(0)
  const [showEnterButton, setShowEnterButton] = useState(false)
  const [isExploding, setIsExploding] = useState(false)
  const [transitionPhase, setTransitionPhase] = useState(0) // 0: initial, 1: hud exploding, 2: screen dissolving, 3: complete
  const hudRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const backgroundRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      setHudState("loading")
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (hudState === "loading") {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            setTimeout(() => {
              setShowEnterButton(true)
            }, 500)
            return 100
          }
          return prev + Math.random() * 3
        })
      }, 100)
      return () => clearInterval(interval)
    } else {
      setProgress(0)
    }
  }, [hudState])

  const handleEnterClick = () => {
    setIsExploding(true)
    setHudState("exploded")

    // Quick, subtle transition (400ms total)
    setTransitionPhase(1)

    // Phase 1: Immediate fade and scale (0-200ms)
    setTimeout(() => {
      if (containerRef.current) {
        containerRef.current.style.opacity = "0"
        containerRef.current.style.transform = "scale(0.95)"
        containerRef.current.style.filter = "blur(5px)"
      }

      // Background quick fade
      if (backgroundRef.current) {
        backgroundRef.current.style.opacity = "0"
        backgroundRef.current.style.transform = "scale(1.05)"
      }
    }, 50)

    // Phase 2: Complete transition and load homepage (400ms)
    setTimeout(() => {
      setTransitionPhase(2)
      onLoadingComplete?.()
    }, 400)
  }

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 flex flex-col items-center justify-center bg-transparent"
      style={{
        transition: "all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        zIndex: 9999,
      }}
    >
      {/* SKY Shader Background with enhanced transitions */}
      <div 
        ref={backgroundRef}
        className="absolute inset-0"
        style={{
          transition: "all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          zIndex: 1,
        }}
      >
        <SKYShaderBackground />
      </div>


      <div className="relative z-10 flex items-center justify-center min-h-screen">

        {/* Circular Progress Ring with Integrated Enter Button */}
        <div
          className="relative flex items-center justify-center"
          style={{
            transition: "all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            opacity: isExploding ? 0 : 1,
            transform: isExploding ? "scale(1.1)" : "scale(1)",
          }}
        >
          {/* Circular Progress Ring */}
          <div className="relative w-64 h-64">
            <svg
              className="w-full h-full transform -rotate-90"
              viewBox="0 0 100 100"
              style={{
                filter: "drop-shadow(0 0 15px rgba(6, 182, 212, 0.6))",
              }}
            >
              {/* Background Circle */}
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="rgba(6, 182, 212, 0.05)"
                strokeWidth="1"
                strokeDasharray="0.3 3"
                style={{
                  animation: hudState === "loading" ? "spin 8s linear infinite reverse" : "none",
                }}
              />

              {/* Progress Circle */}
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="url(#progressGradient)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray={`${(progress / 100) * 283} 283`}
                style={{
                  transition: "stroke-dasharray 0.3s ease-out",
                  filter: "drop-shadow(0 0 8px rgba(6, 182, 212, 0.8))",
                }}
              />

              {/* Outer Glow Ring */}
              <circle
                cx="50"
                cy="50"
                r="47"
                fill="none"
                stroke="rgba(6, 182, 212, 0.15)"
                strokeWidth="0.5"
                style={{
                  animation: hudState === "loading" ? "pulse 2s ease-in-out infinite" : "none",
                }}
              />

              {/* Define gradient for progress circle */}
              <defs>
                <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06B6D4" />
                  <stop offset="50%" stopColor="#0891B2" />
                  <stop offset="100%" stopColor="#0E7490" />
                </linearGradient>
              </defs>
            </svg>

            {/* Center Content */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Loading State - Progress and Status */}
              {!showEnterButton && (
                <div
                  className="flex flex-col items-center justify-center transition-all duration-700 ease-out"
                  style={{
                    opacity: showEnterButton ? 0 : 1,
                    transform: showEnterButton ? "scale(0.8) translateY(-10px)" : "scale(1) translateY(0)",
                  }}
                >
                  {/* Progress Text */}
                  <div
                    className="text-white text-2xl font-bold mb-2"
                    style={{
                      textShadow: "0 0 15px rgba(255, 255, 255, 0.8)",
                    }}
                  >
                    {Math.round(progress)}%
                  </div>

                  {/* Status Text */}
                  <div
                    className="text-white text-sm font-medium text-center"
                    style={{
                      textShadow: "0 0 8px rgba(255, 255, 255, 0.6)",
                    }}
                  >
                    INITIALIZING SYSTEM
                  </div>
                </div>
              )}

              {/* Enter Button - Appears in center when loading is complete */}
              {showEnterButton && !isExploding && (
                <button
                  onClick={handleEnterClick}
                  className="group relative w-24 h-24 rounded-full transition-all duration-700 hover:scale-110 hover:shadow-2xl active:scale-95 transform overflow-hidden"
                  style={{
                    background: "rgba(6, 182, 212, 0.1)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    boxShadow: "0 0 25px rgba(6, 182, 212, 0.7), 0 0 50px rgba(6, 182, 212, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
                    border: "0.5px solid rgba(255, 255, 255, 0.2)",
                    animation: "fade-in 0.7s cubic-bezier(0.4, 0, 0.2, 1) forwards, pulse-glow 2s ease-in-out infinite",
                    opacity: showEnterButton ? 1 : 0,
                    transform: showEnterButton ? "scale(1) translateY(0)" : "scale(0.8) translateY(10px)",
                  }}
                >
                  <span
                    className="relative z-10 text-white font-bold text-base tracking-wider"
                    style={{
                      textShadow: "0 0 10px rgba(255, 255, 255, 0.8), 0 1px 2px rgba(0, 0, 0, 0.3)",
                    }}
                  >
                    ENTER
                  </span>

                  {/* Subtle glassmorphism effects */}
                  <div className="absolute inset-0 bg-white/5 rounded-full blur-sm group-hover:bg-white/10 transition-all duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Subtle rotating ring around button */}
                  <div
                    className="absolute inset-0 rounded-full border-2 border-transparent"
                    style={{
                      background: "linear-gradient(45deg, rgba(255, 255, 255, 0.3), transparent, rgba(255, 255, 255, 0.3))",
                      WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      WebkitMaskComposite: "xor",
                      animation: "spin 4s linear infinite",
                    }}
                  />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 25px rgba(6, 182, 212, 0.7), 0 0 50px rgba(6, 182, 212, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2);
          }
          50% {
            box-shadow: 0 0 35px rgba(6, 182, 212, 0.9), 0 0 70px rgba(6, 182, 212, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.3);
          }
        }
        
        @keyframes particle-burst {
          0% {
            transform: scale(1) rotate(0deg);
            opacity: 0.8;
          }
          50% {
            transform: scale(1.5) rotate(180deg);
            opacity: 0.4;
          }
          100% {
            transform: scale(2.5) rotate(360deg);
            opacity: 0;
          }
        }
        
        .animate-fade-in {
          animation: fade-in 1.2s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        
        /* Enhanced HUD container transitions */
        .hud-container {
          transition: all 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        /* Smooth background transitions */
        .background-container {
          transition: all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        /* Enhanced SVG element transitions during explosion */
        svg * {
          transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
      `}</style>
    </div>
  )
}