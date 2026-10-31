import { Clock, Users } from "lucide-react"

// Copy here is a short placeholder carried over from the v0 draft. Ages, durations and
// levels are the client's to confirm: change them only on Floriane's word (AGENTS.md).
const activities = [
  {
    title: "Natural sensory bins",
    ages: "12–24 months",
    description: "Rice, pasta and natural textures to scoop, pour and explore.",
    duration: "20–30 mins",
    level: "Easy",
  },
  {
    title: "Natural edible paints",
    ages: "6–12 months",
    description: "Paints made from food, so the youngest can taste as they play.",
    duration: "15–25 mins",
    level: "Easy",
  },
  {
    title: "Organic mud kitchen",
    ages: "2–5 years",
    description: "Outdoor cooking with mud, leaves and natural materials.",
    duration: "45–60 mins",
    level: "Medium",
  },
  {
    title: "Natural material exploration",
    ages: "18 months–4 years",
    description: "Cause-and-effect discovery with natural materials.",
    duration: "30–40 mins",
    level: "Medium",
  },
]

export function Activities() {
  return (
    <section id="activities" className="py-16 sm:py-20 bg-muted/40 scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10 sm:mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">
            Popular <span className="text-primary">activities</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            A taste of what a session can include. Every one uses natural materials.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((activity) => (
            <div key={activity.title} className="rounded-2xl border border-border bg-background p-6 flex flex-col gap-4">
              <span className="self-start rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                {activity.ages}
              </span>
              <h3 className="text-xl font-bold">{activity.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">{activity.description}</p>
              <div className="flex items-center justify-between text-sm text-muted-foreground pt-2 border-t border-border">
                <span className="flex items-center gap-1.5">
                  <Clock className="size-4" />
                  {activity.duration}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="size-4" />
                  {activity.level}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
