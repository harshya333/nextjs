"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { gsap } from "gsap"
import { X, Menu } from "lucide-react"
import Image from "next/image"
import { Poppins } from "next/font/google"
import SKYShaderBackground from "./SKYShaderBackground"; 

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
})

interface ServiceCard {
  id: number
  title: string
  subtitle: string
  description: string
  image: string
  category: string
  year: string
  client: string
  services: string[]
}

const services: ServiceCard[] = [
  {
    id: 1,
    title: "Enterprise IT Infrastructure & Hardware Solutions",
    subtitle: "Hardware Solutions",
    description:
      "Complete range of enterprise-grade hardware solutions including servers, workstations, networking equipment, and storage systems designed for modern businesses.",
    image: "/images/Enterprise IT Infrastructure & Hardware Solutions.png",
    category: "DEVELOPMENT",
    year: "2024",
    client: "Various Clients",
    services: ["Servers & Workstations", "Networking Equipment", "Storage Solutions", "Hardware Procurement"],
  },
  {
    id: 2,
    title: "Advanced CCTV & Surveillance Solutions",
    subtitle: "Security Systems",
    description:
      "State-of-the-art surveillance solutions with HD cameras, remote monitoring, and intelligent analytics for comprehensive security coverage across all touchpoints.",
    image: "/images/Advanced CCTV & Surveillance Solution.png",
    category: "DEVELOPMENT",
    year: "2024",
    client: "Various Clients",
    services: ["IP Cameras", "NVR Systems", "Remote Monitoring", "Analytics & AI"],
  },
  {
    id: 3,
    title: "Comprehensive AMC Support & Maintenance",
    subtitle: "Maintenance Services",
    description:
      "Annual Maintenance Contracts ensuring your IT infrastructure runs smoothly with proactive support, monitoring, and maintenance services.",
    image: "/images/ComprehensiveAmc.png",
    category: "DEVELOPMENT",
    year: "2024",
    client: "Various Clients",
    services: ["24/7 Support", "Preventive Maintenance", "Hardware Replacement", "Performance Monitoring"],
  },
  {
    id: 4,
    title: "Intelligent Automation & IoT Integration",
    subtitle: "Smart Solutions",
    description:
      "Smart automation systems for offices and facilities including access control, intelligent lighting, and comprehensive IoT integration solutions.",
    image: "/images/Intelligent Automation & IoT Integration.png",
    category: "DEVELOPMENT",
    year: "2024",
    client: "Various Clients",
    services: ["Access Control", "Smart Lighting", "IoT Integration", "Process Automation"],
  },
]

function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Remove blackish overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-transparent backdrop-blur-0" />
      <div className="absolute top-0 left-0 w-full h-[400px] bg-gradient-to-b from-transparent via-transparent to-transparent z-0" />
      
      {/* Keep glow blobs but lighter */}
      <div className="bg-gradient-to-br from-[#04D9FF]/40 via-[#04D9FF]/30 to-[#04D9FF]/20 w-96 h-96 absolute top-1/2 -translate-y-3/4 -left-40 rounded-full blur-3xl z-[99]" />
      <div className="bg-gradient-to-br from-[#04D9FF]/40 via-[#04D9FF]/30 to-[#04D9FF]/20 w-96 h-96 absolute top-1/2 -right-44 rounded-full blur-3xl z-[99]" />
    </div>
  )
}

function HolographicModal({
  service,
  isOpen,
  onClose,
  cardBounds,
  isCardHovered,
}: {
  service: ServiceCard | null
  isOpen: boolean
  onClose: () => void
  cardBounds: DOMRect | null
  isCardHovered: boolean
}) {
  const modalRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const descriptionRef = useRef<HTMLParagraphElement>(null)
  const detailsRef = useRef<HTMLDivElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null)
  const [modalBounds, setModalBounds] = useState<DOMRect | null>(null)

  useEffect(() => {
    if (isOpen && modalRef.current) {
      setTimeout(() => {
        const rect = modalRef.current?.getBoundingClientRect()
        if (rect) {
          setModalBounds(rect)
        }
      }, 100)
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen && service) {
      const tl = gsap.timeline()

      gsap.set(
        [titleRef.current, subtitleRef.current, descriptionRef.current, detailsRef.current, servicesRef.current],
        {
          opacity: 0,
          y: 50,
          scale: 0.8,
        },
      )

      tl.to(titleRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: "power3.out",
      })
        .to(
          subtitleRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.4",
        )
        .to(
          descriptionRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.3",
        )
        .to(
          detailsRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.2",
        )
        .to(
          servicesRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.1",
        )
    }
  }, [isOpen, service])

  const handleCloseClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    onClose()
  }

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  if (!service) return null

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          className={`fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 ${poppins.className}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          onClick={handleBackdropClick}
        >
          {/* Parent wrapper for modal content */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
          <div className="absolute inset-0 z-0">
            <SKYShaderBackground />
          </div>
          
          <motion.div
            ref={modalRef}
            className={`relative w-full max-w-[95vw] sm:max-w-[750px] h-[90vh] sm:h-[525px] rounded-2xl sm:rounded-3xl overflow-hidden mx-2 sm:mx-4 ${poppins.className}`}
            initial={{ 
              scale: 0.8, 
              opacity: 0, 
              rotateY: 30,
              x: cardBounds ? (cardBounds.left + cardBounds.width/2) - window.innerWidth/2 : 0,
              y: cardBounds ? (cardBounds.top + cardBounds.height/2) - window.innerHeight/2 : 0
            }}
            animate={{ 
              scale: 1, 
              opacity: 1, 
              rotateY: 0,
              x: 0,
              y: 0
            }}
            exit={{ 
              scale: 0.8, 
              opacity: 0, 
              rotateY: -30,
              x: cardBounds ? (cardBounds.left + cardBounds.width/2) - window.innerWidth/2 : 0,
              y: cardBounds ? (cardBounds.top + cardBounds.height/2) - window.innerHeight/2 : 0
            }}
            transition={{ 
              type: "spring", 
              stiffness: 300, 
              damping: 25, 
              duration: 0.6 
            }}
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            <div
              className="absolute inset-0 rounded-2xl sm:rounded-3xl"
              style={{
                background: "transparent",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.5)",
                boxShadow: `
                  0 0 30px rgba(255, 255, 255, 0.3),
                  inset 0 0 30px rgba(255, 255, 255, 0.12),
                  0 0 60px rgba(255, 255, 255, 0.18)
                `,
              }}
            />

            <button
              onClick={handleCloseClick}
              className={`absolute top-4 right-4 sm:top-6 sm:right-6 z-20 p-2 sm:p-3 rounded-full backdrop-blur-sm text-white hover:bg-white/20 transition-all duration-300 cursor-pointer ${poppins.className}`}
              style={{
                background: "rgba(255, 255, 255, 0.1)",
                border: "1px solid rgba(255, 255, 255, 0.4)",
                boxShadow: "0 0 20px rgba(255, 255, 255, 0.3)",
              }}
            >
              <X size={16} className="sm:w-5 sm:h-5" />
            </button>

            <div className={`relative z-10 h-full flex flex-col justify-center overflow-y-auto ${poppins.className}`}>
              <div className="text-center mb-3 sm:mb-4">
                <motion.div
                  ref={subtitleRef}
                  className={`mb-1 sm:mb-2 break-words px-2 ${poppins.className}`}
                  style={{
                    fontSize: "10px sm:12px",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#ffffff",
                    wordWrap: "break-word",
                    fontWeight: "normal",
                  }}
                >
                  {">>>"} {service.subtitle} {"<<<"}
                </motion.div>

                <motion.h2
                  ref={titleRef}
                  className={`mb-2 sm:mb-3 break-words px-2 ${poppins.className}`}
                  style={{
                    fontSize: "20px sm:28px",
                    fontWeight: "medium",
                    letterSpacing: "0.02em",
                    textTransform: "uppercase",
                    color: "#ffffff",
                    lineHeight: "1.1",
                    wordWrap: "break-word",
                    overflowWrap: "break-word",
                  }}
                >
                  {service.title}
                </motion.h2>

                <motion.div
                  className={`inline-block px-3 sm:px-4 py-1 sm:py-2 rounded-full backdrop-blur-sm border ${poppins.className}`}
                  style={{
                    background: "rgba(255, 255, 255, 0.15)",
                    border: "1px solid rgba(255, 255, 255, 0.5)",
                    boxShadow: "0 0 20px rgba(255, 255, 255, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.1)",
                    fontSize: "10px sm:12px",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#ffffff",
                    fontWeight: "medium",
                  }}
                >
                  {"["}
                  {service.category}
                  {"]"}
                </motion.div>
              </div>

              <motion.div
                ref={descriptionRef}
                className={`text-center mb-4 sm:mb-5 px-4 sm:px-8 ${poppins.className}`}
                style={{
                  fontSize: "14px sm:16px",
                  letterSpacing: "0.01em",
                  lineHeight: "1.6",
                  color: "#ffffff",
                  fontWeight: "normal",
                }}
              >
                {"// "}
                {service.description}
              </motion.div>

              <motion.div
                ref={detailsRef}
                className={`grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-5 px-4 sm:px-8 ${poppins.className}`}
              >
                <div className="text-center">
                  <div
                    className={poppins.className}
                    style={{
                      fontSize: "9px sm:10px",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "#ffffff",
                      marginBottom: "4px sm:6px",
                      fontWeight: "medium",
                    }}
                  >
                    {"<"} FOCUS_AREA {"/>"}
                  </div>
                  <div
                    className={poppins.className}
                    style={{
                      fontSize: "12px sm:14px",
                      letterSpacing: "0.02em",
                      color: "#ffffff",
                      fontWeight: "normal",
                    }}
                  >
                    {service.client}
                  </div>
                </div>
                <div className="text-center">
                  <div
                    className={poppins.className}
                    style={{
                      fontSize: "9px sm:10px",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "#ffffff",
                      marginBottom: "4px sm:6px",
                      fontWeight: "medium",
                    }}
                  >
                    {"<"} YEAR {"/>"}
                  </div>
                  <div
                    className={poppins.className}
                    style={{
                      fontSize: "12px sm:14px",
                      letterSpacing: "0.02em",
                      color: "#ffffff",
                      fontWeight: "normal",
                    }}
                  >
                    {service.year}
                  </div>
                </div>
                <div className="text-center">
                  <div
                    className={poppins.className}
                    style={{
                      fontSize: "9px sm:10px",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "#ffffff",
                      marginBottom: "4px sm:6px",
                      fontWeight: "medium",
                    }}
                  >
                    {"<"} TYPE {"/>"}
                  </div>
                  <div
                    className={poppins.className}
                    style={{
                      fontSize: "12px sm:14px",
                      letterSpacing: "0.02em",
                      color: "#ffffff",
                      fontWeight: "normal",
                    }}
                  >
                    {service.category}
                  </div>
                </div>
              </motion.div>

              <motion.div
                ref={servicesRef}
                className={`text-center space-y-2 sm:space-y-3 px-4 sm:px-8 ${poppins.className}`}
              >
                <div
                  className={poppins.className}
                  style={{
                    fontSize: "9px sm:10px",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "#ffffff",
                    fontWeight: "medium",
                  }}
                >
                  {"<"} EXPERTISE_ARRAY {"/>"}
                </div>
                <div className={`flex flex-wrap justify-center gap-1 sm:gap-2 ${poppins.className}`}>
                  {service.services.map((serviceItem, index) => (
                    <span
                      key={index}
                      className={`px-2 sm:px-3 py-1 backdrop-blur-sm border rounded-full ${poppins.className}`}
                      style={{
                        background: "rgba(255, 255, 255, 0.15)",
                        border: "1px solid rgba(255, 255, 255, 0.4)",
                        boxShadow: "0 0 15px rgba(255, 255, 255, 0.3)",
                        fontSize: "10px sm:12px",
                        letterSpacing: "0.05em",
                        color: "#ffffff",
                        textTransform: "uppercase",
                        fontWeight: "normal",
                      }}
                    >
                      {"["}
                      {serviceItem}
                      {"]"}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ServiceCard({
  service,
  index,
  onCardClick,
  onHoverChange,
}: { 
  service: ServiceCard; 
  index: number; 
  onCardClick: (service: ServiceCard, index: number) => void;
  onHoverChange: (hovered: boolean) => void 
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8])

  const handleMouseEnter = () => {
    setIsHovered(true)
    onHoverChange(true)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    onHoverChange(false)
  }

  const handleTouchStart = () => {
    setIsHovered(true)
    onHoverChange(true)
  }

  const handleTouchEnd = () => {
    setTimeout(() => {
      setIsHovered(false)
      onHoverChange(false)
    }, 2000)
  }

  const handleClick = () => {
    onCardClick(service, index)
  }

  return (
    <motion.div
      ref={cardRef}
      className={`relative h-screen flex items-center justify-center px-4 sm:px-0 overflow-hidden ${poppins.className}`}
      style={{ y, opacity, scale }}
    >
      <div className="relative flex items-center justify-center">
        <motion.div
          className={`relative w-full h-[60vh] sm:h-[70vh] md:w-[500px] md:h-[350px] lg:w-[600px] lg:h-[400px] rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer group z-10 ${poppins.className}`}
          style={{
            background: "rgba(255, 255, 255, 0.08)",
            border: "2px solid rgba(255, 255, 255, 0.5)",
            backdropFilter: "blur(10px)", 
            WebkitBackdropFilter: "blur(10px)",
            boxShadow: isHovered ? "0 0 30px rgba(255, 255, 255, 0.4)" : "none",
            willChange: "transform",
            contain: "layout style paint",
          }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onClick={handleClick}
          animate={{
            scale: isHovered ? 1.05 : 1,
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.98,
          }}
        >
          <div className="absolute inset-0 w-full h-full">
            <Image
              src={service.image || "/placeholder.svg"}
              alt={service.title}
              fill
              className="object-cover"
              quality={90}
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 90vw, (max-width: 1024px) 500px, 600px"
              priority={index < 2}
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaUMk6MeVqIrmt6cubU6A/"
            />
            <div className="absolute inset-0 bg-transparent-0" />
          </div>

          <div
            className={`relative z-10 h-full flex flex-col justify-end items-center text-center pb-8 sm:pb-12 px-4 sm:px-6 md:px-8 ${poppins.className}`}
          >
            <motion.p
              className={`text-xs sm:text-sm text-white mb-2 sm:mb-3 tracking-[0.2em] sm:tracking-[0.3em] font-light uppercase ${poppins.className}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              style={{
                textShadow: "0 0 10px rgba(255, 255, 255, 0.5)",
              }}
            >
              {service.subtitle}
            </motion.p>

            <motion.h2
              className={`text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6 tracking-tight drop-shadow-2xl leading-tight ${poppins.className}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.2 }}
              style={{
                textShadow: "0 0 20px rgba(255, 255, 255, 0.8)",
              }}
            >
              {service.title}
            </motion.h2>

            <motion.div
              className={`px-4 sm:px-5 py-1 sm:py-2 rounded-full backdrop-blur-sm border ${poppins.className}`}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.4 }}
              style={{
                background: "transparent",
                border: "1px solid rgba(255, 255, 255, 0.7)",
                WebkitBackdropFilter: "blur(12px)",
                boxShadow: "0 0 15px rgba(255, 255, 255, 0.3)",
              }}
            >
              <span className={`text-xs text-white tracking-wider font-medium uppercase ${poppins.className}`}>
                {service.category}
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

function MobileNavigation({
  onCardClick,
  isOpen,
  onToggle,
}: {
  onCardClick: (index: number) => void
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <>
      <button
        onClick={onToggle}
        className={`fixed top-4 left-4 z-40 p-3 rounded-full backdrop-blur-sm text-white border border-white/20 md:hidden ${poppins.className}`}
        style={{
          background: "rgba(0, 0, 0, 0.3)",
          boxShadow: "0 0 20px rgba(255, 255, 255, 0.2)",
        }}
      >
        <Menu size={20} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={`fixed inset-0 z-35 bg-black/90 backdrop-blur-md md:hidden ${poppins.className}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onToggle}
          >
            <div className="flex flex-col items-center justify-center h-full space-y-6 px-4">
              {services.map((service, index) => (
                <motion.button
                  key={service.id}
                  onClick={() => {
                    onCardClick(index)
                    onToggle()
                  }}
                  className={`text-center text-white text-lg font-light tracking-wider transition-all duration-300 ${poppins.className}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className={`flex flex-col items-center space-y-2 ${poppins.className}`}>
                    <div className="w-2 h-2 bg-white transform rotate-45" />
                    <span className={`text-center leading-tight max-w-xs ${poppins.className}`}>{service.title}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function NavigationSidebar({ onCardClick }: { onCardClick: (index: number) => void }) {
  return (
    <motion.div
      className={`fixed left-4 top-1/2 -translate-y-1/2 z-30 space-y-3 rounded-2xl p-4 border hidden md:block ${poppins.className}`}
      initial={{
        opacity: 0,
        x: -40,
        scale: 0.9,
        backgroundColor: "rgba(0, 0, 0, 0)",
        backdropFilter: "blur(0px)",
        borderColor: "rgba(255, 255, 255, 0)"
      }}
      animate={{
        opacity: 1,
        x: 0,
        scale: 1,
        backgroundColor: "rgba(0, 0, 0, 0.2)",
        backdropFilter: "blur(12px)",
        borderColor: "rgba(255, 255, 255, 0.1)"
      }}
      exit={{
        opacity: 0,
        x: -40,
        scale: 0.9,
        backgroundColor: "rgba(0, 0, 0, 0)",
        backdropFilter: "blur(0px)",
        borderColor: "rgba(255, 255, 255, 0)"
      }}
      transition={{
        duration: 0.7,
        ease: "easeInOut",
        staggerChildren: 0.08,
        delayChildren: 0.3
      }}
    >
      {services.map((service, index) => (
        <motion.button
          key={service.id}
          onClick={() => onCardClick(index)}
          className={`block text-left text-white hover:text-white cursor-pointer text-xs font-light tracking-wider transition-all duration-500 group w-full max-w-[200px] ${poppins.className}`}
          initial={{ opacity: 0, x: -20, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -20, scale: 0.98 }}
          transition={{
            duration: 0.5,
            ease: "easeOut",
            type: "spring",
            stiffness: 100,
            damping: 15
          }}
          whileHover={{ x: 8, scale: 1.05 }}
        >
          <div className={`flex items-center space-x-2 ${poppins.className}`}>
            <div className="w-1.5 h-1.5 bg-white group-hover:bg-white transition-colors duration-300 transform rotate-45 flex-shrink-0" />
            <span className={`text-left leading-tight ${poppins.className}`}>{service.title}</span>
          </div>
        </motion.button>
      ))}
    </motion.div>
  )
}

const VerticalCards = () => {
  const [selectedService, setSelectedService] = useState<ServiceCard | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [cardBounds, setCardBounds] = useState<DOMRect | null>(null)
  const [isCardHovered, setIsCardHovered] = useState(false)
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false)
  const [servicesProgress, setServicesProgress] = useState(0)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  const handleCardClick = (service: ServiceCard, index: number) => {
    const cardElement = cardRefs.current[index]
    if (cardElement) {
      const rect = cardElement.getBoundingClientRect()
      setCardBounds(rect)
    }
    setSelectedService(service)
    setIsModalOpen(true)
  }

  const handleNavigationClick = (index: number) => {
    cardRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    })
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setTimeout(() => {
      setSelectedService(null)
      setCardBounds(null)
    }, 300)
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === sectionRef.current) {
            // Progressive visibility based on intersection ratio
            const ratio = entry.intersectionRatio

            // Map intersection ratio to a smoother progress curve
            let progress = 0
            if (ratio > 0.1) {
              // Start showing at 10% intersection, fully visible at 70%
              progress = Math.min((ratio - 0.1) / 0.6, 1)
              // Apply easing curve for smoother transition
              progress = progress * progress * (3 - 2 * progress) // smoothstep function
            }

            setServicesProgress(progress)
          }
        })
      },
      {
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
        rootMargin: "-5% 0px -5% 0px",
      },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <div className={`relative bg-black overflow-hidden ${poppins.className}`} ref={sectionRef}>
      <AnimatedBackground />

      <AnimatePresence>
        {servicesProgress > 0 && (
          <motion.div
            style={{
              opacity: servicesProgress,
              x: -20 + (servicesProgress * 20),
              scale: 0.95 + (servicesProgress * 0.05)
            }}
          >
            <NavigationSidebar onCardClick={handleNavigationClick} />
          </motion.div>
        )}
      </AnimatePresence>

      <MobileNavigation
        onCardClick={handleNavigationClick}
        isOpen={isMobileNavOpen}
        onToggle={() => setIsMobileNavOpen(!isMobileNavOpen)}
      />

      <div className="relative z-10" style={{ contain: "layout style" }}>
        <div className="flex justify-center items-center py-16 px-4">
          
          <div className=" w-full max-w-4xl mx-auto">
            <div className="flex flex-col items-center text-center gap-6">
              <h3 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl ${poppins.className}`}>
                <span className="bg-gradient-to-r from-[#eaebf0] via-[#fbfcfc] to-[#f5f6f9] bg-clip-text text-transparent">
                  Our Services
                </span>
              </h3>
            </div>
          </div>
        </div>

        {services.map((service, index) => (
          <div
            key={service.id}
            ref={(el) => (cardRefs.current[index] = el)}
            data-card-area
            className={poppins.className}
            style={{ contain: "layout" }}
          >
            <ServiceCard 
              service={service} 
              index={index} 
              onCardClick={handleCardClick}
              onHoverChange={setIsCardHovered} 
            />
          </div>
        ))}
      </div>

      <HolographicModal
        service={selectedService}
        isOpen={isModalOpen}
        onClose={closeModal}
        cardBounds={cardBounds}
        isCardHovered={isCardHovered}
      />

      <motion.div
        className={`fixed bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 text-white text-xs sm:text-sm z-20 text-center px-4 ${poppins.className}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      ></motion.div>
    </div>
  )
}

export default VerticalCards