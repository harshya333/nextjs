"use client"

import { useState, useEffect, useRef } from "react"
import { gsap } from "gsap"
import { Menu, X } from "lucide-react"

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "20 Years of Trust", href: "#trust-service" },
  { name: "Contact", href: "#contact" },
]

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    // Set loaded state after components are mounted
    setIsLoaded(true)

    // Ensure navbar is visible
    if (navRef.current) {
      gsap.set(navRef.current, { opacity: 1 })
    }
  }, [])

  useEffect(() => {
    if (!isLoaded) return

    if (isMobileMenuOpen) {
      gsap.fromTo(
        mobileMenuRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" },
      )

      gsap.fromTo(
        ".mobile-nav-item",
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.4,
          stagger: 0.1,
          ease: "power2.out",
          delay: 0.1,
        },
      )
    }
  }, [isMobileMenuOpen, isLoaded])

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 bg-transparent opacity-0 transition-opacity duration-500 font-poppins"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex items-center justify-between h-16 sm:h-18 md:h-20 lg:h-24">
            {/* Logo */}
            <div className="flex-shrink-0">
              <div className="px-2 sm:px-3 md:px-4 py-2">
                <span className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl leading-none tracking-tight font-poppins">
                  The System
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="bg-gray-700/50 backdrop-blur-md rounded-full px-3 sm:px-4 md:px-6 lg:px-8 py-2 sm:py-2.5 md:py-3 border border-white/20">
                <div className="flex items-center space-x-3 sm:space-x-4 md:space-x-6 lg:space-x-8">
                  {navItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="relative text-white/90 hover:text-white transition-colors duration-300 text-xs sm:text-sm md:text-base lg:text-lg font-medium group"
                    >
                      {item.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-white hover:text-white/80 transition-colors duration-200 p-2 sm:p-3 touch-manipulation"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5 sm:h-6 sm:w-6" />
                ) : (
                  <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          ref={mobileMenuRef}
          className="fixed inset-0 z-40 md:hidden bg-black/95 backdrop-blur-md font-poppins"
          style={{ opacity: 0 }}
        >
          <div className="flex flex-col items-center justify-center h-full space-y-6 sm:space-y-8 px-4">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="mobile-nav-item text-white text-xl sm:text-2xl md:text-3xl font-medium hover:text-white/80 transition-colors duration-300 touch-manipulation"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{ opacity: 0, transform: "translateX(-30px)" }}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
