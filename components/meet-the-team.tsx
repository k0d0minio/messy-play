import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function MeetTheTeam() {
  const founder = {
    name: "Sarah Johnson",
    role: "Founder & Lead Educator",
    initials: "SJ",
    bio: "Early childhood educator with 10+ years experience in sensory play and child development. Sarah founded Let's Make a Mess with a vision to provide children with enriching, hands-on learning experiences that spark creativity and support developmental milestones. Her passion for messy play stems from witnessing firsthand how these activities transform children's confidence, motor skills, and love for learning.",
    color: "bg-emerald-500",
    qualifications: [
      "Bachelor's in Early Childhood Education",
      "Certified Sensory Play Specialist",
      "10+ Years Teaching Experience",
      "Mother of Two",
    ],
  }

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Meet the Founder</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              The passionate educator behind every messy adventure
            </p>
          </div>

          <Card className="p-8 md:p-12 hover:shadow-lg transition-shadow">
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
              <Avatar className={`w-32 h-32 md:w-40 md:h-40 flex-shrink-0 ${founder.color}`}>
                <AvatarFallback className="text-white text-4xl md:text-5xl font-bold">
                  {founder.initials}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 text-center md:text-left">
                <h3 className="font-bold text-2xl md:text-3xl mb-2 text-foreground">{founder.name}</h3>
                <p className="text-primary font-semibold text-lg mb-4">{founder.role}</p>
                <p className="text-muted-foreground leading-relaxed mb-6">{founder.bio}</p>

                <div className="space-y-2">
                  <p className="font-semibold text-foreground mb-3">Qualifications & Experience:</p>
                  <ul className="space-y-2">
                    {founder.qualifications.map((qual, index) => (
                      <li
                        key={index}
                        className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        <span>{qual}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
