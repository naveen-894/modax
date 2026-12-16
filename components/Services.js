import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Reveal from './motion/Reveal'
import RevealGroup, { RevealItem } from './motion/RevealGroup'

export default function Services() {
  const services = [
    {
      number: "01",
      title: "AI Document Understanding",
      description: "Extract structured data from resumes, invoices, contracts and forms — no more manual data entry.",
    },
    {
      number: "02",
      title: "AI Scoring & Matching",
      description: "Explainable scores that compare candidates, leads or documents against your criteria.",
    },
    {
      number: "03",
      title: "AI Assistants",
      description: "Chat assistants that answer questions from your own data and documents.",
    },
    {
      number: "04",
      title: "Workflow Automation with AI",
      description: "Automate follow-ups, reports, data entry and approvals that currently eat up your team's day.",
    },
    {
      number: "05",
      title: "AI Features in Your Product",
      description: "Add LLM-powered features to existing software — search, summarization, drafting, and more.",
    },
    {
      number: "06",
      title: "Website Development",
      description: "Fast, modern websites and web apps — including bilingual, WhatsApp-first sites for franchises and local businesses — designed, built and deployed by one team.",
    },
    {
      number: "07",
      title: "App Development",
      description: "Web and mobile apps for your business, from internal tools to customer-facing products.",
    }
  ]

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-max">
        <div className="grid lg:grid-cols-3 gap-12 mb-14">
          <Reveal className="lg:col-span-2">
            <div className="eyebrow mb-4">What we build</div>
            <h2 className="text-3xl sm:text-4xl font-bold text-modax-ink tracking-tight">
              AI tools, websites and apps for growing businesses
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col justify-end">
            <p className="text-modax-body leading-relaxed mb-4">
              Every project we take on is scoped around one goal: ship something
              your team actually uses, not a slide deck.
            </p>
            <Link href="/services" className="text-modax-blue font-semibold inline-flex items-center gap-1.5 hover:gap-2.5 hover:text-modax-blue-deep transition-all">
              View all services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>

        <RevealGroup className="grid grid-cols-1 sm:grid-cols-2 border-t border-modax-border-lt">
          {services.map((service, index) => (
            <RevealItem
              key={index}
              className={`py-10 px-2 sm:px-8 border-b border-modax-border-lt transition-colors duration-300 hover:bg-modax-blue-tint-2 ${index % 2 === 0 ? 'sm:border-r' : ''}`}
            >
              <div className="text-sm font-mono text-modax-blue-deep mb-4">{service.number}</div>
              <h3 className="text-xl font-bold text-modax-ink mb-3">
                {service.title}
              </h3>
              <p className="text-modax-body leading-relaxed max-w-md">
                {service.description}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
