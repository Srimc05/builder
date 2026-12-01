/**
 * Full-screen menu — the cinematic alternative to `MobileNav` (kept intact).
 * Switched by `HERO_VARIANT` in `src/lib/experiments.ts`.
 *
 * A night-dark curtain drops over the page; page names rise out of masks one
 * after another; on wider screens a photograph of each page previews beside
 * the list as you hover or focus it. Built on Radix Dialog, so focus is
 * trapped, Escape closes it, scrolling is locked and focus returns to the
 * menu button afterwards.
 */
import { lazy, Suspense, useEffect, useRef, useState } from "react"
import { useLocation } from "react-router"

import { onIdle } from "@/lib/idle"
import { cn } from "@/lib/utils"

// The menu's code loads when the page is idle, or as soon as the button is
// pointed at, focused or pressed, so it isn't part of the first download.
const loadPanel = () => import("./fullscreen-menu-panel")
const FullscreenMenuPanel = lazy(() => loadPanel().then((m) => ({ default: m.FullscreenMenuPanel })))

export function FullscreenMenu({ overDark, isActive }: { overDark: boolean; isActive: (to: string) => boolean }) {
  const [open, setOpen] = useState(false)
  // Once opened, the panel stays mounted so it can animate closed.
  const [used, setUsed] = useState(false)
  if (open && !used) setUsed(true)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()

  // Close on navigation (covers links, back/forward and programmatic moves).
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  useEffect(() => onIdle(() => void loadPanel()), [])

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={cn(
          "focus-ring group grid size-11 place-items-center rounded-btn transition-colors min-[72rem]:hidden",
          overDark ? "bg-white/12 text-white backdrop-blur hover:bg-white/20" : "bg-ink text-white hover:bg-black",
        )}
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        onPointerEnter={() => void loadPanel()}
        onFocus={() => void loadPanel()}
      >
        <span aria-hidden className="flex w-4.5 flex-col gap-[5px]">
          <span className="h-[1.5px] w-full rounded-full bg-current" />
          <span className="h-[1.5px] w-2/3 rounded-full bg-current transition-all duration-300 group-hover:w-full" />
        </span>
      </button>
      {used && (
        <Suspense fallback={null}>
          <FullscreenMenuPanel open={open} setOpen={setOpen} isActive={isActive} triggerRef={triggerRef} />
        </Suspense>
      )}
    </>
  )
}
