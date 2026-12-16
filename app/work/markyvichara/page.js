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

const project = getWorkProject('markyvichara')

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Markyvichara Case Study | Website by Modax',
  description: 'How Modax built a bilingual personal-brand website for Markyvichara, a Kannada business and tech content creator, built around his story library and brand deals.',
  keywords: ['markyvichara website', 'personal brand website case study', 'content creator website india', 'bilingual website kannada'],
  alternates: {
    canonical: `${SITE_URL}/work/markyvichara`,
  },
  openGraph: {
    title: 'Markyvichara Case Study | Website by Modax',
    description: 'How Modax built a bilingual personal-brand website for a Kannada business and tech content creator.',
    url: '/work/markyvichara',
    type: 'article',
    images: [project.screenshot.src],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Markyvichara Case Study | Website by Modax',
    description: 'How Modax built a bilingual personal-brand website for a Kannada business and tech content creator.',
    images: [project.screenshot.src],
  },
}

const whatWeBuilt = [
  'A homepage that introduces Raghu Chandrashekar, the creator behind Markyvichara, and his four content pillars: business stories, startup stories, marketing and tech',
  'A dedicated story library page indexing dozens of business, brand and startup stories, each one linking out to the Instagram or YouTube video',
  'A "Brands I\'ve worked with" section, showing logos of past brand partners',
  'A "Work with me" section for brands, laying out three offers (branded story reels, launches & campaigns, creative strategy) and the three-step process to book one',
  '"Request media kit" and "Send a brief" calls to action for brand enquiries',
  'Bilingual section headings — an English heading paired with a Kannada subheading throughout',
]

const designAndTech = [
  { title: 'Dark, brand-matched theme', description: 'A near-black background with deep red accents, matching the visual style of the Markyvichara video brand rather than a generic template look.' },
  { title: 'Bilingual headings', description: 'Every section pairs an English heading with a Kannada subheading, reflecting a creator who publishes in Kannada first.' },
  { title: 'Content-first structure', description: 'The site\'s job is to move a visitor toward a video (Instagram/YouTube) or the brand enquiry form — not to keep them reading on-site.' },
  { title: 'Hosted on Vercel', description: 'Deployed on Vercel, the same host Modax uses for its own site.' },
]

const galleryShots = [
  { src: '/work/markyvichara/home-hero.webp', alt: 'Markyvichara homepage hero on desktop, showing creator Raghu Chandrashekar and the brand tagline', caption: 'Home — desktop' },
  { src: '/work/markyvichara/stories-page.webp', alt: 'Markyvichara business stories library page on desktop, listing Kannada business and brand stories', caption: 'Story library — desktop' },
  { src: '/work/markyvichara/work-with-me.webp', alt: 'Markyvichara "Work with me" section on desktop, showing brand partnership offers and process steps', caption: 'Work with me — desktop' },
]

export default function MarkyvicharaCaseStudy() {
  const testimonial = getApprovedTestimonial('markyvichara')

  return (
    <div className="min-h-screen">
      <Navigation />
      <Breadcrumbs items={[{ name: 'Markyvichara' }]} />
      <main>
        <PageHero
          eyebrow="Case study"
          title="Markyvichara: "
          accent="a website for a Kannada business content creator"
          description="Markyvichara is Raghu Chandrashekar's Kannada-language channel covering business, startup, marketing and tech stories, with an 80,000+ follower community. Modax built his website: a homepage, a story library and a page for brands to get in touch."
        >
          <div className="flex flex-wrap gap-2 mt-6">
            {['Website', 'Personal brand', 'Content creator', 'Bilingual (Kannada + English)'].map((tag) => (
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
                Raghu Chandrashekar tells business, startup, marketing and tech stories in
                Kannada, to an audience of students, professionals and early entrepreneurs
                across Karnataka. He wanted a site that worked as a credibility hub for brand
                deals: proof of the content he&apos;s already made and the brands he&apos;s already
                worked with, plus a clear way for a brand to send him a brief.
              </p>
              <p className="text-modax-body leading-relaxed">
                The site needed to read as a creator&apos;s personal brand, not a generic agency
                template, and needed Kannada to sit naturally alongside English throughout.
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

            <RevealGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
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
