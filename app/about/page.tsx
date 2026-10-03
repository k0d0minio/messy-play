import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about-hero"
import { OurStory } from "@/components/our-story"
import { OurMission } from "@/components/our-mission"
import { MeetTheTeam } from "@/components/meet-the-team"
import { WhyMessyPlay } from "@/components/why-messy-play"
import { ContactCta } from "@/components/contact-cta"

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
        <ContactCta
          id="contact"
          title="Get in Touch"
          description="Have questions about messy play, or ready to book? Get in touch with Floriane to plan a birthday party, mobile session, pop-up event or drop-off package anywhere in the Lisboa Region."
        />
      </main>
      <Footer />
    </div>
  )
}
