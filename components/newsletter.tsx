import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail } from "lucide-react"

export function Newsletter() {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-foreground/10 rounded-full mb-4">
              <Mail className="h-8 w-8" />
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold text-balance">{"Get Weekly Activity Ideas"}</h2>
            <p className="text-xl text-primary-foreground/80 text-pretty max-w-2xl mx-auto">
              {
                "Join 25,000+ parents and educators who receive our weekly newsletter with new activities, safety tips, and developmental insights."
              }
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email address"
                className="bg-primary-foreground text-foreground border-primary-foreground/20 placeholder:text-muted-foreground"
              />
              <Button variant="secondary" className="px-6">
                {"Subscribe"}
              </Button>
            </div>
            <p className="text-sm text-primary-foreground/60 mt-3">
              {"Free forever. Unsubscribe anytime. No spam, we promise!"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-primary-foreground/20">
            <div className="text-center">
              <div className="text-2xl font-bold">{"Weekly"}</div>
              <div className="text-sm text-primary-foreground/80">{"New Activities"}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{"Expert"}</div>
              <div className="text-sm text-primary-foreground/80">{"Safety Tips"}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{"Free"}</div>
              <div className="text-sm text-primary-foreground/80">{"Resources"}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
