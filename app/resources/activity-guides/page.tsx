import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { BookOpen, Download, ArrowLeft, CheckCircle2 } from "lucide-react"
import Link from "next/link"

const guides = [
  {
    title: "Sensory Play Starter Pack",
    description: "10 easy sensory activities perfect for beginners",
    ageRange: "6 months - 2 years",
    pages: 15,
  },
  {
    title: "Paint & Color Exploration",
    description: "Creative painting activities with minimal cleanup",
    ageRange: "18 months - 5 years",
    pages: 20,
  },
  {
    title: "Water Play Adventures",
    description: "Fun water-based activities for hot days",
    ageRange: "12 months - 5 years",
    pages: 18,
  },
  {
    title: "Nature & Outdoor Messy Play",
    description: "Connect with nature through hands-on exploration",
    ageRange: "2 - 5 years",
    pages: 22,
  },
  {
    title: "Edible Messy Play",
    description: "Safe, taste-friendly activities for little ones",
    ageRange: "6 months - 3 years",
    pages: 12,
  },
  {
    title: "Seasonal Activities Collection",
    description: "Year-round themed messy play ideas",
    ageRange: "All ages",
    pages: 30,
  },
]

const benefits = [
  "Step-by-step photo instructions",
  "Materials list with alternatives",
  "Learning objectives for each activity",
  "Safety tips and supervision guidelines",
  "Cleanup strategies and tips",
  "Adaptation ideas for different ages",
]

export default function ActivityGuidesPage() {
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
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-50 text-blue-600 mb-4">
              <BookOpen className="h-10 w-10" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-balance">Free Activity Guides</h1>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Download our comprehensive activity guides with step-by-step instructions, safety tips, and learning
              objectives for every age group.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            <div>
              <h2 className="text-2xl font-bold mb-6">What's Included in Each Guide</h2>
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle className="text-2xl">Download All Guides</CardTitle>
                <CardDescription className="text-base">
                  Enter your email to receive instant access to all our activity guides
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
                  <Button type="submit" className="w-full" size="lg">
                    <Download className="mr-2 h-5 w-5" />
                    Download All Guides
                  </Button>
                  <p className="text-sm text-muted-foreground text-center">
                    We respect your privacy. Unsubscribe anytime.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-8 text-center">Available Activity Guides</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {guides.map((guide, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-xl">{guide.title}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">{guide.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span className="font-medium">Age Range:</span>
                      <span>{guide.ageRange}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span className="font-medium">Pages:</span>
                      <span>{guide.pages}</span>
                    </div>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Download className="mr-2 h-4 w-4" />
                      Download Guide
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
