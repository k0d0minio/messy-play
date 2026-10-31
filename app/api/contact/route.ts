import { NextResponse } from "next/server"
import { Resend } from "resend"
import { CONTACT } from "@/lib/contact"

// The contact form posts here. The message is emailed to Floriane through Resend and is
// not stored anywhere: parent-submitted data is sensitive (AGENTS.md), so nothing is
// logged beyond Resend's own delivery record.
//
// Env (set in Vercel, never committed):
//   RESEND_API_KEY      — required; the route returns 503 without it.
//   CONTACT_FROM_EMAIL  — the sender; its domain must be verified in Resend.
//   CONTACT_TO_EMAIL    — optional override of the inbox; defaults to the client's address.

export const runtime = "nodejs"

const MAX = { name: 100, email: 200, phone: 40, message: 3000 }

// Crude per-instance rate limit: at most 5 posts per IP per 10 minutes. Enough to stop a
// script hammering the inbox without adding a store for a form this small.
const WINDOW_MS = 10 * 60 * 1000
const LIMIT = 5
const hits = new Map<string, number[]>()

function tooMany(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > LIMIT
}

function str(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : ""
}

const ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ESCAPES[c])
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  if (tooMany(ip)) {
    return NextResponse.json({ ok: false, error: "Too many messages. Please try again later." }, { status: 429 })
  }

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 })
  }

  // Honeypot: real browsers leave the hidden "company" field empty.
  if (str(body.company, 10)) {
    return NextResponse.json({ ok: true })
  }

  const name = str(body.name, MAX.name)
  const email = str(body.email, MAX.email)
  const phone = str(body.phone, MAX.phone)
  const message = str(body.message, MAX.message)

  if (!name || !message) {
    return NextResponse.json({ ok: false, error: "Please add your name and a message." }, { status: 400 })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  if (!apiKey || !from) {
    return NextResponse.json(
      { ok: false, error: "The form is not set up yet. Please use WhatsApp or email instead." },
      { status: 503 },
    )
  }

  const to = process.env.CONTACT_TO_EMAIL || CONTACT.email
  const text = [`Name: ${name}`, `Email: ${email}`, `Phone: ${phone || "-"}`, "", message].join("\n")
  const html =
    `<p><strong>Name:</strong> ${escapeHtml(name)}<br/>` +
    `<strong>Email:</strong> ${escapeHtml(email)}<br/>` +
    `<strong>Phone:</strong> ${escapeHtml(phone || "-")}</p>` +
    `<p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>`

  const resend = new Resend(apiKey)
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: `Website enquiry from ${name}`,
    text,
    html,
  })

  if (error) {
    console.error("Contact form: Resend rejected the message:", error.name)
    return NextResponse.json(
      { ok: false, error: "Sorry, the message could not be sent. Please try WhatsApp or email." },
      { status: 502 },
    )
  }

  return NextResponse.json({ ok: true })
}
