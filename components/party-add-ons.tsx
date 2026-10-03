import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CONTACT_PATH } from "@/lib/contact"

export function PartyAddOns() {
  return (
    <section className="py-20 px-4 bg-secondary/10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-12">Why Not Add?</h2>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-white border-2 border-primary/20 hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">Party Favours</CardTitle>
              <p className="text-muted-foreground">Fun, sensory take-home gifts for little guests!</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-primary mb-2">Each party bag starts with:</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• 1x 'Mess' Party Bag</li>
                  <li>• 1x Tube of Potion Fizz</li>
                  <li>• 1x Tube of Coloured Sensory Rice</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-primary mb-2">Make it your own - add:</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Play-Doh</li>
                  <li>• Wooden Spoons</li>
                  <li>• Bee or Flower Spoons</li>
                  <li>• Other Sensory Tools</li>
                </ul>
              </div>

              <p className="text-sm text-muted-foreground italic">Customize to suit your theme, budget, and style!</p>

              <Button className="w-full" asChild>
                <Link href={CONTACT_PATH}>Add Party Favours</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white border-2 border-primary/20 hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">Equipment Hire</CardTitle>
              <p className="text-muted-foreground">You can hire any of the equipment you can see!</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-primary mb-2">Available for hire:</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Picnic Tables</li>
                  <li>• Tuff Trays</li>
                  <li>• Mud Sink</li>
                  <li>• Water Play Equipment</li>
                  <li>• Painting Easels</li>
                  <li>• And much more!</li>
                </ul>
              </div>

              <div className="bg-secondary/20 rounded-lg p-4">
                <p className="text-sm text-muted-foreground text-center">Get in touch for tailored hire pricing</p>
              </div>

              <Button className="w-full" asChild>
                <Link href={CONTACT_PATH}>Enquire About Equipment Hire</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
