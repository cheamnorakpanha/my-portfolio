/**
 * Every animation setting on the site lives here: durations (seconds), easings,
 * distances (px unless noted) and breakpoints. Components and the GSAP modules in
 * src/animations read from this file, so this is the only place to tune motion.
 */
export const motionConfig = {
  /** Media queries used by gsap.matchMedia(). */
  queries: {
    mobile: "(max-width: 767px)",
    tabletUp: "(min-width: 768px)",
    desktop: "(min-width: 1024px)",
    /**
     * When the Projects section pins and scrolls sideways. The window must be tall
     * enough to fit a whole card. KEEP IN SYNC with the `hscroll` variant at the top
     * of src/app/globals.css, which switches the card layout on the same condition.
     */
    hscroll: "(min-width: 1280px) and (min-height: 620px), (min-width: 768px) and (min-height: 760px)",
    reduce: "(prefers-reduced-motion: reduce)",
    finePointer: "(hover: hover) and (pointer: fine)",
  },

  /** Step 1: Lenis inertial scroll. */
  lenis: {
    lerp: 0.1, // lower = heavier, floatier scroll
    wheelMultiplier: 1,
    navOffset: -67, // fixed navbar height, applied to anchor jumps
    scrollToDuration: 1.2,
  },

  /** Step 6: page-load wipe. Pure CSS, so content underneath is never blocked. */
  intro: {
    duration: 0.7,
    delay: 0.05,
  },

  /** Step 2: hero. */
  hero: {
    /** Load-in (CSS keyframes in globals.css, timed from these values). */
    loadIn: {
      lineDelay: 0.3, // first role line
      lineStagger: 0.1, // gap between the three role lines
      lineDuration: 0.8,
      badgeDelay: 0.75, // status badge and corner labels
      bioDelay: 0.85,
      buttonsDelay: 0.95,
      portraitDelay: 0.15,
      portraitDuration: 0.9,
    },
    /** Scroll (GSAP). */
    scroll: {
      pinLength: 1, // viewport heights the hero stays pinned (desktop)
      nameScale: 1.35, // giant looping name scales up to this and fades out
      portraitShift: -6, // portrait drift in % of its height while pinned
      mobileNameScale: 1.15,
      mobilePortraitShift: 6,
    },
  },

  /** Step 2: marquee strips react to scroll speed and direction. */
  marquee: {
    velocityBoost: 0.09, // extra speed per px of scroll per frame
    maxBoost: 6, // cap, as a multiple of the base speed
    smoothing: 0.08, // 0..1, how quickly the speed follows the scroll
  },

  /** Step 3: enter-once reveals (framer-motion, src/components/Reveal.tsx). */
  reveal: {
    distanceX: 72,
    distanceY: 24,
    duration: 0.6,
    ease: [0.3, 0, 0, 1] as [number, number, number, number],
    viewportMargin: "0px 0px -8% 0px",
  },

  /** Step 3: stats count-up and skill bars. */
  counter: {
    duration: 1.2,
    ease: "power2.out",
  },
  skills: {
    barDuration: 0.9,
    barEase: [0.3, 0, 0, 1] as [number, number, number, number],
  },

  /** Step 4: Projects horizontal scroll. */
  projects: {
    scrub: 1, // seconds the track takes to catch up with the scrollbar
    lengthFactor: 1, // scroll distance per px of horizontal travel
    imageParallax: 6, // image drift in % of its own width (CSS leaves 8% spare)
    filterSettle: 0.35, // wait after a filter click before measuring again
    stackReveal: { y: 40, duration: 0.6, ease: "power3.out" }, // vertical stack fallback
  },

  /** Step 5: Experience timeline. */
  experience: {
    lineScrub: 0.5,
    entryX: 64,
    entryDuration: 0.7,
    entryEase: "power3.out",
  },

  /** Step 5: transitions between sections. */
  transitions: {
    coverScale: 0.94, // the section being covered shrinks to this
    coverDim: 0.4, // and fades to this opacity
    coverLength: 1, // viewport heights the cover takes (Skills -> Projects)
    toneDuration: 0.6,
    /** Small tints laid over each section's background while it is active. */
    tones: {
      about: "rgba(31, 229, 255, 0.022)",
      skills: "rgba(194, 255, 61, 0.02)",
      projects: "rgba(255, 46, 99, 0.018)",
      experience: "rgba(31, 229, 255, 0.02)",
      contact: "rgba(194, 255, 61, 0.024)",
    },
    scramble: {
      duration: 0.7,
      chars: "01#/<>[]_X",
    },
  },

  /** Step 6: Contact. */
  contact: {
    emailDuration: 0.9,
    emailEase: "power3.out",
    emailScale: 1.08,
    typeSpeed: 0.028, // seconds per character in Status.log
    typeLineGap: 0.12,
    copiedDuration: 0.45,
    copiedEase: "back.out(3)",
  },

  /** Step 6: extras. */
  navbar: {
    hideAfter: 300, // px scrolled before the navbar may hide
    tolerance: 6, // ignore scroll jitter smaller than this
  },
  tilt: {
    max: 4, // degrees
    lift: -4,
    perspective: 900,
    duration: 0.35,
  },
  magnetic: {
    strength: 0.25, // fraction of the pointer offset the button follows
    max: 8,
    duration: 0.3,
  },
} as const;

export type SectionTone = keyof typeof motionConfig.transitions.tones;
