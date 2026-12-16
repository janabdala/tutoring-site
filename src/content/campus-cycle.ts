
 // The facts of the StudyBuddy example site. This file contains the shared content
// used throughout the website.

export const SITE_NAME = 'StudyBuddy'

// The browser tab's title. The home page shows the name alone. Other pages show
// their own title followed by the site name.
export const SITE_TITLE = {
  default: SITE_NAME,
  template: `%s · ${SITE_NAME}`,
}

export const STUDY_BUDDY = {
  place: 'Campus Tweekerken, UGent',
  email: 'info@studybuddy.example',
  pricingRule: 'Each tutoring session costs EUR 15 per student.',
  clinicDefaults: {
    day: 'Wednesday',
    startTime: '14:00',
    endTime: '16:00',
    slotMinutes: 60,
    placesPerSlot: 2,
    slotTimes: ['14:00', '15:00'],
  },
} as const

// Shown on the booking form, booking confirmation and privacy page.
export const MADE_UP_DATA_NOTICE =
  'This is a practice project: use made-up details; no one will contact you.'

// What the booking confirmation page shows after a booking was saved.
export const BOOKING_CONFIRMATION =
  `Your tutoring session is booked. ${MADE_UP_DATA_NOTICE}`
