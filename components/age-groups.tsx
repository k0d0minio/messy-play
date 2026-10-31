import { Baby, Smile, Zap, Rocket, type LucideIcon } from "lucide-react"

// Copy here is a short placeholder carried over from the v0 draft. Age-suitability claims
// are the client's: change wording only on Floriane's word (AGENTS.md).
const ageGroups: {
  title: string
  subtitle: string
  description: string
  icon: LucideIcon
  activities: string[]
  // One paint colour from the logo per card: icon disc and bullet dots.
  tint: string
  dot: string
}[] = [
  {
    title: "6–12 months",
    subtitle: "Sensory explorers",
    description: "First messy play: taste-friendly natural materials to touch, squeeze and explore.",
    icon: Baby,
    activities: ["Edible finger paints", "Textured materials", "Water play", "Soft sensory objects"],
    tint: "bg-brand-yellow/30",
    dot: "bg-brand-yellow",
  },
  {
    title: "12–24 months",
    subtitle: "Curious investigators",
    description: "Hands-on play that teaches cause and effect and builds fine motor skills.",
    icon: Smile,
    activities: ["Sensory bins", "Stacking materials", "Natural material art", "Nature exploration"],
    tint: "bg-brand-green/35",
    dot: "bg-brand-green",
  },
  {
    title: "2–3 years",
    subtitle: "Creative builders",
    description: "Imaginative play that grows creativity, language and problem-solving.",
    icon: Zap,
    activities: ["Natural playdough", "Mud kitchen", "Building materials", "Story-based sensory play"],
    tint: "bg-brand-coral/25",
    dot: "bg-brand-coral",
  },
  {
    title: "3–5 years",
    subtitle: "Little scientists",
    description: "Bigger challenges with natural materials: early science, maths and teamwork.",
    icon: Rocket,
    activities: ["Nature science experiments", "Garden projects", "Material challenges", "Group play"],
    tint: "bg-brand-sky/45",
    dot: "bg-brand-blue",
  },
]

export function AgeGroups() {
  return (
    <section id="ages" className="py-16 sm:py-20 scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10 sm:mb-14">
          <h2 className="text-3xl lg:text-4xl text-balance">
            Play for <span className="text-brand-coral">every age</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Each session is planned around the age of the children taking part.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ageGroups.map((group) => {
            const Icon = group.icon
            return (
              <div key={group.title} className="rounded-3xl border border-border bg-card p-6 flex flex-col gap-5 shadow-sm">
                <div className="text-center space-y-3">
                  <div className={`inline-flex items-center justify-center size-14 rounded-full text-brand-navy ${group.tint}`}>
                    <Icon className="size-7" />
                  </div>
                  <div>
                    <h3 className="text-xl">{group.title}</h3>
                    <p className="text-sm font-bold text-brand-blue">{group.subtitle}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{group.description}</p>
                <ul className="space-y-1.5 text-sm font-semibold">
                  {group.activities.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className={`size-2 rounded-full shrink-0 ${group.dot}`} />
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
