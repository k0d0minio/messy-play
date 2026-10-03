import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Video, ArrowLeft, Play, Clock } from "lucide-react"
import { CONTACT_PATH } from "@/lib/contact"

const videoCategories = [
  {
    category: "Getting Started",
    videos: [
      {
        title: "Introduction to Messy Play",
        description: "Learn the basics and benefits of messy play for child development",
        duration: "8:45",
        level: "Beginner",
      },
      {
        title: "Setting Up Your Messy Play Space",
        description: "Tips for creating the perfect indoor and outdoor play areas",
        duration: "12:30",
        level: "Beginner",
      },
      {
        title: "Essential Materials & Tools",
        description: "What you need to get started with messy play activities",
        duration: "10:15",
        level: "Beginner",
      },
    ],
  },
  {
    category: "Activity Demonstrations",
    videos: [
      {
        title: "Sensory Bins for Babies",
        description: "Safe sensory exploration activities for 6-12 months",
        duration: "15:20",
        level: "All Levels",
      },
      {
        title: "Paint Play Techniques",
        description: "Creative painting activities with minimal mess",
        duration: "18:45",
        level: "Intermediate",
      },
      {
        title: "Water Play Adventures",
        description: "Fun water-based activities for hot summer days",
        duration: "14:30",
        level: "All Levels",
      },
      {
        title: "Edible Messy Play",
        description: "Safe, taste-friendly activities for little ones",
        duration: "16:00",
        level: "Beginner",
      },
    ],
  },
  {
    category: "Expert Tips",
    videos: [
      {
        title: "Managing the Mess",
        description: "Cleanup strategies and organization tips from experts",
        duration: "11:20",
        level: "All Levels",
      },
      {
        title: "Encouraging Reluctant Players",
        description: "How to help children who are hesitant about messy play",
        duration: "13:45",
        level: "Intermediate",
      },
      {
        title: "Adapting Activities for Different Ages",
        description: "Making one activity work for multiple age groups",
        duration: "9:30",
        level: "Advanced",
      },
    ],
  },
  {
    category: "Safety & Supervision",
    videos: [
      {
        title: "Safety Guidelines Overview",
        description: "Essential safety practices for worry-free messy play",
        duration: "10:00",
        level: "Beginner",
      },
      {
        title: "Identifying Choking Hazards",
        description: "What to watch for and how to prevent choking incidents",
        duration: "8:15",
        level: "All Levels",
      },
    ],
  },
]

export default function VideoTutorialsPage() {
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
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-purple-50 text-purple-600 mb-4">
              <Video className="h-10 w-10" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">Video Tutorials</h1>
            <p className="text-lg sm:text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Video demonstrations and practical tips for messy play at home, to watch at your own pace.
            </p>
          </div>

          <Card className="bg-primary/5 border-primary/20 mb-12">
            <CardHeader>
              <CardTitle className="text-2xl">Video Library Access</CardTitle>
              <CardDescription className="text-base">
                Get in touch to ask about access to the video tutorials.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button size="lg" className="w-full sm:w-auto" asChild>
                <Link href={CONTACT_PATH}>Get in Touch</Link>
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-12">
            {videoCategories.map((category) => (
              <div key={category.category}>
                <h2 className="text-2xl sm:text-3xl font-bold mb-6">{category.category}</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {category.videos.map((video) => (
                    <Card key={video.title} className="hover:shadow-lg transition-shadow group">
                      <CardHeader>
                        <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg mb-4 flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/10 transition-colors">
                          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Play className="h-8 w-8 text-primary-foreground ml-1" />
                          </div>
                        </div>
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="secondary">{video.level}</Badge>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>{video.duration}</span>
                          </div>
                        </div>
                        <CardTitle className="text-xl">{video.title}</CardTitle>
                        <CardDescription className="text-base leading-relaxed">{video.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Button variant="outline" className="w-full bg-transparent" asChild>
                          <Link href={CONTACT_PATH}>
                            <Play className="mr-2 h-4 w-4" />
                            Contact for Access
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
