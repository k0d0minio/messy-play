"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Download, ArrowLeft, CheckCircle2, Printer } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CONTACT_PATH } from "@/lib/contact"

const checklistsData = {
  "baby-messy-play-safety-6-12-months": {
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
  "toddler-safety-checklist-1-3-years": {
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
  "preschool-safety-guide-3-5-years": {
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
  "material-safety-guide": {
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
  "allergy-sensitivity-checklist": {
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
  "cleanup-hygiene-checklist": {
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
}

export default function ChecklistDetailPage({ params }: { params: { slug: string } }) {
  const checklist = checklistsData[params.slug as keyof typeof checklistsData]

  if (!checklist) {
    notFound()
  }

  const downloadChecklist = () => {
    const content = `${checklist.title}\n${checklist.description}\n\n${checklist.items.map((item, i) => `${i + 1}. ${item}`).join("\n")}\n\n© Happy Mess Makers - Safety First!`
    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${params.slug}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const printChecklist = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button variant="ghost" className="mb-8" asChild>
          <Link href="/resources/safety-checklists">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to All Checklists
          </Link>
        </Button>

        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-50 text-green-600 mb-4">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">{checklist.title}</h1>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">{checklist.description}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button onClick={downloadChecklist} size="lg">
              <Download className="mr-2 h-5 w-5" />
              Download Checklist
            </Button>
            <Button onClick={printChecklist} variant="outline" size="lg">
              <Printer className="mr-2 h-5 w-5" />
              Print Checklist
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Safety Checklist Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {checklist.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <Checkbox id={`item-${index}`} className="mt-1" />
                    <label htmlFor={`item-${index}`} className="text-base leading-relaxed cursor-pointer flex-1">
                      {item}
                    </label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 text-center">
            <p className="text-muted-foreground mb-4">Need help implementing these safety measures?</p>
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link href={CONTACT_PATH}>Get in Touch</Link>
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
