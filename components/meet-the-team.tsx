import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function MeetTheTeam() {
  const team = [
    {
      name: "Sarah Johnson",
      role: "Founder & Lead Educator",
      initials: "SJ",
      bio: "Early childhood educator with 10+ years experience. Passionate about sensory play and child development.",
      color: "bg-emerald-500",
    },
    {
      name: "Emma Williams",
      role: "Creative Director",
      initials: "EW",
      bio: "Art therapist specializing in creative expression for young children. Designs all our unique activities.",
      color: "bg-amber-500",
    },
    {
      name: "Michael Chen",
      role: "Operations Manager",
      initials: "MC",
      bio: "Ensures every event runs smoothly. Father of three who understands the importance of stress-free experiences.",
      color: "bg-blue-500",
    },
    {
      name: "Lisa Martinez",
      role: "Senior Facilitator",
      initials: "LM",
      bio: "Montessori-trained educator who brings warmth and expertise to every session. Kids absolutely adore her!",
      color: "bg-pink-500",
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Meet Our Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Our passionate team of educators and facilitators who make the magic happen
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <Avatar className={`w-24 h-24 mx-auto mb-4 ${member.color}`}>
                  <AvatarFallback className="text-white text-2xl font-bold">{member.initials}</AvatarFallback>
                </Avatar>
                <h3 className="font-bold text-xl mb-1 text-foreground">{member.name}</h3>
                <p className="text-primary font-medium mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
