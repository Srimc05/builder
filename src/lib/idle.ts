import { whenBootReady } from "@/lib/boot"

/** Breathing room after the page has loaded, so the first screen has the network to itself. */
const AFTER_LOAD_MS = 1000

/**
 * Runs `callback` once the first screen is complete and the browser has
 * nothing more urgent to do (or `timeout` ms after that at the latest), for
 * work that can wait: fetching code for things lower down or behind a click.
 * Returns a function that cancels it. Safari has no requestIdleCallback, so it
 * uses a timer there.
 */
export function onIdle(callback: () => void, timeout = 5000): () => void {
  let cancelled = false
  let cancelStep = () => {}

  const whenIdle = () => {
    if (cancelled) return
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(callback, { timeout })
      cancelStep = () => window.cancelIdleCallback(id)
    } else {
      const t = window.setTimeout(callback, 0)
      cancelStep = () => window.clearTimeout(t)
    }
  }
  const afterFirstScreen = () => {
    if (cancelled) return
    const t = window.setTimeout(whenIdle, AFTER_LOAD_MS)
    cancelStep = () => window.clearTimeout(t)
  }

  void afterLoad().then(afterFirstScreen)

  return () => {
    cancelled = true
    cancelStep()
  }
}

/**
 * Resolves once the first screen is complete: the page has loaded and the
 * loading screen has started to lift (straight away on later pages).
 */
export function afterLoad(): Promise<void> {
  const loaded =
    document.readyState === "complete"
      ? Promise.resolve()
      : new Promise<void>((resolve) => window.addEventListener("load", () => resolve(), { once: true }))
  return Promise.all([loaded, whenBootReady()]).then(() => undefined)
}

/** False until the visitor has moved from the first page they opened to another. */
let navigated = false
export const hasNavigated = () => navigated
export function markNavigated() {
  navigated = true
}
