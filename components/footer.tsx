"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import * as THREE from "three"

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const footerRef = useRef(null)
  const footerImageRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    // Footer container animation
    gsap.fromTo(
      footerRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
        },
      },
    )

    // Footer image animation from bottom up
    if (footerImageRef.current) {
      gsap.fromTo(
        footerImageRef.current,
        {
          opacity: 0,
          y: 100,
          scale: 0.9
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerImageRef.current,
            start: "top 85%",
            end: "bottom 20%",
          },
        },
      )
    }
  }, [])

  // Three.js distortion effect implementation
  useEffect(() => {
    if (!footerImageRef.current) return

    const parent = footerImageRef.current

    // Setup Three.js scene
    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(
      parent.offsetWidth / -2,
      parent.offsetWidth / 2,
      parent.offsetHeight / 2,
      parent.offsetHeight / -2,
      1,
      1000
    )
    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true })

    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.setSize(parent.offsetWidth, parent.offsetHeight)
    renderer.setClearColor(0x000000, 0)

    // Clear existing canvas if any
    const existingCanvas = parent.querySelector('canvas')
    if (existingCanvas) {
      parent.removeChild(existingCanvas)
    }

    parent.appendChild(renderer.domElement)

    // Load textures
    const loader = new THREE.TextureLoader()
    const texture1 = loader.load('/footertext.png')
    const texture2 = loader.load('/footer2.png')

    // Vertex shader
    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
      }
    `

    // Fragment shader with triangular distortion
    const fragmentShader = `
      varying vec2 vUv;
      uniform sampler2D texture1;
      uniform sampler2D texture2;
      uniform float dispFactor;
      uniform float intensity1;
      uniform float intensity2;
      uniform float angle1;
      uniform float angle2;

      vec2 rotate(vec2 v, float a) {
        float s = sin(a);
        float c = cos(a);
        mat2 m = mat2(c, -s, s, c);
        return m * v;
      }

      void main() {
        vec2 trianglePattern = mod(floor(vUv * 25.0), 2.0);
        float triangleDistortion = trianglePattern.x == trianglePattern.y ? 0.15 : -0.15;

        vec2 dispVec = vec2(triangleDistortion, triangleDistortion);
        vec2 distPos1 = vUv + rotate(dispVec, angle1) * intensity1 * dispFactor;
        vec2 distPos2 = vUv + rotate(dispVec, angle2) * intensity2 * (1.0 - dispFactor);

        gl_FragColor = mix(texture2D(texture1, distPos1), texture2D(texture2, distPos2), dispFactor);
      }
    `

    // Uniforms
    const uniforms = {
      texture1: { type: "t", value: texture1 },
      texture2: { type: "t", value: texture2 },
      dispFactor: { type: "f", value: 0.0 },
      intensity1: { type: "f", value: 0.2 },
      intensity2: { type: "f", value: 0.1 },
      angle1: { type: "f", value: Math.PI / 4 },
      angle2: { type: "f", value: -Math.PI / 4 }
    }

    // Create material and geometry
    const material = new THREE.ShaderMaterial({
      uniforms: uniforms,
      vertexShader: vertexShader,
      fragmentShader: fragmentShader,
      transparent: true,
      opacity: 1.0
    })

    const geometry = new THREE.PlaneGeometry(parent.offsetWidth, parent.offsetHeight)
    const mesh = new THREE.Mesh(geometry, material)

    scene.add(mesh)
    camera.position.z = 1

    // Render loop
    const render = function () {
      requestAnimationFrame(render)
      renderer.render(scene, camera)
    }
    render()

    // Mouse enter event
    const handleMouseEnter = () => {
      setIsHovering(true)
      gsap.to(uniforms.dispFactor, { duration: 1, value: 1 })
    }

    // Mouse leave event
    const handleMouseLeave = () => {
      setIsHovering(false)
      gsap.to(uniforms.dispFactor, { duration: 1, value: 0 })
    }

    parent.addEventListener("mouseenter", handleMouseEnter)
    parent.addEventListener("mouseleave", handleMouseLeave)

    // Cleanup function
    return () => {
      parent.removeEventListener("mouseenter", handleMouseEnter)
      parent.removeEventListener("mouseleave", handleMouseLeave)
      if (parent.contains(renderer.domElement)) {
        parent.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <footer ref={footerRef} className="relative z-10 text-white overflow-hidden min-h-screen w-full font-poppins">
      {/* Transitional gradient at the top */}
      <div className="absolute top-0 left-0 w-full h-32"></div>

      {/* Footer Content */}
      <div className="relative z-10 shadow-lg w-full min-h-screen p-4 md:p-8 lg:p-12 flex flex-col justify-between">
        {/* Footer Layout: Image Left Half, Content Right Half */}
        <div className="grid grid-cols-1 lg:grid-cols-2 w-full gap-0 max-w-6xl mx-auto mt-8 md:mt-16">
          {/* Left Half: Three.js Distortion Footer Image */}
          <div className="p-2 md:p-3 lg:p-4 flex justify-center items-center">
            <div
              ref={footerImageRef}
              className="footer-image-container relative"
              style={{
                opacity: 0,
                transform: 'translateY(100px)',
                width: '660px',
                height: '504px',
                maxWidth: '90vw',
                maxHeight: '60vh',
                boxShadow: '0px 10px 40px rgba(0, 0, 0, .4)',
                border: '5px solid transparent',
                overflow: 'hidden',
                transition: 'border 0.5s ease-in-out',
              }}
              id="footerHoverTarget"
            >
            </div>
          </div>

          {/* Right Half: All Content Columns in 2x2 Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
            {/* About Us Column */}
            <div className="p-2 md:p-3 lg:p-4">
              <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-left text-white">About Us</h3>
              <div className="flex flex-col gap-3 md:gap-4">
                <a href="mailto:hello@thesystem.bg" className="hover:text-gray-300 transition-all duration-500">
                  <span className="text-white flex gap-1 items-center text-sm md:text-base">
                    Email
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M3 9L9 3M9 3H5M9 3V7"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </span>
                  <span className="text-sm md:text-base block mt-1 text-white">hello@thesystem.bg</span>
                </a>
                <a className="hover:text-gray-300 transition-all duration-500" href="tel:+1234567890">
                  <span className="text-white flex gap-1 items-center text-sm md:text-base">
                    Phone
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M3 9L9 3M9 3H5M9 3V7"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </span>
                  <span className="text-sm md:text-base block mt-1 text-white">+1 (234) 567-8900</span>
                </a>
                <a
                  href="#"
                  className="hover:text-gray-300 transition-all duration-500"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="text-white flex gap-1 items-center text-sm md:text-base">
                    Address
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M3 9L9 3M9 3H5M9 3V7"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </span>
                  <span className="text-sm md:text-base block mt-1 text-white">
                    123 Business Ave, Tech City, TC 12345
                  </span>
                </a>
              </div>
            </div>

            {/* Links Column */}
            <div className="p-2 md:p-3 lg:p-4">
              <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-left text-white">Links</h3>
              <div className="flex flex-col gap-3 md:gap-4">
                <ul className="flex flex-col gap-2 md:gap-3">
                  <li>
                    <Link
                      className="hover:text-gray-300 transition-all duration-500 text-sm md:text-base text-white"
                      href="#services"
                    >
                      Services
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-gray-300 transition-all duration-500 text-sm md:text-base text-white"
                      href="#about"
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-gray-300 transition-all duration-500 text-sm md:text-base text-white"
                      href="#testimonials"
                    >
                      Testimonials
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-gray-300 transition-all duration-500 text-sm md:text-base text-white"
                      href="#contact"
                    >
                      Contact Us
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Social Media Column */}
            <div className="p-2 md:p-3 lg:p-4">
              <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-left text-white">Social Media</h3>
              <div className="flex flex-col gap-3 md:gap-4">
                <ul className="flex flex-col gap-2 md:gap-3">
                  <li>
                    <a
                      className="hover:text-gray-300 transition-all duration-500 text-sm md:text-base text-white"
                      target="_blank"
                      rel="noopener noreferrer"
                      href="#"
                    >
                      Facebook
                    </a>
                  </li>
                  <li>
                    <a
                      className="hover:text-gray-300 transition-all duration-500 text-sm md:text-base text-white"
                      target="_blank"
                      rel="noopener noreferrer"
                      href="#"
                    >
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a
                      className="hover:text-gray-300 transition-all duration-500 text-sm md:text-base text-white"
                      target="_blank"
                      rel="noopener noreferrer"
                      href="#"
                    >
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      className="hover:text-gray-300 transition-all duration-500 text-sm md:text-base text-white"
                      target="_blank"
                      rel="noopener noreferrer"
                      href="#"
                    >
                      Twitter
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Legal Column */}
            <div className="p-2 md:p-3 lg:p-4">
              <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-left text-white">Legal</h3>
              <div className="flex flex-col gap-3 md:gap-4">
                <ul className="flex flex-col gap-2 md:gap-3">
                  <li>
                    <Link
                      className="hover:text-gray-300 transition-all duration-500 text-sm md:text-base text-white"
                      href="#terms"
                    >
                      Terms of Use
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-gray-300 transition-all duration-500 text-sm md:text-base text-white"
                      href="#privacy"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-gray-300 transition-all duration-500 text-sm md:text-base text-white"
                      href="#cookies"
                    >
                      Cookie Policy
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}