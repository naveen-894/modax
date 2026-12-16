// Real client projects featured in the "Our Work" section on the home page
// and linked to their /work/<slug> case study. Keep this data-driven so a
// new project is just one more entry here, not a layout change.
export const workProjects = [
  {
    slug: 'malenadu-amruth-chaha',
    name: 'Malenadu Amruth Chaha',
    tagline: 'Website | Next.js | Franchise lead generation',
    description: 'A bilingual Next.js website for a 200+ outlet Karnataka chai franchise, built to turn visitors into franchise applications.',
    liveUrl: 'https://www.malenaduamruthchaha.com/',
    screenshot: {
      src: '/work/malenadu/home-hero.webp',
      alt: 'Malenadu Amruth Chaha homepage hero, showing the brand mascot pouring chai over a Malnad tea garden background',
    },
  },
  {
    slug: 'markyvichara',
    name: 'Markyvichara',
    tagline: 'Website | Personal brand | Content library',
    description: 'A bilingual personal-brand website for a Kannada business and tech content creator, built to showcase his story library and land brand deals.',
    liveUrl: 'https://www.markyvichara.in/',
    screenshot: {
      src: '/work/markyvichara/home-hero.webp',
      alt: 'Markyvichara homepage hero, showing creator Raghu Chandrashekar with the tagline "Business, startups, marketing & tech. Told in Kannada."',
    },
  },
]

export function getWorkProject(slug) {
  return workProjects.find((project) => project.slug === slug)
}
