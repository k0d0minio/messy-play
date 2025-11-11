import { Card } from "@/components/ui/card"
import { Brain, Hand, Smile, Users2, Palette, Lightbulb } from "lucide-react"

export function WhyMessyPlay() {
  const benefits = [
    {
      icon: Brain,
      title: "Cognitive Development",
      description: "Enhances problem-solving skills, critical thinking, and understanding of cause and effect",
    },
    {
      icon: Hand,
      title: "Fine Motor Skills",
      description: "Strengthens hand-eye coordination and prepares little hands for writing and self-care tasks",
    },
    {
      icon: Smile,
      title: "Emotional Growth",
      description: "Builds confidence, reduces anxiety, and provides healthy outlets for self-expression",
    },
    {
      icon: Users2,
      title: "Social Skills",
      description: "Encourages sharing, cooperation, and communication with peers in a fun environment",
    },
    {
      icon: Palette,
      title: "Creativity & Imagination",
      description: "Sparks creative thinking and allows children to explore their artistic side freely",
    },
    {
      icon: Lightbulb,
      title: "Sensory Exploration",
      description: "Stimulates all five senses, crucial for brain development and learning",
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Discovering Messy Play: A Wonderful Adventure for Your Baby
            </h2>
            <div className="max-w-4xl mx-auto space-y-6 text-left">
              <div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">What is messy play?</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Messy play is exactly what it sounds like – fun, exploratory activities that might get a little (or a
                  lot!) messy. Think finger painting, playing with cooked pasta, squishing playdough, or splashing in
                  water. It's about giving your baby the freedom to touch, squeeze, pour, and explore different textures
                  and materials without worrying about staying clean.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">Why is messy play so valuable for babies?</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Messy play is actually one of the most beneficial activities for your baby's development. Through
                  these hands-on experiences, babies develop their fine motor skills as they grasp, pinch, and manipulate
                  different materials. Their sensory system gets rich input from various textures, temperatures, and
                  consistencies, which helps build important neural pathways in their developing brain. Beyond the
                  physical benefits, messy play encourages creativity, problem-solving, and independent exploration. When
                  your baby discovers that squeezing a sponge makes water come out, or that mixing colors creates something
                  entirely new, they're learning cause and effect in the most natural way possible.
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-2 text-foreground">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
