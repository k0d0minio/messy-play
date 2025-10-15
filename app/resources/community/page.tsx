"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Users, ArrowLeft, MessageCircle, Heart, Share2, Calendar, CheckCircle2, CheckCircle, Loader2, AlertCircle } from "lucide-react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { FormType } from "@/lib/types"
import { toast } from "sonner"

interface CommunityFormData {
  name: string
  email: string
  bio: string
}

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
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<CommunityFormData>()

  const onSubmit = async (data: CommunityFormData) => {
    try {
      const response = await fetch('/api/forms/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          formType: FormType.COMMUNITY,
          data: data
        })
      })

      const result = await response.json()
      
      if (result.success) {
        setIsSuccess(true)
        toast.success("Welcome to our community!", {
          description: "You'll receive an invitation email shortly.",
          duration: 4000,
        })
        reset()
        
        setTimeout(() => {
          setIsSuccess(false)
        }, 4000)
      } else {
        toast.error("Join failed", {
          description: result.message || "Please try again.",
          duration: 5000,
        })
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      toast.error("Connection error", {
        description: "Please check your internet connection and try again.",
        duration: 5000,
      })
    }
  }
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
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Your Name</Label>
                    <Input 
                      id="name" 
                      {...register("name", { required: "Name is required" })}
                      placeholder="Enter your name"
                      disabled={isSubmitting}
                    />
                    {errors.name && (
                      <p className="text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      {...register("email", { 
                        required: "Email is required",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Please enter a valid email address"
                        }
                      })}
                      placeholder="your@email.com"
                      disabled={isSubmitting}
                    />
                    {errors.email && (
                      <p className="text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">Tell us about yourself (optional)</Label>
                    <Textarea
                      id="bio"
                      {...register("bio")}
                      placeholder="Share a bit about your family and why you're interested in messy play..."
                      rows={4}
                      disabled={isSubmitting}
                    />
                  </div>
                  
                  {isSuccess && (
                    <div className="p-3 bg-green-50 border border-green-200 rounded-md">
                      <p className="text-sm text-green-700 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4" />
                        Successfully joined! Check your email for invitation.
                      </p>
                    </div>
                  )}
                  
                  <Button 
                    type="submit" 
                    className={`w-full transition-all duration-200 ${
                      isSuccess ? 'bg-green-500 hover:bg-green-600' : ''
                    }`}
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Joining...
                      </>
                    ) : isSuccess ? (
                      <>
                        <CheckCircle className="mr-2 h-5 w-5" />
                        Joined!
                      </>
                    ) : (
                      <>
                        <Users className="mr-2 h-5 w-5" />
                        Join Community
                      </>
                    )}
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
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => alert("Community forum coming soon! Join our mailing list to be notified.")}
              >
                View All Topics
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
