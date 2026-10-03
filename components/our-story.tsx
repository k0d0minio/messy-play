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
              At Happy Mess Makers, we create safe, engaging messy play experiences for children aged 6 months to 5 years
              and their parents. Each session is thoughtfully planned with age-appropriate activities that maximize
              developmental benefits while minimizing stress for parents.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I'm Floriane, and I started Happy Mess Makers because I believe every baby deserves the chance to explore,
              discover, and yes – make a wonderful mess! After a fruitful career in Event Management throughout Europe,
              I discovered my passion for working with children and supporting their development through play. This
              journey led me to pursue BAFA certification (French certification to work with children) and a Masters in
              permanent education, where I deepened my understanding of how children learn and grow.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Our sessions provide all the materials, setup, and cleanup, so you can focus entirely on enjoying this
              special time with your little one. Drawing on my event management experience and educational background, I
              now bring messy play experiences directly to families across the Lisboa Region. I believe that messy play
              isn't just about getting dirty—it's about exploration, discovery, and building confidence through
              hands-on experiences with natural, organic materials that support developmental milestones.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Through mobile services, pop-up events, and drop-off packages, I create memorable sensory experiences
              designed specifically for different age groups, ensuring each activity supports your child's unique
              developmental stage while giving parents the gift of worry-free play time.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 text-center border-2 hover:border-primary transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2 text-foreground">BAFA Certified</h3>
              <p className="text-muted-foreground">French certification to work with children</p>
            </Card>

            <Card className="p-6 text-center border-2 hover:border-primary transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2 text-foreground">Masters Qualified</h3>
              <p className="text-muted-foreground">Masters in permanent education</p>
            </Card>

            <Card className="p-6 text-center border-2 hover:border-primary transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2 text-foreground">Lisboa Region</h3>
              <p className="text-muted-foreground">Mobile and pop-up services</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
