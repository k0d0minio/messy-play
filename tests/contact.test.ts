import { describe, expect, it } from "vitest"
import { CONTACT } from "../lib/contact"

describe("CONTACT", () => {
  it("builds the WhatsApp link from the phone number, with no plus sign", () => {
    expect(CONTACT.whatsappHref.startsWith("https://wa.me/351931488291?text=")).toBe(true)
  })

  it("builds the tel: link from the same number", () => {
    expect(CONTACT.phoneHref).toBe("tel:+351931488291")
  })
})
