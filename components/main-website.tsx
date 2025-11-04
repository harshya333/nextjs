import HeroSection from "@/components/hero-section"
import Navbar from "@/components/navbar"
import VerticalCards from "@/components/vertical-cards"
import TextAnimation from "@/components/TextAnimation"
import OurMissionSection from "@/components/our-mission-section"
import OurVisionSection from "@/components/our-vision-section"
import MissionVisionSection from "@/components/mission-vision-section"
import ContactUs from "@/components/contact-us"
import VideoSection from "@/components/video-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <section id="home" className="relative -mt-1 z-30">
        <HeroSection />
      </section>

      <section id="video" className="relative z-20">
        <VideoSection />
      </section>

      <section id="services">
        <VerticalCards />
      </section>

      <section id="textanimation">
        <TextAnimation />
      </section>

      <section id="about">
        <OurMissionSection />
        <OurVisionSection />
      </section>
      <section id="trust-service">
        {" "}
        {/* Updated section id to reflect new content */}
        <MissionVisionSection />
      </section>
      <section id="contact">
        <ContactUs />
      </section>
      <Footer />
    </main>
  )
}
