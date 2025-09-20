import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { FeaturedActivities } from "@/components/featured-activities"
import { AgeGroups } from "@/components/age-groups"
import { Testimonials } from "@/components/testimonials"
import { Resources } from "@/components/resources"
import { Newsletter } from "@/components/newsletter"
import { Footer } from "@/components/footer"
import { Booking } from "@/components/booking"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <FeaturedActivities />
        <AgeGroups />
        <Booking />
        <Testimonials />
        <Resources />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
