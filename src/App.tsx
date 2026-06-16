import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import RadarChart from './components/RadarChart';
import Challenges from './components/Challenges';
import KeyLearnings from './components/KeyLearnings';
import Moments from './components/Moments';
import Vakinhoudelijk from './components/Vakinhoudelijk';
import FutureScope from './components/FutureScope';
import Footer from './components/Footer';
import ChallengeDetail from './components/ChallengeDetail';
import ProgressAndGrades from './components/ProgressAndGrades';

export default function App() {
  const [activeBlock, setActiveBlock] = useState<string | null>(null);

  useEffect(() => {
    const handleNavigation = (e: Event) => {
      const blockId = (e as CustomEvent).detail;
      if (blockId) {
        setActiveBlock(blockId);
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        setActiveBlock(null);
      }
    };
    window.addEventListener('navigate-to-block', handleNavigation);
    return () => window.removeEventListener('navigate-to-block', handleNavigation);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const fadeInProps = {
    initial: { opacity: 0, y: 35 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }
  };

  // Reusable subtle horizontal dashed-line divider aligned with the main container boundaries
  const SectionDivider = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 pointer-events-none select-none">
      <div className="border-t-2 border-dashed border-slate-200/60 w-full" />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fcfdfc] antialiased">
      
      {/* Horizontal Scroll Progress Bar */}
      <motion.div
        id="scroll-progress-bar"
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-orange-500 origin-[0%]"
        style={{ scaleX, zIndex: 9999 }}
      />

      {/* Sticky Top Navigation Bar */}
      <Header />

      {activeBlock ? (
        <ChallengeDetail 
          blockId={activeBlock} 
          onBack={() => {
            setActiveBlock(null);
            setTimeout(() => {
              const el = document.getElementById('challenges');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }} 
        />
      ) : (
        /* Main Single-View Page Sections */
        <main className="relative">
          
          {/* Section 1: Hero Intro */}
          <Hero />

          <SectionDivider />

          {/* Section 1.5: Over Mij / Introductie */}
          <motion.div 
            id="about" 
            className="scroll-mt-24"
            {...fadeInProps}
          >
            <AboutMe />
          </motion.div>

          <SectionDivider />

          {/* Section 2: Spinnenweb Radar Chart (12 CE Skills) */}
          {/* scroll-mt-24 gives padding-top offset on anchor link jumps to avoid sticking navbar overlap */}
          <motion.section 
            id="skills" 
            className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
            {...fadeInProps}
          >
            <RadarChart />
          </motion.section>

          <SectionDivider />

          {/* Section 3: Mijn Vier Challenges (2x2 Projects overview) */}
          <motion.div 
            id="challenges" 
            className="scroll-mt-24"
            {...fadeInProps}
          >
            <Challenges />
          </motion.div>

          <SectionDivider />

          {/* Section 3.5: Progressie & Cijfers (Data visualization) */}
          <motion.div 
            id="progress" 
            className="scroll-mt-24"
            {...fadeInProps}
          >
            <ProgressAndGrades />
          </motion.div>

          <SectionDivider />

          {/* Section 4: Wat ik geleerd heb (Strengths, Pride, ADD Coping) */}
          <motion.div 
            id="learnings" 
            className="scroll-mt-24"
            {...fadeInProps}
          >
            <KeyLearnings />
          </motion.div>

          <SectionDivider />

          {/* Section 5: Momenten die belangstelling wekten (Interactive vertical timeline) */}
          <motion.div 
            id="moments" 
            className="scroll-mt-24"
            {...fadeInProps}
          >
            <Moments />
          </motion.div>

          <SectionDivider />

          {/* Section 6: Vakinhoudelijke verdieping (Core learnings & Next skills) */}
          <motion.div 
            id="coursework" 
            className="scroll-mt-24"
            {...fadeInProps}
          >
            <Vakinhoudelijk />
          </motion.div>

          <SectionDivider />

          {/* Section 7: Naar niveau 2 (Challenges editor note + SMARTi targets) */}
          <motion.div 
            id="level2" 
            className="scroll-mt-24"
            {...fadeInProps}
          >
            <FutureScope />
          </motion.div>

        </main>
      )}

      {/* Section 8: Slottekst, CTAs, Portflow Integration & Copyright Footer info */}
      <Footer />

    </div>
  );
}
