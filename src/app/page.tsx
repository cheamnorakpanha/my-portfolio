import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollControls from "@/components/ScrollControls";
import Ticker from "@/components/Ticker";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/motion/SmoothScroll";
import MotionRoot from "@/components/motion/MotionRoot";
import { motionConfig } from "@/lib/animation-config";
import { getProjectMedia } from "@/lib/project-media";
import Preloader from "@/components/motion/Preloader";
import ChapterIndicator from "@/components/motion/ChapterIndicator";
import ChapterMenu from "@/components/motion/ChapterMenu";
import Curtain from "@/components/motion/Curtain";
import { preloaderScript } from "@/lib/preloader-script";
import { motionLayer } from "@/lib/motion-config";

const { features } = motionLayer;

export default function Home() {
  // Which project images exist in public/projects/, worked out once at build time.
  const projectMedia = getProjectMedia();

  return (
    <div className="relative min-h-svh bg-background text-foreground antialiased">
      {/* First visit of a session: loader. Must come before any content so it runs before paint. */}
      {features.preloader && <script dangerouslySetInnerHTML={{ __html: preloaderScript }} />}
      {features.preloader && <Preloader />}
      {/* Page-load wipe: CSS only, never blocks the content underneath. */}
      <div
        className="intro-wipe"
        aria-hidden="true"
        style={{
          animationDuration: `${motionConfig.intro.duration}s`,
          animationDelay: `${motionConfig.intro.delay}s`,
        }}
      />
      <SmoothScroll />
      <CustomCursor />
      <ScrollControls />
      <Navbar />

      {/* overflow-x-clip: content waiting to slide in from the side must not widen the page. */}
      <main className="relative overflow-x-clip">
        <Hero />
        <Ticker />
        <About />
        <Skills />
        <Projects media={projectMedia} />
        <Experience />
        <Contact />
      </main>

      <Footer />
      {/* Last on purpose: its effects run after every section above has mounted. */}
      <MotionRoot />
      {/* Second motion layer. After MotionRoot, so its pins exist before these measure the page. */}
      {features.chapterIndicator && <ChapterIndicator />}
      {features.chapterMenu && <ChapterMenu />}
      <Curtain />
    </div>
  );
}
