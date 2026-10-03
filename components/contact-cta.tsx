import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CONTACT_PATH } from "@/lib/contact"

interface ContactCtaProps {
  id?: string
  title?: string
  description?: string
  buttonLabel?: string
  // Optional navigational link shown beside the contact button (e.g. party packages).
  secondary?: { label: string; href: string }
}

// The one closing call to action used across the site. Every booking or enquiry path
// ends on the contact page, so the wording here is the wording everywhere.
export function ContactCta({
  id,
  title = "Ready to Get Messy?",
  description = "Get in touch with Floriane to book a birthday party, mobile session, pop-up event or drop-off package anywhere in the Lisboa Region.",
  buttonLabel = "Get in Touch",
  secondary,
}: ContactCtaProps) {
  return (
    <section id={id} className="py-16 bg-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-bold text-balance">{title}</h2>
          <p className="text-lg text-muted-foreground text-pretty">{description}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link href={CONTACT_PATH}>{buttonLabel}</Link>
            </Button>
            {secondary && (
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent" asChild>
                <Link href={secondary.href}>{secondary.label}</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
