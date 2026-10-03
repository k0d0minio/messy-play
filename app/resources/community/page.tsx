import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, ArrowLeft, MessageCircle, Heart, Share2, Calendar, CheckCircle2 } from "lucide-react"
import { CONTACT_PATH } from "@/lib/contact"

const communityFeatures = [
  {
    icon: MessageCircle,
    title: "Discussion Forums",
    description: "Connect with other parents, share experiences, and ask questions",
  },
  {
    icon: Heart,
    title: "Support Network",
    description: "Get encouragement and advice from experienced parents and educators",
  },
  {
    icon: Share2,
    title: "Share Your Success",
    description: "Post photos and stories of your messy play adventures",
  },
  {
    icon: Calendar,
    title: "Virtual Events",
    description: "Join live Q&A sessions, workshops, and playdates",
  },
]

const benefits = [
  "Expert moderators and educators",
  "Monthly challenges and activities",
  "Exclusive member-only content",
  "Private Facebook group access",
  "Weekly newsletter with tips",
]

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button variant="ghost" className="mb-8" asChild>
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>

        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-orange-50 text-orange-600 mb-4">
              <Users className="h-10 w-10" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">Parent Community</h1>
            <p className="text-lg sm:text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Join other parents in the Lisboa Region who are embracing messy play. Share experiences, get support,
              and learn from Floriane and fellow parents.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {communityFeatures.map((feature) => {
              const IconComponent = feature.icon
              return (
                <Card key={feature.title} className="text-center">
                  <CardHeader>
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mx-auto mb-3">
                      <IconComponent className="h-7 w-7" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                    <CardDescription className="leading-relaxed">{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              )
            })}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold mb-6">Community Benefits</h2>
              <div className="space-y-3">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <Card className="bg-primary/5 border-primary/20 h-fit">
              <CardHeader>
                <CardTitle className="text-2xl">Join the Community</CardTitle>
                <CardDescription className="text-base">
                  Get in touch and Floriane will add you to the community. Free to join.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="lg" className="w-full" asChild>
                  <Link href={CONTACT_PATH}>
                    <Users className="mr-2 h-5 w-5" />
                    Get in Touch to Join
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
