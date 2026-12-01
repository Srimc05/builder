import { useEffect } from "react"

import { Deferred } from "@/components/shared/deferred"
import { PageMeta } from "@/components/shared/page-meta"
import { Hero } from "@/features/home/hero"
import { HeroCinematic } from "@/features/home/hero-cinematic"
import { posts, testimonials } from "@/lib/content"
import { isCinematic } from "@/lib/experiments"
import { onIdle } from "@/lib/idle"
import { lazyComponent } from "@/lib/lazy-component"

// Sections below the first screen load and render as the visitor scrolls towards them,
// so their photos don't compete with the hero for the network on a slow phone.
const AboutIntro = lazyComponent(() => import("@/features/home/about-intro"), (m) => m.AboutIntro)
const ServicesShowcase = lazyComponent(() => import("@/features/home/services-showcase"), (m) => m.ServicesShowcase)
const ProjectsShowcase = lazyComponent(() => import("@/features/home/projects-showcase"), (m) => m.ProjectsShowcase)
const ProcessSection = lazyComponent(() => import("@/features/process/process-section"), (m) => m.ProcessSection)
const TestimonialsSection = lazyComponent(() => import("@/features/home/testimonials-section"), (m) => m.TestimonialsSection)
const InsightsPreview = lazyComponent(() => import("@/features/home/insights-preview"), (m) => m.InsightsPreview)
const sections = [AboutIntro, ServicesShowcase, ProjectsShowcase, ProcessSection, TestimonialsSection, InsightsPreview]

// Sections that depend on content hide themselves when empty; keep numbering continuous.
// The projects section (rising cards) has no eyebrow, so it isn't numbered.
const order = [
  "about",
  "services",
  "process",
  testimonials.length > 0 && "testimonials",
  posts.length > 0 && "insights",
].filter(Boolean)
const n = (key: string) => String(order.indexOf(key) + 1).padStart(2, "0")

export function HomePage() {
  // Fetch their code once the page is idle, so it is ready before anyone scrolls there.
  useEffect(() => onIdle(() => sections.forEach((s) => void s.preload())), [])

  return (
    <>
      <PageMeta />
      {/* Original hero kept; switch in src/lib/experiments.ts */}
      {isCinematic ? <HeroCinematic /> : <Hero />}
      <Deferred>
        <AboutIntro />
      </Deferred>
      <Deferred>
        <ServicesShowcase />
      </Deferred>
      <Deferred>
        <ProjectsShowcase />
      </Deferred>
      <Deferred>
        <ProcessSection index={n("process")} />
      </Deferred>
      {testimonials.length > 0 && (
        <Deferred>
          <TestimonialsSection index={n("testimonials")} />
        </Deferred>
      )}
      {posts.length > 0 && (
        <Deferred>
          <InsightsPreview index={n("insights")} />
        </Deferred>
      )}
    </>
  )
}
