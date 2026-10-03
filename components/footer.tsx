import { Heart } from "lucide-react"
import Link from "next/link"
import { CONTACT, CONTACT_PATH } from "@/lib/contact"

const activityLinks = [
  { href: "/activities/6-12-months", label: "6-12 Months" },
  { href: "/activities/12-24-months", label: "12-24 Months" },
  { href: "/activities/2-3-years", label: "2-3 Years" },
  { href: "/activities/3-5-years", label: "3-5 Years" },
]

export function Footer() {
  return (
    <footer className="bg-muted/30 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          <div className="space-y-4 sm:col-span-2 md:col-span-1">
            <h3 className="text-2xl font-bold text-primary">{"Happy Mess Makers"}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {
                "Messy play experiences across the Lisboa Region. Mobile services, pop-up events, and drop-off packages with developmentally-focused activities using natural, organic materials."
              }
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">{"Activities"}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {activityLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-block py-1 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">{"Contact"}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href={CONTACT_PATH} className="inline-block py-1 hover:text-primary transition-colors">
                  {"Get in touch"}
                </Link>
              </li>
              <li>
                <a href={CONTACT.phoneHref} className="inline-block py-1 hover:text-primary transition-colors">
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="pt-1">{"Lisboa Region"}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
            {"Made with "}
            <Heart className="h-4 w-4 text-red-500 fill-current" />
            {" for little explorers and their families"}
          </p>
        </div>
      </div>
    </footer>
  )
}
