import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Users, ArrowLeft, MessageCircle, Heart, Share2, Calendar, CheckCircle2 } from "lucide-react"
import Link from "next/link"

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

const recentTopics = [
  {
    title: "First time trying paint with my 18-month-old",
    author: "Sarah M.",
    replies: 24,
    likes: 45,
  },
  {
    title: "Best outdoor messy play ideas for summer?",
    author: "Jennifer K.",
    replies: 38,
    likes: 62,
  },
  {
    title: "How to handle cleanup with multiple kids",
    author: "Michael R.",
    replies: 19,
    likes: 31,
  },
  {
    title: "Sensory play for children with autism",
    author: "Lisa T.",
    replies: 42,
    likes: 78,
  },
]

const benefits = [
  "24/7 access to supportive community",
  "Expert moderators and educators",
  "Monthly challenges and activities",
  "Exclusive member-only content",
  "Private Facebook group access",
  "Weekly newsletter with tips",
]

export default function CommunityPage() {
  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/#resources">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Resources
          </Button>
        </Link>

        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-orange-50 text-orange-600 mb-4">
              <Users className="h-10 w-10" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-balance">Parent Community</h1>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Join thousands of parents who are embracing messy play. Share experiences, get support, and learn from our
              expert team and fellow parents.
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-6 mb-16">
            {communityFeatures.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <Card key={index} className="text-center">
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

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            <div>
              <h2 className="text-2xl font-bold mb-6">Community Benefits</h2>
              <div className="space-y-3 mb-8">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-lg">{benefit}</span>
                  </div>
                ))}
              </div>

              <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                <CardHeader>
                  <CardTitle>Join 5,000+ Parents</CardTitle>
                  <CardDescription>Our community is growing every day with parents just like you</CardDescription>
                </CardHeader>
              </Card>
            </div>

            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle className="text-2xl">Join the Community</CardTitle>
                <CardDescription className="text-base">
                  Create your free account to start connecting with other parents
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Your Name</Label>
                    <Input id="name" placeholder="Enter your name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="your@email.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">Tell us about yourself (optional)</Label>
                    <Textarea
                      id="bio"
                      placeholder="Share a bit about your family and why you're interested in messy play..."
                      rows={4}
                    />
                  </div>
                  <Button type="submit" className="w-full" size="lg">
                    <Users className="mr-2 h-5 w-5" />
                    Join Community
                  </Button>
                  <p className="text-sm text-muted-foreground text-center">Free to join. No credit card required.</p>
                </form>
              </CardContent>
            </Card>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-8">Recent Community Topics</h2>
            <div className="space-y-4">
              {recentTopics.map((topic, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">{topic.title}</CardTitle>
                        <CardDescription>Started by {topic.author}</CardDescription>
                      </div>
                      <div className="flex gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MessageCircle className="h-4 w-4" />
                          <span>{topic.replies}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Heart className="h-4 w-4" />
                          <span>{topic.likes}</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button size="lg" variant="outline">
                View All Topics
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
