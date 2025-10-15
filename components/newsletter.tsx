"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, CheckCircle, Loader2, AlertCircle } from "lucide-react"
import { useForm } from "react-hook-form"
import { FormType } from "@/lib/types"
import { toast } from "sonner"

interface NewsletterFormData {
  email: string
}

export function Newsletter() {
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<NewsletterFormData>()

  const onSubmit = async (data: NewsletterFormData) => {
    try {
      const response = await fetch('/api/forms/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          formType: FormType.NEWSLETTER,
          data: data
        })
      })

      const result = await response.json()
      
      if (result.success) {
        setIsSuccess(true)
        toast.success("Welcome to our newsletter!", {
          description: "You'll receive our weekly activity ideas soon.",
          duration: 4000,
        })
        reset()
        
        setTimeout(() => {
          setIsSuccess(false)
        }, 4000)
      } else {
        toast.error("Subscription failed", {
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

  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-foreground/10 rounded-full mb-4">
              <Mail className="h-8 w-8" />
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold text-balance">{"Get Weekly Activity Ideas"}</h2>
            <p className="text-xl text-primary-foreground/80 text-pretty max-w-2xl mx-auto">
              {
                "Join 25,000+ parents and educators who receive our weekly newsletter with new activities, safety tips, and developmental insights."
              }
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
              <div className="flex gap-2">
                <div className="flex-1">
                  <Input
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Please enter a valid email address",
                      },
                    })}
                    type="email"
                    placeholder="your.email@example.com"
                    className="bg-primary-foreground text-foreground border-primary-foreground/20 placeholder:text-muted-foreground"
                    disabled={isSubmitting}
                  />
                  {errors.email && (
                    <p className="text-sm text-red-300 mt-1 flex items-center gap-1">
                      <AlertCircle className="h-4 w-4" />
                      {errors.email.message}
                    </p>
                  )}
                  {isSuccess && (
                    <p className="text-sm text-green-300 mt-1 flex items-center gap-1">
                      <CheckCircle className="h-4 w-4" />
                      Successfully subscribed!
                    </p>
                  )}
                </div>
                <Button 
                  type="submit" 
                  variant="secondary" 
                  className="px-6"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Subscribing...
                    </>
                  ) : isSuccess ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Subscribed!
                    </>
                  ) : (
                    "Subscribe"
                  )}
                </Button>
              </div>
            </form>
            <p className="text-sm text-primary-foreground/60 mt-3">
              {"Free forever. Unsubscribe anytime. No spam, we promise!"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-primary-foreground/20">
            <div className="text-center">
              <div className="text-2xl font-bold">{"Weekly"}</div>
              <div className="text-sm text-primary-foreground/80">{"New Activities"}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{"Expert"}</div>
              <div className="text-sm text-primary-foreground/80">{"Safety Tips"}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{"Free"}</div>
              <div className="text-sm text-primary-foreground/80">{"Resources"}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
