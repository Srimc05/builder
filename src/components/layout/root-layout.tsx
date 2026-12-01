import { lazy, Suspense, useEffect, useLayoutEffect, useState } from "react"
import { AnimatePresence, LazyMotion, MotionConfig, m as motion } from "motion/react"
import { Outlet, ScrollRestoration, useLocation, useNavigation } from "react-router"

import { Deferred } from "@/components/shared/deferred"
import { useConsultation } from "@/features/enquiry/consultation-context"
import { ConsultationProvider } from "@/features/enquiry/consultation-provider"
import { afterLoad, markNavigated, onIdle } from "@/lib/idle"
import { EASE } from "@/lib/motion"
import { resetSmoothScroll, useSmoothScroll } from "@/lib/smooth-scroll"

import { SiteHeader } from "./site-header"

// Motion's animation engine arrives as its own file once the page has loaded
// (see src/lib/motion-features.ts); entrances wait for the loading screen anyway.
const loadMotionFeatures = () =>
  afterLoad()
    .then(() => import("@/lib/motion-features"))
    .then((m) => m.default)

// Not needed for the first screen: loaded later (see below).
const SiteFooter = lazy(() => import("./site-footer").then((m) => ({ default: m.SiteFooter })))
const ConsultationModal = lazy(() =>
  import("@/features/enquiry/consultation-modal").then((m) => ({ default: m.ConsultationModal })),
)

export function RootLayout() {
  const { pathname, key } = useLocation()
  useSmoothScroll()
  // Back/forward doesn't click a link, so stop any glide here too before the
  // new page's scroll position is restored.
  useLayoutEffect(resetSmoothScroll, [key])

  // The first page shows as soon as it is ready (the loading screen covers its
  // arrival); later pages fade in.
  const [firstKey] = useState(key)
  const isFirstPage = key === firstKey
  useEffect(() => {
    if (!isFirstPage) markNavigated()
  }, [isFirstPage])

  return (
    <LazyMotion features={loadMotionFeatures}>
      <MotionConfig reducedMotion="user">
        <ConsultationProvider>
          <a
            href="#main"
            className="sr-only z-[60] rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
          >
            Skip to content
          </a>
          <RouteProgress />
          <SiteHeader />
          <motion.main
            id="main"
            key={pathname}
            initial={isFirstPage ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <Outlet />
          </motion.main>
          <Deferred minHeight="24rem">
            <SiteFooter />
          </Deferred>
          <LazyConsultationModal />
          <ScrollRestoration />
        </ConsultationProvider>
      </MotionConfig>
    </LazyMotion>
  )
}

/**
 * The consultation form loads once the page has settled, or straight away if
 * someone asks for it first.
 */
function LazyConsultationModal() {
  const { open } = useConsultation()
  const [idle, setIdle] = useState(false)
  useEffect(() => onIdle(() => setIdle(true), 6000), [])
  if (!idle && !open) return null
  return (
    <Suspense fallback={null}>
      <ConsultationModal />
    </Suspense>
  )
}

/**
 * Thin brand-coloured bar at the top of the screen while the next page loads
 * (pages are code-split, so a slow connection could otherwise feel unresponsive).
 * Appears only after a short delay, so fast navigations show nothing at all.
 */
function RouteProgress() {
  const navigation = useNavigation()
  const loading = navigation.state !== "idle"
  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="route-progress"
          role="progressbar"
          aria-label="Loading page"
          className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-brand"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 0.85, opacity: 1, transition: { scaleX: { duration: 2.4, ease: EASE }, opacity: { duration: 0.2, delay: 0.15 } } }}
          exit={{ scaleX: 1, opacity: 0, transition: { scaleX: { duration: 0.2 }, opacity: { duration: 0.3, delay: 0.15 } } }}
        />
      )}
    </AnimatePresence>
  )
}
