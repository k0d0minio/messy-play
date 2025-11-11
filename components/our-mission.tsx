import { Card } from "@/components/ui/card"
import { Target, Shield, Sparkles } from "lucide-react"

export function OurMission() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">Our Mission & Values</h2>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="p-6 text-center border-2">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-3 text-foreground">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide developmentally-focused messy play experiences using natural, organic materials that support
                children's growth milestones while creating joyful, memorable sensory experiences for families in the Lisboa Region
              </p>
            </Card>

            <Card className="p-6 text-center border-2">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-3 text-foreground">Safety First</h3>
              <p className="text-muted-foreground leading-relaxed">
                All materials are natural, organic, non-toxic, and age-appropriate. Every activity is carefully designed
                for your child's developmental stage with safety as the top priority
              </p>
            </Card>

            <Card className="p-6 text-center border-2">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-3 text-foreground">Joy & Learning</h3>
              <p className="text-muted-foreground leading-relaxed">
                We believe learning should be fun! Every activity is designed to spark curiosity and create lasting
                positive memories
              </p>
            </Card>
          </div>

          <Card className="p-8 bg-primary/5 border-2 border-primary/20 mb-8">
            <h3 className="font-bold text-2xl mb-4 text-center text-foreground">What to Expect</h3>
            <p className="text-lg text-muted-foreground text-center mb-6 leading-relaxed">
              Small group sessions in a relaxed environment where mess is celebrated, development is supported, and
              parents connect with others navigating this beautiful, chaotic stage of life.
            </p>
          </Card>

          <Card className="p-8 bg-primary/5 border-2 border-primary/20">
            <h3 className="font-bold text-2xl mb-4 text-center text-foreground">Our Promise to You</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start">
                <span className="text-primary mr-2 mt-1">✓</span>
                <span>Age-specific activities designed to support developmental outcomes</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2 mt-1">✓</span>
                <span>Natural, organic materials in every activity</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2 mt-1">✓</span>
                <span>Mobile service, pop-up events, and drop-off packages available</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2 mt-1">✓</span>
                <span>Complete setup and cleanup—you just enjoy the moment</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2 mt-1">✓</span>
                <span>Engaging, hands-on activities that spark creativity and joy</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </section>
  )
}
