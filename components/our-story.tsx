import { Card } from "@/components/ui/card"
import { Sparkles, Heart, Users } from "lucide-react"

export function OurStory() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">Our Story</h2>

          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Messy Play Magic was born from a simple observation: children learn best when they're having fun, and
              parents deserve moments to breathe. As a parent myself, I understood the challenge of wanting to provide
              enriching experiences for children while managing the chaos of daily life.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              What started as small playgroups in my backyard has grown into a passionate team dedicated to bringing
              joy, creativity, and developmental benefits to children aged 6 months to 5 years. We believe that messy
              play isn't just about getting dirty—it's about exploration, discovery, and building confidence through
              hands-on experiences.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Today, we serve families, daycare centers, and organizations throughout the community, creating memorable
              experiences that children talk about for weeks and parents appreciate for the peace of mind and quality
              time they gain.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 text-center border-2 hover:border-primary transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2 text-foreground">Founded 2020</h3>
              <p className="text-muted-foreground">Started with a passion for child development</p>
            </Card>

            <Card className="p-6 text-center border-2 hover:border-primary transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2 text-foreground">500+ Families</h3>
              <p className="text-muted-foreground">Served with love and dedication</p>
            </Card>

            <Card className="p-6 text-center border-2 hover:border-primary transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2 text-foreground">Expert Team</h3>
              <p className="text-muted-foreground">Trained in early childhood development</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
