// Form data interfaces for all form types

export interface PartyBookingFormData {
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

export interface NewsletterFormData {
  email: string
}

export interface ContactFormData {
  name: string
  email: string
  phone: string
  message: string
}

export interface ActivityGuidesFormData {
  name: string
  email: string
}

export interface CommunityFormData {
  name: string
  email: string
  bio: string
}

export interface SafetyChecklistFormData {
  name: string
  email: string
}

// Union type for all form data
export type FormData = 
  | PartyBookingFormData
  | NewsletterFormData
  | ContactFormData
  | ActivityGuidesFormData
  | CommunityFormData
  | SafetyChecklistFormData

// Form types enum
export enum FormType {
  PARTY_BOOKING = 'party_booking',
  NEWSLETTER = 'newsletter',
  CONTACT = 'contact',
  ACTIVITY_GUIDES = 'activity_guides',
  COMMUNITY = 'community',
  SAFETY_CHECKLIST = 'safety_checklist'
}

// API request/response types
export interface FormSubmissionRequest {
  formType: FormType
  data: FormData
}

export interface FormSubmissionResponse {
  success: boolean
  message: string
  id?: string
}
