import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { CONTACT_PATH } from "@/lib/contact"

export function PartyPackages() {
  const packages = [
    {
      name: "THE MUD",
      price: "€200",
      description: "Mud Kitchen Potion Station",
      maxChildren: "8 children",
      ageRange: "2-6 years",
      inclusions: [
        "All Materials",
        "Set up, Pack down & Clean up",
        "Free future Messy Play voucher for Birthday Child",
      ],
      note: "Hosting not required for this package",
      color: "bg-amber-100 border-amber-200",
    },
    {
      name: "THE SLIME",
      price: "€300",
      description: "Slime Station Workshop",
      maxChildren: "15 children",
      ageRange: "3-12 years",
      inclusions: [
        "All Materials",
        "Set up, Pack down & Clean up",
        "1 hour of hosted Slime workshop",
        "Free future Messy Play voucher for Birthday Child",
      ],
      note: "Our Slime is non-toxic and Borax free",
      color: "bg-green-100 border-green-200",
    },
    {
      name: "THE LITTLE MESS",
      price: "€350",
      description: "4 Messy/Sensory Stations",
      maxChildren: "15 children",
      ageRange: "1-6 years",
      stations: ["2 Large Tuff Trays", "1 Messy Tub", "Painting Station or Easel"],
      inclusions: [
        "All Materials",
        "Set up, Pack down & Clean up",
        "Free future Messy Play voucher for Birthday Child",
      ],
      color: "bg-blue-100 border-blue-200",
    },
    {
      name: "THE BIG MESS",
      price: "€450",
      description: "6 Messy/Sensory Stations",
      maxChildren: "20 children",
      ageRange: "1-6 years",
      stations: ["3 Large Tuff Trays", "1 Messy Tub", "Painting Station or Easel", "1 Water Play Tray"],
      inclusions: [
        "All Materials",
        "Set up, Pack down & Clean up",
        "Free future Messy Play voucher for Birthday Child",
      ],
      color: "bg-purple-100 border-purple-200",
    },
  ]

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Choose Your Party Package</h2>
          <div className="bg-secondary/20 rounded-xl p-6 max-w-4xl mx-auto">
            <h3 className="text-xl font-semibold text-primary mb-3">Two Service Options:</h3>
            <div className="grid md:grid-cols-2 gap-4 text-left">
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-primary">Hosted 1hr Play</h4>
                <p className="text-muted-foreground">We run the fun for you!</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-primary">Set up and Collect</h4>
                <p className="text-muted-foreground">We deliver, set up, then collect later</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {packages.map((pkg, index) => (
            <Card key={index} className={`${pkg.color} border-2 hover:shadow-lg transition-shadow`}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-2xl font-bold text-primary">{pkg.name}</CardTitle>
                  <Badge variant="secondary" className="text-xl font-bold px-3 py-1">
                    {pkg.price}
                  </Badge>
                </div>
                <p className="text-lg font-medium text-muted-foreground">{pkg.description}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2 sm:gap-4">
                  <Badge variant="outline">Max {pkg.maxChildren}</Badge>
                  <Badge variant="outline">Ages {pkg.ageRange}</Badge>
                </div>

                {pkg.stations && (
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Could include:</h4>
                    <ul className="space-y-1 text-muted-foreground">
                      {pkg.stations.map((station, i) => (
                        <li key={i}>• {station}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <h4 className="font-semibold text-primary mb-2">We provide:</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    {pkg.inclusions.map((inclusion, i) => (
                      <li key={i}>• {inclusion}</li>
                    ))}
                  </ul>
                </div>

                {pkg.note && (
                  <p className="text-sm text-muted-foreground italic bg-white/50 p-2 rounded">*{pkg.note}</p>
                )}

                <Button className="w-full mt-4" asChild>
                  <Link href={CONTACT_PATH}>Book {pkg.name}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-primary/10 rounded-xl p-6 text-center">
          <h3 className="text-xl font-semibold text-primary mb-2">Custom Packages Available!</h3>
          <p className="text-muted-foreground mb-4">
            All parties can be customised to suit the birthday child's interests & party theme! If you have something
            else in mind, let us know and we can create a custom package.
          </p>
          <div className="space-y-2 mb-4">
            <p className="text-sm font-semibold text-primary">Service Options:</p>
            <div className="grid md:grid-cols-2 gap-3 text-sm text-muted-foreground">
              <div className="bg-white/50 rounded p-2">
                <strong>Hosted 1hr Play:</strong> We run the fun for you with guided activities
              </div>
              <div className="bg-white/50 rounded p-2">
                <strong>Set up and Collect:</strong> We deliver, set up, then collect later - you supervise
              </div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            €100 non-refundable deposit required upon booking • 10% Sunday surcharge • Travel fees may apply
          </p>
        </div>
      </div>
    </section>
  )
}
