/**
 * Settings for the second motion layer: preloader, chapters, curtain, drag rails,
 * cursor labels and hover polish. The first layer (smooth scroll, pins, reveals) keeps
 * its own settings in animation-config.ts; media queries are shared from there.
 *
 * Durations are in seconds, distances in px unless noted.
 */
export const motionLayer = {
  /** Switch a whole feature off here. */
  features: {
    preloader: true,
    chapterIndicator: true,
    chapterMenu: true,
    chapterIntro: true,
    /** Accent bar that crosses the screen when a nav link or menu item is used. */
    curtain: true,
    drag: true,
    /** "View" / "Drag" / "Copy" labels on the custom cursor. */
    cursor: true,
    /** Button fill sweep, image zoom and the alternate-image iris. */
    hoverPolish: true,
    imageReveal: true,
    /** Not built: the site has a single route. Project details open in a dialog. */
    routeTransition: false,
  },

  /** Numbered sections, in page order. `id` is the section's element id. */
  chapters: [
    { id: "about", number: "01", title: "About", note: "Thesis, toolkit and principles", accent: "var(--glitch-c)" },
    { id: "skills", number: "02", title: "Skills", note: "Featured skills and categories", accent: "var(--signal)" },
    { id: "projects", number: "03", title: "Projects", note: "HRD Intelligence · SnapPOS", accent: "var(--glitch-r)" },
    { id: "experience", number: "04", title: "Experience", note: "Work log, education, certifications", accent: "var(--glitch-c)" },
    { id: "contact", number: "05", title: "Contact", note: "Email, LinkedIn, GitHub, CV", accent: "var(--signal)" },
  ],

  preloader: {
    /** sessionStorage key: the loader runs once per tab session. */
    sessionKey: "np:loaded",
    name: "CHEAM NORAKPANHA",
    countDuration: 1.1, // 0 -> 90 while assets load
    mobileCountDuration: 0.6,
    maxWait: 1.5, // stop waiting for fonts and the hero image after this
    finishDuration: 0.25, // 90 -> 100
    exitDuration: 0.9,
    exitEase: "power4.inOut",
    heroLead: 0.35, // the hero text reveal starts this long into the exit
    reducedFade: 0.3, // reduced motion: plain fade, no counter
  },

  indicator: {
    start: "top 55%", // a chapter becomes current when its top passes this line
    swapDuration: 0.45, // out and back in, together
  },

  menu: {
    openDuration: 0.7,
    mobileOpenDuration: 0.45,
    closeDuration: 0.4,
    ease: "power4.inOut",
    itemDuration: 0.6,
    itemStagger: 0.06,
    itemEase: "power4.out",
  },

  intro: {
    start: "top 80%",
    duration: 0.8,
    ease: "power4.out",
    lineStagger: 0.08,
    numberDrift: 90, // the giant number drifts in from this far to the right
  },

  curtain: {
    cover: 0.4,
    clear: 0.5,
    hold: 0.05, // fully covered for this long while the page jumps
    ease: "power4.inOut",
  },

  rail: {
    snapDuration: 0.45,
    ease: "power3.out",
    edgeResistance: 0.8, // 0..1, how hard the ends resist being pulled past
    minimumMovement: 6, // px before a press counts as a drag, so links stay clickable
  },

  cursor: {
    labelLerp: 0.22, // 0..1, how quickly the label disc grows and shrinks
  },

  imageReveal: {
    scale: 1.15,
    duration: 0.9,
    ease: "power3.out",
    threshold: 0.15, // share of the frame on screen before it reveals
  },
} as const;

export type Chapter = (typeof motionLayer.chapters)[number];
