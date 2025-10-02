import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BirthdayHero } from "@/components/birthday-hero"
import { PartyPackages } from "@/components/party-packages"
import { PartyAddOns } from "@/components/party-add-ons"
import { PartyBooking } from "@/components/party-booking"

export default function BirthdayPartiesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <BirthdayHero />
        <PartyPackages />
        <PartyAddOns />
        <PartyBooking />
      </main>
      <Footer />
    </div>
  )
}
