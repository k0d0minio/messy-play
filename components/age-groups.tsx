import { Baby, Smile, Zap, Rocket, type LucideIcon } from "lucide-react"

// Copy here is a short placeholder carried over from the v0 draft. Age-suitability claims
// are the client's: change wording only on Floriane's word (AGENTS.md).
const ageGroups: {
  title: string
  subtitle: string
  description: string
  icon: LucideIcon
  activities: string[]
  color: string
}[] = [
  {
    title: "6–12 months",
    subtitle: "Sensory explorers",
    description: "First messy play: taste-friendly natural materials to touch, squeeze and explore.",
    icon: Baby,
    activities: ["Edible finger paints", "Textured materials", "Water play", "Soft sensory objects"],
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "12–24 months",
    subtitle: "Curious investigators",
    description: "Hands-on play that teaches cause and effect and builds fine motor skills.",
    icon: Smile,
    activities: ["Sensory bins", "Stacking materials", "Natural material art", "Nature exploration"],
    color: "bg-green-50 text-green-600",
  },
  {
    title: "2–3 years",
    subtitle: "Creative builders",
    description: "Imaginative play that grows creativity, language and problem-solving.",
    icon: Zap,
    activities: ["Natural playdough", "Mud kitchen", "Building materials", "Story-based sensory play"],
    color: "bg-orange-50 text-orange-600",
  },
  {
    title: "3–5 years",
    subtitle: "Little scientists",
    description: "Bigger challenges with natural materials: early science, maths and teamwork.",
    icon: Rocket,
    activities: ["Nature science experiments", "Garden projects", "Material challenges", "Group play"],
    color: "bg-purple-50 text-purple-600",
  },
]

export function AgeGroups() {
  return (
    <section id="ages" className="py-16 sm:py-20 scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10 sm:mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">
            Play for <span className="text-primary">every age</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Each session is planned around the age of the children taking part.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ageGroups.map((group) => {
            const Icon = group.icon
            return (
              <div key={group.title} className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-5">
                <div className="text-center space-y-3">
                  <div className={`inline-flex items-center justify-center size-14 rounded-full ${group.color}`}>
                    <Icon className="size-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{group.title}</h3>
                    <p className="text-sm font-medium text-primary">{group.subtitle}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{group.description}</p>
                <ul className="space-y-1.5 text-sm">
                  {group.activities.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
