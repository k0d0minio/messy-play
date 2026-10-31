// Single source of truth for how parents reach Floriane.
//
// The number and address below are the client's. Every link on the page reads from here,
// so there is exactly one place to change either.
const PHONE_E164 = "+351931488291"
const EMAIL = "henriquet.floriane@hotmail.fr"

export const CONTACT = {
  phoneDisplay: "+351 931 488 291",
  phoneHref: `tel:${PHONE_E164}`,
  // wa.me wants the number in international format with no "+" or spaces.
  whatsappHref: `https://wa.me/${PHONE_E164.replace("+", "")}?text=${encodeURIComponent(
    "Hi Floriane, I'd like to ask about a messy play session.",
  )}`,
  email: EMAIL,
  emailHref: `mailto:${EMAIL}?subject=${encodeURIComponent("Messy play enquiry")}`,
} as const
