import { motionConfig, type SectionTone as Tone } from "@/lib/animation-config";

/**
 * A faint tint over a section's background that fades in while the section is active
 * (see sectionTones in src/animations/transitions.ts). The parent section needs
 * `relative isolate` so this sits above its background and below its content.
 */
export default function SectionTone({ tone }: { tone: Tone }) {
  return (
    <div
      data-tone
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 opacity-0"
      style={{ backgroundColor: motionConfig.transitions.tones[tone] }}
    />
  );
}
