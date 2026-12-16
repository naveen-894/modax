// Client testimonials. Kept in one place so approving a quote is a one-line
// change here, not a hunt through components.
//
// To publish a testimonial once the client approves it:
//   1. Replace `quote` below with the approved text (remove PENDING_APPROVAL).
//   2. Confirm `role` is correct.
// The Testimonial component renders nothing for an entry still carrying
// PENDING_APPROVAL, so nothing goes live by accident.
export const PENDING_APPROVAL = 'TESTIMONIAL_TEXT_PENDING_CLIENT_APPROVAL'

export const testimonials = [
  {
    projectSlug: 'malenadu-amruth-chaha',
    quote: PENDING_APPROVAL,
    name: 'Madhu',
    role: 'Owner',
    company: 'Malenadu Amruth Chaha',
  },
]

export function getApprovedTestimonial(projectSlug) {
  const testimonial = testimonials.find((item) => item.projectSlug === projectSlug)
  if (!testimonial || testimonial.quote === PENDING_APPROVAL) return null
  return testimonial
}
