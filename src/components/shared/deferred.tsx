import { startTransition, Suspense, useEffect, useRef, useState, type ReactNode } from "react"
import { useNavigationType } from "react-router"

import { afterLoad, hasNavigated } from "@/lib/idle"

/**
 * Renders its children only when the visitor scrolls near them (a screen
 * ahead), so the first screen of a page is built without waiting for
 * everything below it. Content below the fold appears before it is reached, so
 * nothing jumps on screen. Search engines render with a very tall window, so
 * they still see everything.
 *
 * It starts watching once the page has finished loading, so nothing below
 * the first screen competes with it for the network (the loading screen covers
 * the page until about then anyway).
 *
 * Back/forward navigation renders everything at once, so the browser can
 * restore the old scroll position on a full-length page.
 */

export function Deferred({ children, minHeight = "100svh" }: { children: ReactNode; minHeight?: string }) {
  const navigationType = useNavigationType()
  const [show, setShow] = useState(() => hasNavigated() && navigationType === "POP")
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (show) return
    let observer: IntersectionObserver | undefined
    let cancelled = false
    void afterLoad().then(() => {
      const el = ref.current
      if (cancelled || !el) return
      if (typeof IntersectionObserver === "undefined") {
        setShow(true)
        return
      }
      observer = new IntersectionObserver(
        (entries) => {
          // Off screen, so it can render in small slices without holding up taps and scrolling.
          if (entries.some((e) => e.isIntersecting)) startTransition(() => setShow(true))
        },
        { rootMargin: "100% 0px" },
      )
      observer.observe(el)
    })
    return () => {
      cancelled = true
      observer?.disconnect()
    }
  }, [show])

  const placeholder = <div ref={ref} aria-hidden style={{ minHeight }} />
  if (!show) return placeholder
  return <Suspense fallback={<div aria-hidden style={{ minHeight }} />}>{children}</Suspense>
}
