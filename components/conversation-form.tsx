"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { submitConversation, type ConversationState } from "@/app/conversation/actions"
import { useFormState, useFormStatus } from "react-dom"
import { useRouter } from "next/navigation"
import SKYShaderBackground from "./SKYShaderBackground"

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <motion.button
      type="submit"
      whileHover={{ scale: pending ? 1.0 : 1.05 }}
      whileTap={{ scale: pending ? 1.0 : 0.95 }}
      disabled={pending}
      className="mt-2 inline-flex items-center gap-2 bg-gray-400/20 backdrop-blur-md border border-gray-400/50 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 shadow-[0_8px_32px_0_rgba(255,255,255,0.2)] hover:shadow-[0_8px_64px_0_rgba(255,255,255,0.3)] hover:bg-gray-400/30 disabled:opacity-60 disabled:cursor-not-allowed"
      aria-busy={pending}
    >
      <span>{pending ? "Sending..." : "Send message"}</span>
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </motion.button>
  )
}

export default function ConversationForm() {
  const initialState: ConversationState = { ok: false, message: "" }
  const [state, formAction] = useFormState(submitConversation, initialState)
  const formRef = useRef<HTMLFormElement>(null)
  const router = useRouter()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    if (state?.ok) formRef.current?.reset()
  }, [state?.ok])

  const handleBack = () => {
    setIsVisible(false)
    
    // Check if we're already on the home page
    if (window.location.pathname === "/") {
      // We're already on home page, just scroll to contact section
      setTimeout(() => {
        const contactSection = document.getElementById("contact")
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: "smooth" })
        }
      }, 100)
    } else {
      // We're on a different page, navigate to home and then scroll
      router.push("/#contact") // Add hash to URL for direct scrolling
    }
  }

  // Handle hash navigation when component mounts or route changes
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === "#contact") {
        setTimeout(() => {
          const contactSection = document.getElementById("contact")
          if (contactSection) {
            contactSection.scrollIntoView({ behavior: "smooth" })
          }
        }, 100)
      }
    }

    // Check initial hash
    if (window.location.hash === "#contact") {
      handleHashChange()
    }

    // Listen for hash changes
    window.addEventListener("hashchange", handleHashChange)

    return () => {
      window.removeEventListener("hashchange", handleHashChange)
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.1 }}
      className="min-h-screen flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden text-white"
    >
      {/* SKY Shader Background */}
      <div className="absolute inset-0 -z-10">
        <SKYShaderBackground />
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: isVisible ? 0 : 20, opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.1 }}
        className="relative w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 z-10"
      >
        {/* Left */}
        <div className="space-y-6">
          <motion.button
            onClick={handleBack}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 text-gray-200 hover:text-white transition-colors duration-200 mb-4"
            aria-label="Go back to contact section"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span className="text-sm">Back to Contact</span>
          </motion.button>

          <div className="text-xs sm:text-sm uppercase tracking-wider text-gray-200">{"HOME > CONTACT"}</div>
          <h2 className="text-3xl sm:text-4xl font-bold">{"Let's make magic happen"}</h2>

          <div className="space-y-4 mt-8 sm:mt-12">
            <div>
              <p className="font-semibold">Prefer a call?</p>
              <p className="text-gray-200">+359 895 69 74 10</p>
            </div>
            <div>
              <p className="font-semibold">Drop us a line at</p>
              <p className="text-gray-200">hello@thesystem.bg</p>
            </div>
            <div>
              <p className="font-semibold">Drop by our office</p>
              <p className="text-gray-200">70-72 Cherni vrah blvd. Shivaji Chowk, Pune</p>
            </div>
          </div>
        </div>

        {/* Right - Form */}
        <div className="backdrop-blur-md bg-gray-400/10 border border-gray-500/30 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-[0_8px_32px_0_rgba(255,255,255,0.1)] hover:shadow-[0_8px_64px_0_rgba(255,255,255,0.2)] transition duration-300 ease-in-out">
          <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Enter your contact details</h3>

          {!!state?.message && (
            <div
              role="status"
              className={`mb-5 rounded-lg px-4 py-3 text-sm ${
                state.ok
                  ? "bg-green-500/10 border border-green-500/30 text-green-200"
                  : "bg-red-500/10 border border-red-500/30 text-red-200"
              }`}
            >
              {state.message}
            </div>
          )}

          <form ref={formRef} action={formAction} className="space-y-6">
            <div className="input-group">
              <label htmlFor="name" className="block text-xs sm:text-sm text-gray-200 mb-2">
                Your name *
              </label>
              <input
                id="name"
                name="name"
                required
                autoComplete="name"
                className="underline-input"
                placeholder="full name"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="input-group">
                <label htmlFor="email" className="block text-xs sm:text-sm text-gray-200 mb-2">
                  Your email *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="underline-input"
                  placeholder="you@example.com"
                />
              </div>

              <div className="input-group">
                <label htmlFor="phone" className="block text-xs sm:text-sm text-gray-200 mb-2">
                  Your phone *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  className="underline-input"
                  placeholder="+91 xxx-xxx-xxxx"
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="company" className="block text-xs sm:text-sm text-gray-200 mb-2">
                Company name / project name
              </label>
              <input
                id="company"
                name="company"
                autoComplete="organization"
                className="underline-input"
                placeholder="Acme Inc."
              />
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              <label className="flex items-start gap-2">
                <input type="checkbox" name="acceptPrivacy" className="mt-1.5 accent-cyan-400" required />
                <span className="text-white">I have read and I agree with the privacy policy</span>
              </label>

              <label className="flex items-start gap-2">
                <input type="checkbox" name="acceptTerms" className="mt-1.5 accent-cyan-400" required />
                <span className="text-white">I have read and I agree with the terms & conditions</span>
              </label>
            </div>

            <SubmitButton />
          </form>
        </div>
      </motion.div>

      <style jsx>{`
        .input-group {
          position: relative;
        }

        .underline-input {
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 2px solid #6b7280;
          color: white;
          font-size: 16px;
          padding: 12px 0;
          outline: none;
          transition: all 0.3s ease;
        }

        .underline-input::placeholder {
          color: #9ca3af;
          opacity: 0.8;
        }

        .underline-input:focus {
          border-bottom-color: #06b6d4;
          box-shadow: 0 2px 8px rgba(6, 182, 212, 0.3);
        }

        .underline-input:focus::placeholder {
          color: #06b6d4;
          opacity: 0.6;
        }

        /* Enhanced focus state with glow effect */
        .underline-input:focus {
          border-bottom-color: #06b6d4;
          box-shadow: 
            0 2px 8px rgba(6, 182, 212, 0.4),
            0 0 0 1px rgba(6, 182, 212, 0.1);
        }

        /* Smooth animation for border transition */
        .underline-input {
          position: relative;
        }

        .underline-input::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #06b6d4, #0891b2);
          transition: all 0.3s ease;
          transform: translateX(-50%);
        }

        .underline-input:focus::after {
          width: 100%;
        }
      `}</style>
    </motion.div>
  )
}