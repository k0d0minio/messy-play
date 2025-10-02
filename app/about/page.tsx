import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about-hero"
import { OurStory } from "@/components/our-story"
import { OurMission } from "@/components/our-mission"
import { MeetTheTeam } from "@/components/meet-the-team"
import { WhyMessyPlay } from "@/components/why-messy-play"
import { ContactDetails } from "@/components/contact-details"
import { Newsletter } from "@/components/newsletter"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <AboutHero />
        <OurStory />
        <WhyMessyPlay />
        <OurMission />
        <MeetTheTeam />
        <ContactDetails />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
