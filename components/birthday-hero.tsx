import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CONTACT_PATH } from "@/lib/contact"

export function BirthdayHero() {
  return (
    <section className="relative py-20 px-4 bg-gradient-to-br from-primary/10 to-secondary/10">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6 text-balance">
          Let's Make a Mess at Your Next Party!
        </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto text-pretty">
            Whether it's a birthday party, nursery visit, or community event - kids love getting messy, and it's the
            perfect way to celebrate any special day!
          </p>
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto mb-8">
          <h2 className="text-2xl font-semibold text-primary mb-4">Perfect for Ages 1-6</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Our sensory messy play parties are designed for little ones, and yes - I handle all the mess! I bring
            everything straight to you, at your home or hired venue anywhere across the Lisboa Region.
          </p>
          <div className="grid md:grid-cols-2 gap-6 text-left">
            <div>
              <h3 className="font-semibold text-primary mb-2">Choose from:</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Slime Parties for Kids</li>
                <li>• Potion & Mud Kitchen Sensory Play</li>
                <li>• Messy Play Party Packages</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-2">We also offer:</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Custom Themes</li>
                <li>• Party Equipment Hire</li>
                <li>• Complete Setup & Cleanup</li>
              </ul>
            </div>
          </div>
        </div>
        <Button size="lg" className="text-lg px-8 py-6 w-full sm:w-auto" asChild>
          <Link href={CONTACT_PATH}>Book Your Party Today</Link>
        </Button>
      </div>
    </section>
  )
}
