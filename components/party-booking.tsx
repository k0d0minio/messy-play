"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useForm, Controller } from "react-hook-form"
import { FormType } from "@/lib/types"
import { CheckCircle, Loader2, AlertCircle } from "lucide-react"
import { toast } from "sonner"

interface PartyBookingFormData {
  parentName: string
  phone: string
  email: string
  childName: string
  childAge: string
  partyDate: string
  guestCount: string
  package: string
  location: string
  theme: string
  additionalInfo: string
}

export function PartyBooking() {
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<PartyBookingFormData>()

  const onSubmit = async (data: PartyBookingFormData) => {
    try {
      const response = await fetch('/api/forms/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          formType: FormType.PARTY_BOOKING,
          data: data
        })
      })

      const result = await response.json()
      
      if (result.success) {
        setIsSuccess(true)
        toast.success("Party enquiry sent!", {
          description: "We'll contact you within 24 hours to confirm your booking.",
          duration: 4000,
        })
        reset()
        
        setTimeout(() => {
          setIsSuccess(false)
        }, 4000)
      } else {
        toast.error("Enquiry failed", {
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
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Enquire Below to Book Your Party Package</h2>
          <p className="text-lg text-muted-foreground">
            Let's create an unforgettable messy play experience for your little one!
          </p>
        </div>

        <Card className="bg-white border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl text-primary text-center">Party Booking Form</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="parent-name">Parent/Guardian Name *</Label>
                  <Input 
                    id="parent-name" 
                    {...register("parentName", { required: "Parent name is required" })}
                    placeholder="Your full name"
                    disabled={isSubmitting}
                  />
                  {errors.parentName && (
                    <p className="text-sm text-red-500">{errors.parentName.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input 
                    id="phone" 
                    type="tel" 
                    {...register("phone", { 
                      required: "Phone number is required",
                      pattern: {
                        value: /^[\+]?[0-9\s\-\(\)]{10,}$/,
                        message: "Please enter a valid phone number"
                      }
                    })}
                    placeholder="Your phone number"
                    disabled={isSubmitting}
                  />
                  {errors.phone && (
                    <p className="text-sm text-red-500">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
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
                  placeholder="your.email@example.com"
                  disabled={isSubmitting}
                />
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email.message}</p>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="child-name">Birthday Child's Name</Label>
                  <Input 
                    id="child-name" 
                    {...register("childName")}
                    placeholder="Child's name"
                    disabled={isSubmitting}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="child-age">Child's Age</Label>
                  <Controller
                    name="childAge"
                    control={control}
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} value={field.value}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select age" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 year old</SelectItem>
                          <SelectItem value="2">2 years old</SelectItem>
                          <SelectItem value="3">3 years old</SelectItem>
                          <SelectItem value="4">4 years old</SelectItem>
                          <SelectItem value="5">5 years old</SelectItem>
                          <SelectItem value="6">6 years old</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="party-date">Preferred Party Date</Label>
                  <Input 
                    id="party-date" 
                    type="date" 
                    {...register("partyDate")}
                    disabled={isSubmitting}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guest-count">Number of Children</Label>
                  <Controller
                    name="guestCount"
                    control={control}
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} value={field.value}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select number" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1-5">1-5 children</SelectItem>
                          <SelectItem value="6-10">6-10 children</SelectItem>
                          <SelectItem value="11-15">11-15 children</SelectItem>
                          <SelectItem value="16-20">16-20 children</SelectItem>
                          <SelectItem value="20+">20+ children</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="package">Preferred Package *</Label>
                <Controller
                  name="package"
                  control={control}
                  rules={{ required: "Please select a package" }}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a package" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mud">THE MUD - $200</SelectItem>
                        <SelectItem value="slime">THE SLIME - $300</SelectItem>
                        <SelectItem value="little-mess">THE LITTLE MESS - $350</SelectItem>
                        <SelectItem value="big-mess">THE BIG MESS - $450</SelectItem>
                        <SelectItem value="custom">Custom Package</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.package && (
                  <p className="text-sm text-red-500">{errors.package.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Party Location/Address</Label>
                <Input 
                  id="location" 
                  {...register("location")}
                  placeholder="Where will the party be held?"
                  disabled={isSubmitting}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="theme">Party Theme (Optional)</Label>
                <Input 
                  id="theme" 
                  {...register("theme")}
                  placeholder="Any specific theme or interests?"
                  disabled={isSubmitting}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="additional-info">Additional Information</Label>
                <Textarea
                  id="additional-info"
                  {...register("additionalInfo")}
                  placeholder="Any special requests, dietary requirements, or other details we should know?"
                  rows={4}
                  disabled={isSubmitting}
                />
              </div>

              <div className="bg-primary/10 rounded-lg p-4">
                <h4 className="font-semibold text-primary mb-2">Booking Terms:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• $100 non-refundable deposit required to secure your date</li>
                  <li>• Remaining balance due on the day of the event</li>
                  <li>• 10% Sunday surcharge applies</li>
                  <li>• Travel fees may apply depending on location</li>
                </ul>
              </div>

              {isSuccess && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-700 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4" />
                    Party enquiry sent successfully! We'll contact you within 24 hours.
                  </p>
                </div>
              )}

              <Button 
                type="submit" 
                size="lg" 
                className={`w-full text-lg py-6 transition-all duration-200 ${
                  isSuccess ? 'bg-green-500 hover:bg-green-600' : ''
                }`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Sending Enquiry...
                  </>
                ) : isSuccess ? (
                  <>
                    <CheckCircle className="mr-2 h-5 w-5" />
                    Enquiry Sent!
                  </>
                ) : (
                  "Send Enquiry & Book Party"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
