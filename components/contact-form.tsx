"use client"

import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, Send } from "lucide-react"

type Status = { state: "idle" } | { state: "sending" } | { state: "sent" } | { state: "error"; message: string }

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" })

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    setStatus({ state: "sending" })
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (res.ok && json.ok) {
        form.reset()
        setStatus({ state: "sent" })
      } else {
        setStatus({ state: "error", message: json.error ?? "Sorry, something went wrong. Please try again." })
      }
    } catch {
      setStatus({
        state: "error",
        message: "Sorry, something went wrong. Please check your connection and try again.",
      })
    }
  }

  if (status.state === "sent") {
    return (
      <div className="rounded-xl border border-primary/30 bg-primary/5 p-6 text-center space-y-2" role="status">
        <p className="text-lg font-semibold">Thank you, your message is on its way.</p>
        <p className="text-muted-foreground">Floriane will reply to the email address you gave.</p>
        <Button variant="outline" className="mt-2 bg-transparent" onClick={() => setStatus({ state: "idle" })}>
          Send another message
        </Button>
      </div>
    )
  }

  const sending = status.state === "sending"

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      {/* Honeypot: hidden from people, filled by bots. The API drops any post that fills it. */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="name">Your name</Label>
        <Input id="name" name="name" autoComplete="name" required maxLength={100} className="h-12" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required maxLength={200} className="h-12" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">
            Phone <span className="text-muted-foreground font-normal">(optional)</span>
          </Label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} className="h-12" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          required
          maxLength={3000}
          rows={5}
          placeholder="Your child's age, what you have in mind and a date that suits you."
        />
      </div>

      {status.state === "error" && (
        <p className="text-sm text-destructive" role="alert">
          {status.message}
        </p>
      )}

      <Button type="submit" size="lg" className="h-12 w-full text-base" disabled={sending}>
        {sending ? <Loader2 className="size-5 animate-spin" /> : <Send className="size-5" />}
        {sending ? "Sending…" : "Send message"}
      </Button>
    </form>
  )
}
