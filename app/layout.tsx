import type React from "react"
import type { Metadata, Viewport } from "next"
import { Poppins } from "next/font/google"
import "./globals.css"

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap", // Added font display swap for better performance
})

export const metadata: Metadata = {
  title: "The System - IT Solutions & Infrastructure",
  description:
    "Powering the Future of Technology with innovative IT solutions, hardware infrastructure, security systems, and comprehensive support services.",
  keywords: "IT solutions, hardware infrastructure, security systems, CCTV, automation, cloud services, enterprise IT",
  generator: "v0.app",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#8c95e1",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${poppins.variable} antialiased dark`}>
      <body className="font-poppins bg-black text-white min-h-screen">{children}</body>
    </html>
  )
}
