"use client"
import { useState } from "react"
import HUDLoader from "@/components/hud-loader"
import MainWebsite from "@/components/main-website"

export default function Home() {
  const [showWebsite, setShowWebsite] = useState(false)

  const handleLoadingComplete = () => {
    setShowWebsite(true)
  }

  return (
    <div className="min-h-screen bg-black">
      {!showWebsite && (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center">
          <HUDLoader onLoadingComplete={handleLoadingComplete} />
        </div>
      )}
      {showWebsite && <MainWebsite />}
    </div>
  )
}
