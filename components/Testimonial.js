import { Quote } from 'lucide-react'
import Reveal from './motion/Reveal'

/** Renders nothing until `testimonial` is non-null — see
 * lib/testimonials.js:getApprovedTestimonial, which withholds any quote
 * still carrying the PENDING_APPROVAL placeholder. */
export default function Testimonial({ testimonial, className = '' }) {
  if (!testimonial) return null

  return (
    <Reveal className={`max-w-2xl mx-auto text-center ${className}`}>
      <Quote className="w-8 h-8 text-modax-blue-deep/40 mx-auto mb-5" aria-hidden="true" />
      <p className="text-xl sm:text-2xl font-medium text-modax-ink leading-relaxed mb-6">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <p className="text-modax-body">
        <span className="font-semibold text-modax-ink">{testimonial.name}</span>
        {testimonial.role && `, ${testimonial.role}`}
        {testimonial.company && ` — ${testimonial.company}`}
      </p>
    </Reveal>
  )
}
