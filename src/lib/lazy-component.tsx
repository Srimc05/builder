import { lazy, useState, type ComponentType } from "react"

/**
 * Like React.lazy, with two additions:
 *  - `preload()` fetches the code ahead of time;
 *  - once the code has arrived, new copies render straight away instead of
 *    waiting a beat. That matters on back/forward, where the browser restores
 *    the scroll position immediately and needs the full page there.
 */
export function lazyComponent<M, P extends object>(load: () => Promise<M>, pick: (module: M) => ComponentType<P>) {
  let loaded: ComponentType<P> | undefined
  let pending: Promise<ComponentType<P>> | undefined
  const preload = () =>
    (pending ??= load().then((m) => {
      loaded = pick(m)
      return loaded
    }))
  const Lazy = lazy(() => preload().then((Component) => ({ default: Component })))

  function LazyComponent(props: P) {
    // Decided once per copy, so a copy never switches (and remounts) midway.
    const [Ready] = useState(() => loaded)
    return Ready ? <Ready {...props} /> : <Lazy {...props} />
  }
  return Object.assign(LazyComponent, { preload })
}
