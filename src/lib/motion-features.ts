/**
 * Motion's animation engine (animations, exit, gestures, shared layout),
 * loaded as its own file after the first screen so it isn't part of the first
 * download. Components use the slim `m` component (imported as `motion`).
 */
import { domMax } from "motion/react"

export default domMax
