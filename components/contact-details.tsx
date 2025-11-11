"use client"

import { useState } from "react"
import type React from "react"

import { Mail, Phone, MapPin, Clock, Send, Facebook, Instagram, MessageCircle, CheckCircle, Loader2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { useForm } from "react-hook-form"
import { FormType } from "@/lib/types"
import { toast } from "sonner"

interface ContactFormData {
  name: string
  email: string
  phone: string
  message: string
}

export function ContactDetails() {
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>()

  const onSubmit = async (data: ContactFormData) => {
    try {
      const response = await fetch('/api/forms/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          formType: FormType.CONTACT,
          data: data
        })
      })

      const result = await response.json()
      
      if (result.success) {
        setIsSuccess(true)
        toast.success("Message sent!", {
          description: "We'll get back to you soon.",
          duration: 4000,
        })
        reset()
        
        setTimeout(() => {
          setIsSuccess(false)
        }, 4000)
      } else {
        toast.error("Message failed", {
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
    <section id="contact" className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Get in Touch</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions about our messy play activities? We'd love to hear from you!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Email Us</h3>
                    <a href="mailto:hello@letsmakeamess.com" className="text-primary hover:underline">
                      hello@letsmakeamess.com
                    </a>
                    <p className="text-sm text-muted-foreground mt-1">We typically respond within 24 hours</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Call Us</h3>
                    <a href="tel:+61412345678" className="text-primary hover:underline">
                      +61 412 345 678
                    </a>
                    <p className="text-sm text-muted-foreground mt-1">Mon-Fri: 9am - 5pm AEST</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Visit Us</h3>
                    <p className="text-foreground">
                      123 Creative Lane
                      <br />
                      Melbourne, VIC 3000
                      <br />
                      Australia
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Opening Hours</h3>
                    <div className="space-y-1 text-sm">
                      <p>
                        <span className="font-medium">Monday - Friday:</span> 9:00am - 5:00pm
                      </p>
                      <p>
                        <span className="font-medium">Saturday:</span> 10:00am - 3:00pm
                      </p>
                      <p>
                        <span className="font-medium">Sunday:</span> Closed
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Social Media */}
            <div className="pt-4">
              <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a
                  href="mailto:hello@letsmakeamess.com?subject=Facebook%20Page"
                  className="bg-primary/10 hover:bg-primary/20 p-3 rounded-full transition-colors"
                  title="Contact us for our Facebook page"
                >
                  <Facebook className="h-6 w-6 text-primary" />
                </a>
                <a
                  href="mailto:hello@letsmakeamess.com?subject=Instagram%20Account"
                  className="bg-primary/10 hover:bg-primary/20 p-3 rounded-full transition-colors"
                  title="Contact us for our Instagram account"
                >
                  <Instagram className="h-6 w-6 text-primary" />
                </a>
                <a
                  href="https://wa.me/61412345678"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary/10 hover:bg-primary/20 p-3 rounded-full transition-colors"
                  title="Message us on WhatsApp"
                >
                  <MessageCircle className="h-6 w-6 text-primary" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="border-2 border-primary/20">
            <CardContent className="p-6">
              <h3 className="font-semibold text-xl mb-4">Send Us a Message</h3>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Your Name *
                  </label>
                  <Input
                    id="name"
                    type="text"
                    {...register("name", { required: "Name is required" })}
                    placeholder="Enter your name"
                    className="w-full"
                    disabled={isSubmitting}
                  />
                  {errors.name && (
                    <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="h-4 w-4" />
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email Address *
                  </label>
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
                    className="w-full"
                    disabled={isSubmitting}
                  />
                  {errors.email && (
                    <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="h-4 w-4" />
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">
                    Phone Number
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    {...register("phone")}
                    placeholder="+61 412 345 678"
                    className="w-full"
                    disabled={isSubmitting}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Your Message *
                  </label>
                  <Textarea
                    id="message"
                    {...register("message", { required: "Message is required" })}
                    placeholder="Tell us about your inquiry..."
                    className="w-full min-h-[120px]"
                    disabled={isSubmitting}
                  />
                  {errors.message && (
                    <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="h-4 w-4" />
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {isSuccess && (
                  <div className="p-3 bg-green-50 border border-green-200 rounded-md">
                    <p className="text-sm text-green-700 flex items-center gap-2">
                      <CheckCircle className="h-4 w-4" />
                      Message sent successfully! We'll get back to you soon.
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
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : isSuccess ? (
                    <>
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}