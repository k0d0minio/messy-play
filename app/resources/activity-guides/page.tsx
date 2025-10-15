"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { BookOpen, Download, ArrowLeft, CheckCircle2, CheckCircle, Loader2, AlertCircle } from "lucide-react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { FormType } from "@/lib/types"
import { toast } from "sonner"

interface ActivityGuidesFormData {
  name: string
  email: string
}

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
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ActivityGuidesFormData>()

  const onSubmit = async (data: ActivityGuidesFormData) => {
    try {
      const response = await fetch('/api/forms/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          formType: FormType.ACTIVITY_GUIDES,
          data: data
        })
      })

      const result = await response.json()
      
      if (result.success) {
        setIsSuccess(true)
        toast.success("Activity guides sent!", {
          description: "Check your email for download links.",
          duration: 4000,
        })
        reset()
        
        setTimeout(() => {
          setIsSuccess(false)
        }, 4000)
      } else {
        toast.error("Download failed", {
          description: result.message || "Please check your email and try again.",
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

  const downloadGuide = (guide: typeof guides[0]) => {
    const content = `${guide.title}\n${guide.description}\n\nAge Range: ${guide.ageRange}\nPages: ${guide.pages}\n\n© Messy Play Activities - Expert-Approved Activities!`
    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${guide.title.replace(/[^a-z0-9]/gi, "-").toLowerCase()}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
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
                  
                  {isSuccess && (
                    <div className="p-3 bg-green-50 border border-green-200 rounded-md">
                      <p className="text-sm text-green-700 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4" />
                        Successfully submitted! Check your email for download links.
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
                        Preparing Guides...
                      </>
                    ) : isSuccess ? (
                      <>
                        <CheckCircle className="mr-2 h-5 w-5" />
                        Guides Sent!
                      </>
                    ) : (
                      <>
                        <Download className="mr-2 h-5 w-5" />
                        Download All Guides
                      </>
                    )}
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
                    <Button 
                      variant="outline" 
                      className="w-full bg-transparent"
                      onClick={() => downloadGuide(guide)}
                    >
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
