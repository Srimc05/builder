import type { Service } from "./types"

/**
 * Confirmed services only: residential, individual, industrial and renovation.
 */
export const services: Service[] = [
  {
    slug: "residential-construction",
    title: "Residential Construction",
    summary: "Homes and villas built around how you live, from foundation to finishing.",
    description:
      "We build independent homes, villas and residential developments with a focus on structural integrity, natural light and finishes that age gracefully. A single team stays accountable from groundbreaking to handover.",
    deliverables: ["Independent homes & villas", "Multi-unit residences", "Structural & MEP coordination", "Finishing & landscaping"],
    image: { name: "svc-residential", alt: "Row of new two-storey homes with sandstone facades and red awnings" },
  },
  {
    slug: "individual-construction",
    title: "Individual Construction",
    summary: "Your own house on your own plot, built to your plans and budget.",
    description:
      "For owners building a single home of their own, we take on the complete build, from the foundation to the finishing, with one team accountable to you and regular updates at every stage.",
    deliverables: ["Construction on your plot", "Plan & budget review", "Structural works", "Finishing & handover"],
    image: { name: "white-house", alt: "White two-storey house with a garden path and lawn" },
  },
  {
    slug: "industrial-construction",
    title: "Industrial Construction",
    summary: "Warehouses and production facilities engineered for heavy use.",
    description:
      "We deliver industrial facilities with large clear spans, heavy-duty flooring and services designed around operational workflows, while maintaining strict safety standards on site.",
    deliverables: ["Warehouses & logistics", "Pre-engineered buildings", "Industrial flooring", "Site infrastructure"],
    image: { name: "svc-industrial", alt: "Row of blue industrial sheds behind a boundary wall" },
  },
  {
    slug: "renovation-remodeling",
    title: "Renovation & Remodeling",
    summary: "Breathing new life into existing buildings.",
    description:
      "From structural alterations to complete refurbishments, we assess what exists, protect what works and upgrade what doesn't — with careful attention to occupied spaces.",
    deliverables: ["Condition assessment", "Structural alterations", "Extensions", "Complete refurbishment"],
    image: { name: "svc-renovation", alt: "Masons stacking bricks on a building site" },
  },
]
