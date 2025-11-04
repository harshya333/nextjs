"use client";
import { useEffect, useRef, useState } from "react";
import { Poppins } from "next/font/google";
import SKYShaderBackground from "./SKYShaderBackground";

const poppins = Poppins({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export default function TextAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const firstTextRef = useRef<HTMLDivElement>(null);
  const secondTextRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (!hasAnimated) {
            setHasAnimated(true);
          }
        } else {
          setIsVisible(false);
        }
      },
      {
        threshold: 0.3,
        rootMargin: "-100px 0px",
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, [hasAnimated]);

  const createDissolveChars = (text: string, delay: number = 0) => {
    return text.split("").map((char, index) => (
      <span
        key={index}
        className={`inline-block transition-all duration-1000 ease-out ${
          isVisible
            ? "opacity-100 blur-0 transform-none"
            : "opacity-0 blur-sm translate-y-4"
        }`}
        style={{
          transitionDelay: `${delay + index * 0.05}s`,
          transitionProperty: "opacity, filter, transform",
        }}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <div
      ref={containerRef}
      className={`relative h-screen bg-black text-white flex flex-col items-center justify-center gap-16 overflow-hidden ${poppins.className}`}
    >
      {/* 🔥 Background layer */}
      <div className="absolute inset-0 z-0">
        <SKYShaderBackground />
      </div>

      {/* First text block - "Technology That Works. Security That Protects." */}
      <div
        ref={firstTextRef}
        className="flex flex-col justify-center items-center text-6xl md:text-7xl lg:text-8xl z-20 font-bold text-center leading-tight"
      >
        <div className="mb-4">
          {createDissolveChars("Technology That Works.", 0)}
        </div>
        <div>
          {createDissolveChars("Security That Protects.", 0.5)}
        </div>
      </div>

      {/* Second text block - "Transforming Ideas into Secure IT Solutions." */}
      <div
        ref={secondTextRef}
        className="flex justify-center items-center text-4xl md:text-5xl lg:text-6xl z-20 font-medium text-center px-8"
      >
        <div>
          {createDissolveChars("Transforming Ideas into Secure IT Solutions.", 1.2)}
        </div>
      </div>

      <style jsx>{`
        .blur-sm {
          filter: blur(4px);
        }
        .blur-0 {
          filter: blur(0);
        }
      `}</style>
    </div>
  );
}