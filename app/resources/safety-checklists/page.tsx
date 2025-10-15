"use client"

import { useState } from "react"
import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Download, ArrowLeft, CheckCircle2, AlertTriangle, CheckCircle, Loader2, AlertCircle } from "lucide-react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { FormType } from "@/lib/types"
import { toast } from "sonner"

interface SafetyChecklistFormData {
  name: string
  email: string
}

const checklistsData = [
  {
    title: "Baby Messy Play Safety (6-12 months)",
    description: "Essential safety guidelines for introducing messy play to babies",
    items: [
      "Always supervise baby within arm's reach during messy play",
      "Use only non-toxic, edible materials (yogurt, mashed fruits, cooked pasta)",
      "Ensure all materials are age-appropriate with no choking hazards",
      "Check temperature of materials - lukewarm is safest",
      "Keep play sessions short (10-15 minutes) to prevent overstimulation",
      "Have clean water and towels ready for immediate cleanup",
      "Remove jewelry and watches that could scratch baby",
      "Ensure play area is free from sharp edges and hard surfaces",
      "Use a high chair or secure seating with proper support",
      "Never leave baby unattended, even for a moment",
      "Check for allergies before introducing new materials",
      "Keep materials away from eyes, nose, and ears",
      "Have a plan for quick cleanup if baby becomes distressed",
      "Ensure room temperature is comfortable (not too cold when wet)",
      "Keep phone nearby for emergencies but avoid distractions",
    ],
  },
  {
    title: "Toddler Safety Checklist (1-3 years)",
    description: "Age-appropriate safety measures for active toddlers",
    items: [
      "Maintain constant visual supervision during all messy play",
      "Use washable, non-toxic materials clearly labeled as child-safe",
      "Create boundaries with plastic sheets or designated play zones",
      "Remove small objects that could be choking hazards",
      "Ensure adequate ventilation in play area",
      "Keep cleaning supplies out of reach but readily accessible to adults",
      "Dress children in old clothes or smocks",
      "Check floor surfaces are non-slip when wet",
      "Have first aid kit nearby and easily accessible",
      "Set clear rules about not eating non-food materials",
      "Monitor for signs of allergic reactions or skin irritation",
      "Keep play away from electrical outlets and cords",
      "Ensure adequate lighting to spot hazards",
      "Have backup supervision if managing multiple children",
      "Keep pets away from play area during activities",
      "Establish cleanup routines and boundaries",
      "Check materials are fresh and uncontaminated",
      "Avoid materials with strong fragrances or dyes",
      "Keep emergency contacts visible and accessible",
      "Document any incidents or reactions for future reference",
    ],
  },
  {
    title: "Preschool Safety Guide (3-5 years)",
    description: "Safety protocols for more independent play",
    items: [
      "Supervise but allow appropriate independence",
      "Teach children to identify safe vs unsafe materials",
      "Establish clear play area boundaries",
      "Review safety rules before each session",
      "Ensure proper hand washing before and after play",
      "Check all materials are age-appropriate and non-toxic",
      "Monitor for appropriate use of tools (brushes, scoops)",
      "Keep scissors and sharp tools under adult control",
      "Ensure adequate space between children to prevent collisions",
      "Have cleanup supplies readily available",
      "Monitor for signs of fatigue or overstimulation",
      "Establish signals for stopping play immediately if needed",
      "Keep play area free from tripping hazards",
      "Ensure children understand not to throw materials",
      "Monitor sharing and turn-taking to prevent conflicts",
      "Check for proper ventilation with stronger-smelling materials",
      "Have children wear protective eyewear for splashing activities",
      "Keep water play shallow and supervised",
    ],
  },
  {
    title: "Material Safety Guide",
    description: "Complete list of safe materials and what to avoid",
    items: [
      "SAFE: Plain flour, cornstarch, rice, pasta, oats",
      "SAFE: Water-based paints labeled non-toxic",
      "SAFE: Natural food coloring, fruit and vegetable purees",
      "SAFE: Shaving cream (foam, not gel) - check ingredients",
      "SAFE: Cooked and cooled pasta, rice, beans",
      "SAFE: Sand (play sand, not construction sand)",
      "SAFE: Water, ice, snow",
      "SAFE: Paper, cardboard, tissue paper",
      "SAFE: Natural materials: leaves, pinecones, flowers",
      "AVOID: Small beads, buttons, or choking hazards",
      "AVOID: Toxic plants or materials from unknown sources",
      "AVOID: Materials with strong chemical smells",
      "AVOID: Anything with small parts for children under 3",
      "AVOID: Raw eggs (salmonella risk)",
      "AVOID: Materials past expiration dates",
      "AVOID: Glitter (eye hazard, microplastics)",
      "AVOID: Essential oils (can irritate skin)",
      "AVOID: Scented materials for children with sensitivities",
      "CHECK: All materials for allergen warnings",
      "CHECK: Product labels for age recommendations",
      "CHECK: Materials are washable and won't stain permanently",
      "CHECK: Temperature of materials before use",
      "CHECK: Containers have no sharp edges",
      "STORE: All materials in sealed, labeled containers",
      "STORE: Keep materials in cool, dry place away from children",
    ],
  },
  {
    title: "Allergy & Sensitivity Checklist",
    description: "Identify and avoid common allergens in messy play",
    items: [
      "Obtain written allergy information from all parents",
      "Keep updated allergy list visible in play area",
      "Know location of EpiPens and how to use them",
      "Avoid common allergens: wheat, dairy, eggs, nuts, soy",
      "Use alternatives: rice flour, oat flour, coconut milk",
      "Check all product labels for allergen warnings",
      "Be aware of cross-contamination risks",
      "Have separate materials for children with allergies",
      "Know signs of allergic reactions: rash, swelling, difficulty breathing",
      "Have emergency action plan posted and practiced",
      "Keep antihistamine available (with parent permission)",
      "Monitor for skin sensitivities and reactions",
    ],
  },
  {
    title: "Cleanup & Hygiene Checklist",
    description: "Proper cleanup procedures and hygiene practices",
    items: [
      "Wash hands thoroughly before and after play",
      "Use warm water and soap for at least 20 seconds",
      "Have wet wipes available for quick cleanups",
      "Clean surfaces with child-safe disinfectant",
      "Wash all tools and containers after each use",
      "Dispose of single-use materials properly",
      "Check children's clothing for materials before they leave play area",
      "Clean floors immediately to prevent slips",
      "Ventilate area after cleanup",
      "Store materials properly to prevent contamination",
    ],
  },
]

const safetyTopics = [
  {
    title: "Supervision Guidelines",
    description: "Age-appropriate supervision ratios and what to watch for",
  },
  {
    title: "Choking Hazards",
    description: "Identifying and preventing choking risks in messy play",
  },
  {
    title: "Skin Safety",
    description: "Protecting sensitive skin and recognizing reactions",
  },
  {
    title: "Environmental Safety",
    description: "Creating a safe play space indoors and outdoors",
  },
  {
    title: "Material Storage",
    description: "Proper storage and handling of messy play materials",
  },
  {
    title: "Emergency Procedures",
    description: "What to do if something goes wrong",
  },
]

export default function SafetyChecklistsPage() {
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<SafetyChecklistFormData>()

  const onSubmit = async (data: SafetyChecklistFormData) => {
    try {
      const response = await fetch('/api/forms/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          formType: FormType.SAFETY_CHECKLIST,
          data: data
        })
      })

      const result = await response.json()
      
      if (result.success) {
        setIsSuccess(true)
        toast.success("Safety checklists sent!", {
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

  const downloadChecklist = (checklist: (typeof checklistsData)[0]) => {
    const content = `${checklist.title}\n${checklist.description}\n\n${checklist.items.map((item, i) => `${i + 1}. ${item}`).join("\n")}\n\n© Messy Play Activities - Safety First!`
    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${checklist.title.replace(/[^a-z0-9]/gi, "-").toLowerCase()}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const downloadAllChecklists = (e: React.FormEvent) => {
    e.preventDefault()
    const allContent = checklistsData
      .map(
        (checklist) =>
          `${"=".repeat(60)}\n${checklist.title}\n${checklist.description}\n${"=".repeat(60)}\n\n${checklist.items.map((item, i) => `${i + 1}. ${item}`).join("\n")}\n\n`,
      )
      .join("\n")

    const fullContent = `COMPLETE MESSY PLAY SAFETY CHECKLIST COLLECTION\n\n${allContent}\n© Messy Play Activities - Safety First!\nFor more resources, visit our website.`

    const blob = new Blob([fullContent], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "complete-safety-checklists.txt"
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
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-50 text-green-600 mb-4">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-balance">Safety Checklists</h1>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Comprehensive safety guidelines and age-appropriate material lists for worry-free messy play experiences.
            </p>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6 mb-12 flex items-start gap-4">
            <AlertTriangle className="h-6 w-6 text-orange-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-lg mb-2 text-orange-900">Safety First</h3>
              <p className="text-orange-800 leading-relaxed">
                While messy play is incredibly beneficial for child development, safety should always be your top
                priority. Our checklists help you create a safe environment where children can explore freely while
                minimizing risks.
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            <div>
              <h2 className="text-2xl font-bold mb-6">Safety Topics Covered</h2>
              <div className="space-y-4">
                {safetyTopics.map((topic, index) => (
                  <Card key={index}>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">{topic.title}</CardTitle>
                      <CardDescription>{topic.description}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="bg-primary/5 border-primary/20 h-fit">
              <CardHeader>
                <CardTitle className="text-2xl">Download All Checklists</CardTitle>
                <CardDescription className="text-base">
                  Get instant access to our complete safety checklist collection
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
                        Preparing Checklists...
                      </>
                    ) : isSuccess ? (
                      <>
                        <CheckCircle className="mr-2 h-5 w-5" />
                        Checklists Sent!
                      </>
                    ) : (
                      <>
                        <Download className="mr-2 h-5 w-5" />
                        Download All Checklists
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
            <h2 className="text-3xl font-bold mb-8 text-center">Available Safety Checklists</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {checklistsData.map((checklist, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-xl">{checklist.title}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">{checklist.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span className="font-medium">Checklist Items:</span>
                      <span>{checklist.items.length}</span>
                    </div>
                    <Button
                      variant="outline"
                      className="w-full bg-transparent"
                      onClick={() => downloadChecklist(checklist)}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download Checklist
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
