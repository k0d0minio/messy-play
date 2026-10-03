import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"
import { CONTACT_PATH } from "@/lib/contact"

export function Hero() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                <Sparkles className="h-4 w-4" />
                {"Safe • Educational • Incredibly Fun"}
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight">
                {"Unlock Your Child's Creative Potential "}
                <span className="text-primary">{"Through Messy Play"}</span>
              </h1>
              <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
                {
                  "Discover safe, educational, and incredibly fun messy play activities designed by Floriane for children aged 6 months to 5 years. Watch your little ones learn, grow, and explore through hands-on sensory experiences in the Lisboa Region."
                }
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg px-8 py-6" asChild>
                <a href="#activities">
                  {"Explore Activities"}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent" asChild>
                <Link href={CONTACT_PATH}>{"Book Now"}</Link>
              </Button>
            </div>

            <div className="bg-primary/5 rounded-xl p-4 border border-primary/20">
              <p className="text-sm text-muted-foreground mb-2">Planning a birthday party?</p>
              <Button
                variant="outline"
                size="sm"
                className="text-primary border-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                asChild
              >
                <Link href="/birthday-parties">View Birthday Party Packages</Link>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-8 border-t border-border">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-primary">{"Mobile"}</div>
                <div className="text-sm text-muted-foreground">{"Service"}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-primary">{"Natural"}</div>
                <div className="text-sm text-muted-foreground">{"Materials"}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-primary">{"Fun"}</div>
                <div className="text-sm text-muted-foreground">{"Activities"}</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 p-8">
              <img
                src="/happy-child-enjoying-messy-play-with-colorful-pain.jpg"
                alt="Happy child enjoying messy play with colorful paints"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
            <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground p-4 rounded-full shadow-lg">
              <Sparkles className="h-8 w-8" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
