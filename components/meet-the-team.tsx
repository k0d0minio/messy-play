import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function MeetTheTeam() {
  const founder = {
    name: "Floriane",
    role: "Messy Play Facilitator & Founder",
    initials: "FP",
    bio: "I'm Floriane, and I started Happy Mess Makers because I believe every baby deserves the chance to explore, discover, and yes – make a wonderful mess! After building a successful career in Event Management throughout Europe, I discovered my passion for working with children and supporting their development through play. I hold BAFA certification (French certification to work with children) and a Masters in permanent education, which informs my approach to creating developmentally-appropriate messy play experiences. My background in events ensures every session is thoughtfully organized, while my educational training ensures each activity supports children's natural development through natural, organic materials.",
    color: "bg-emerald-500",
    qualifications: [
      "BAFA Certification (French certification to work with children)",
      "Masters in Permanent Education",
      "Event Management Experience (Europe)",
      "Specialized in Age-Appropriate Activities",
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
