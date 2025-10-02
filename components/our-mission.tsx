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
                To provide safe, engaging, and developmentally appropriate messy play experiences that foster
                creativity, learning, and joy while supporting busy families
              </p>
            </Card>

            <Card className="p-6 text-center border-2">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-3 text-foreground">Safety First</h3>
              <p className="text-muted-foreground leading-relaxed">
                All materials are non-toxic, age-appropriate, and carefully selected. Our team is trained in child
                safety and first aid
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

          <Card className="p-8 bg-primary/5 border-2 border-primary/20">
            <h3 className="font-bold text-2xl mb-4 text-center text-foreground">Our Promise to You</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start">
                <span className="text-primary mr-2 mt-1">✓</span>
                <span>Professional, caring staff who genuinely love working with children</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2 mt-1">✓</span>
                <span>Age-appropriate activities tailored to developmental stages</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2 mt-1">✓</span>
                <span>Complete setup and cleanup—you just enjoy the moment</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2 mt-1">✓</span>
                <span>Flexible scheduling to fit your busy lifestyle</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2 mt-1">✓</span>
                <span>Memorable experiences that children and parents both love</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </section>
  )
}
