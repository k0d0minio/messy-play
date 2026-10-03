// Single source of truth for how parents reach Floriane.
//
// Every call to action on the site links to CONTACT_PATH; the raw channels below are
// only rendered on the contact page (and the phone number in the footer), so there is
// exactly one place to change a number or address.
export const CONTACT_PATH = "/contact"

const PHONE_E164 = "+351931488291"
const EMAIL = "henriquet.floriane@hotmail.fr"

export const CONTACT = {
  // Shown on the page; the tel: link uses the unspaced E.164 form.
  phoneDisplay: "+351 931 488 291",
  phoneHref: `tel:${PHONE_E164}`,
  // wa.me wants the number in international format with no "+" or spaces.
  whatsappHref: `https://wa.me/${PHONE_E164.replace("+", "")}?text=${encodeURIComponent(
    "Hi Floriane, I'd like to ask about a messy play session.",
  )}`,
  // Used as a link target only — the address is never printed as text on the site.
  emailHref: `mailto:${EMAIL}?subject=${encodeURIComponent("Messy play enquiry")}`,
} as const
