import Image from 'next/image'
import { CheckCircle2, ExternalLink } from 'lucide-react'
import Navigation from '../../../components/Navigation'
import Footer from '../../../components/Footer'
import PageHero from '../../../components/PageHero'
import Breadcrumbs from '../../../components/Breadcrumbs'
import Reveal from '../../../components/motion/Reveal'
import RevealGroup, { RevealItem } from '../../../components/motion/RevealGroup'
import ZoomableImage from '../../../components/ZoomableImage'
import Testimonial from '../../../components/Testimonial'
import { SITE_URL, CALENDLY_URL } from '../../../lib/constants'
import { getWorkProject } from '../../../lib/workProjects'
import { getApprovedTestimonial } from '../../../lib/testimonials'

const project = getWorkProject('malenadu-amruth-chaha')

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Malenadu Amruth Chaha Case Study | Website by Modax',
  description: 'How Modax built a bilingual Next.js website for Malenadu Amruth Chaha, a 200+ outlet Karnataka chai franchise, built around franchise leads and WhatsApp enquiries.',
  keywords: ['malenadu amruth chaha website', 'franchise website development', 'next.js website case study', 'bilingual website india'],
  alternates: {
    canonical: `${SITE_URL}/work/malenadu-amruth-chaha`,
  },
  openGraph: {
    title: 'Malenadu Amruth Chaha Case Study | Website by Modax',
    description: 'How Modax built a bilingual Next.js website for a 200+ outlet Karnataka chai franchise, built around franchise leads and WhatsApp enquiries.',
    url: '/work/malenadu-amruth-chaha',
    type: 'article',
    images: [project.screenshot.src],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Malenadu Amruth Chaha Case Study | Website by Modax',
    description: 'How Modax built a bilingual Next.js website for a 200+ outlet Karnataka chai franchise.',
    images: [project.screenshot.src],
  },
}

const whatWeBuilt = [
  'Five pages: Home, Our Story, Menu, Franchise and Contact',
  '"Apply for Franchise" buttons placed throughout the site, not just on one page',
  'A WhatsApp enquiry button with a prefilled message, so a visitor doesn’t have to type the first line',
  'Click-to-call and email links for people who’d rather just call',
  'A franchise section covering entry cost (from ₹3 lakh), format size (150–300 sq ft), setup time (13 working days) and the four-step process: call or enquire, site check, agreement and setup, training and opening',
  'A menu page with Tea, Coffee, and Milk & coolers categories, each item shown in Kannada and English',
  'A custom chai-wala mascot, a Malnad monsoon section and a Kuvempu tribute section, specific to this brand',
]

const designAndTech = [
  { title: 'Next.js', description: 'Built on Next.js, same as the Modax site itself.' },
  { title: 'Bilingual typography', description: 'Fraunces for headings, DM Sans for body text, and Noto Serif Kannada for Kannada text, so Kannada content renders with its own proper typeface instead of a fallback font.' },
  { title: 'Mobile-first', description: 'Most visitors land on this site from a phone, so layout, type size and tap targets were designed for that first, with desktop as the wider view.' },
  { title: 'WhatsApp-first enquiry', description: 'The fastest path to a lead is a WhatsApp message with the enquiry pre-filled, not a contact form someone has to fill out from scratch.' },
]

const galleryShots = [
  { src: '/work/malenadu/home-hero.webp', alt: 'Malenadu Amruth Chaha homepage hero on desktop, showing the brand mascot pouring chai over a Malnad tea garden background', caption: 'Home — desktop' },
  { src: '/work/malenadu/franchise-page.webp', alt: 'Malenadu Amruth Chaha franchise page on desktop, showing the franchise headline and apply button', caption: 'Franchise — desktop' },
  { src: '/work/malenadu/menu-page.webp', alt: 'Malenadu Amruth Chaha menu page on desktop, showing tea items listed in Kannada and English', caption: 'Menu — desktop' },
]

export default function MalenaduAmruthChahaCaseStudy() {
  const testimonial = getApprovedTestimonial('malenadu-amruth-chaha')

  return (
    <div className="min-h-screen">
      <Navigation />
      <Breadcrumbs items={[{ name: 'Malenadu Amruth Chaha' }]} />
      <main>
        <PageHero
          eyebrow="Case study"
          title="Malenadu Amruth Chaha: "
          accent="a website for a 200+ outlet chai franchise"
          description="Malenadu Amruth Chaha is a chai brand rooted in Channagiri, in Davangere district, and the Malnad hills, with 200+ outlets across Karnataka. Modax built their website in Next.js: Home, Our Story, Menu, Franchise and Contact."
        >
          <div className="flex flex-wrap gap-2 mt-6">
            {['Website', 'Next.js', 'Franchise lead generation', 'Bilingual (Kannada + English)'].map((tag) => (
              <span key={tag} className="text-xs font-semibold uppercase tracking-wide bg-modax-blue-tint text-modax-blue-deep px-3 py-1.5 rounded-full">
                {tag}
              </span>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Visit live site
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </PageHero>

        <section className="section-padding bg-white">
          <div className="container-max max-w-3xl">
            <Reveal>
              <h2 className="text-2xl sm:text-3xl font-bold text-modax-ink mb-5">The brief</h2>
              <p className="text-modax-body leading-relaxed mb-5">
                Malenadu Amruth Chaha runs 200+ tea stall outlets across Karnataka and wanted a
                site that did two things: build trust with someone scrolling on their phone, and
                get a franchise application moving without a long form.
              </p>
              <p className="text-modax-body leading-relaxed">
                The site needed to work for people reading in Kannada, not just English, and let
                someone go from interested to enquiry sent over WhatsApp in a few taps.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="section-padding bg-modax-blue-tint-2">
          <div className="container-max max-w-3xl">
            <Reveal className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-modax-ink">What we built</h2>
            </Reveal>
            <RevealGroup className="space-y-3">
              {whatWeBuilt.map((item) => (
                <RevealItem key={item} className="flex items-start gap-3 bg-white rounded-lg p-4 card-hover">
                  <CheckCircle2 className="w-5 h-5 text-modax-blue-deep mt-0.5 flex-shrink-0" />
                  <span className="text-modax-body leading-relaxed">{item}</span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-max max-w-5xl">
            <Reveal className="mb-10 text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-modax-ink">Design and tech</h2>
            </Reveal>
            <RevealGroup className="grid sm:grid-cols-2 gap-6">
              {designAndTech.map((item) => (
                <RevealItem key={item.title} className="bg-modax-blue-tint-2 rounded-lg p-6">
                  <h3 className="font-bold text-modax-ink mb-2">{item.title}</h3>
                  <p className="text-sm text-modax-body leading-relaxed">{item.description}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>

        <section className="section-padding bg-modax-blue-tint-2">
          <div className="container-max">
            <Reveal className="mb-10 text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-modax-ink">Screenshots</h2>
            </Reveal>

            <RevealGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-8">
              {galleryShots.map((shot) => (
                <RevealItem key={shot.src} className="rounded-xl overflow-hidden ring-1 ring-modax-border-lt bg-white">
                  <ZoomableImage
                    src={shot.src}
                    alt={shot.alt}
                    className="w-full h-auto aspect-[16/9] object-cover object-top"
                  />
                  <p className="text-xs font-semibold text-modax-body text-center py-2.5">{shot.caption}</p>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal className="max-w-xs mx-auto">
              <div className="rounded-xl overflow-hidden ring-1 ring-modax-border-lt bg-white">
                <ZoomableImage
                  src="/work/malenadu/home-mobile.webp"
                  alt="Malenadu Amruth Chaha homepage on mobile, showing the Kannada and English headline and call-to-action buttons"
                  className="w-full h-auto object-cover object-top"
                />
                <p className="text-xs font-semibold text-modax-body text-center py-2.5">Home — mobile</p>
              </div>
            </Reveal>
          </div>
        </section>

        {testimonial && (
          <section className="section-padding bg-white">
            <div className="container-max">
              <Testimonial testimonial={testimonial} />
            </div>
          </section>
        )}

        <section className="section-padding bg-modax-navy text-white">
          <div className="container-max">
            <Reveal className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Want a website like this?
              </h2>
              <p className="text-lg text-modax-muted mb-8 leading-relaxed">
                Book a free 15-minute call. Tell us about your business and we&apos;ll tell you
                honestly how we&apos;d approach it.
              </p>
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-primary px-7 py-3.5">
                Book a free 15-minute call
              </a>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
