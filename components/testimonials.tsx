import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Mom of 2",
    content:
      "These activities have been a game-changer for our family! My 18-month-old daughter absolutely loves the sensory bins, and I love that they're educational too.",
    rating: 5,
    image: "/happy-mother-smiling--professional-headshot.jpg",
  },
  {
    name: "Emily Chen",
    role: "Daycare Director",
    content:
      "As an early childhood educator, I appreciate how well-researched and developmentally appropriate these activities are. The kids are always engaged!",
    rating: 5,
    image: "/placeholder-xfmw9.png",
  },
  {
    name: "Michael Rodriguez",
    role: "Dad of 3",
    content:
      "Finally found activities that keep all three of my kids (ages 1, 3, and 5) entertained at the same time. The cleanup tips are a lifesaver too!",
    rating: 5,
    image: "/placeholder-vr59q.png",
  },
  {
    name: "Lisa Thompson",
    role: "Grandmother",
    content:
      "I was nervous about messy play at first, but these activities are so well-planned and safe. My grandkids ask for them every visit!",
    rating: 5,
    image: "/kind-grandmother-smiling--warm-family-photo.jpg",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-balance">
            {"What "}
            <span className="text-primary">{"Families Say"}</span>
          </h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
            {"Join thousands of happy families who have discovered the joy of expert-guided messy play activities."}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">"{testimonial.content}"</p>
                <div className="flex items-center gap-3 pt-2">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium text-sm">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
