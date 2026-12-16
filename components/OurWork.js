import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ExternalLink } from 'lucide-react'
import Reveal from './motion/Reveal'
import RevealGroup, { RevealItem } from './motion/RevealGroup'
import { workProjects } from '../lib/workProjects'

export default function OurWork() {
  return (
    <section id="our-work" className="section-padding bg-white">
      <div className="container-max">
        <Reveal className="text-center mb-14">
          <div className="eyebrow mb-4 justify-center">Our work</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-modax-ink tracking-tight">
            Websites we&apos;ve built for real businesses
          </h2>
        </Reveal>

        <RevealGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {workProjects.map((project) => (
            <RevealItem key={project.slug} className="card-surface card-hover overflow-hidden flex flex-col">
              <div className="relative aspect-[16/10] bg-modax-blue-tint">
                <Image
                  src={project.screenshot.src}
                  alt={project.screenshot.alt}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-modax-ink mb-1">{project.name}</h3>
                <p className="text-xs font-semibold text-modax-blue-deep uppercase tracking-wide mb-3">
                  {project.tagline}
                </p>
                <p className="text-sm text-modax-body leading-relaxed mb-6 flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-modax-blue hover:text-modax-blue-deep transition-colors"
                  >
                    View case study
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-modax-body hover:text-modax-ink transition-colors"
                  >
                    Visit live site
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
