import { motion } from 'motion/react';
import { ChallengeBlock } from '../types';
import { Layers, Lightbulb, TrendingUp, Compass, CheckCircle2 } from 'lucide-react';

const challengesData: ChallengeBlock[] = [
  {
    block: 'Blok 1, Realiseren',
    title: 'Evenement organiseren bij Triple Threats',
    description: 'Het organiseren en uitvoeren van een volledig event voor Triple Threats in Haarlem. Dit project draaide om samenwerken met nieuwe klasgenoten, taken verdelen en communicatie coördineren binnen een krap budget en tijdsdruk.',
    focus: ['Samenwerken', 'Communicatie', 'Creativiteit'],
    results: {
      voldaan: 11,
      nietVoldaan: 1,
      eindcijfer: 6
    }
  },
  {
    block: 'Blok 2, Business Development',
    title: 'Salesstrategie voor Caffé Lusso',
    description: 'Het ontwikkelen van een complete salesstrategie voor Caffé Lusso, een premium koffiemerk in Amsterdam. Dit project richtte zich op doelgroepsegmentatie, commercieel denken en het voeren van een echt salesgesprek met een externe partij.',
    focus: ['Zelfsturing', 'Commercieel bewustzijn', 'Verantwoordelijkheidsbesef'],
    results: {
      voldaan: 6,
      nietVoldaan: 2,
      eindcijfer: 6
    }
  },
  {
    block: 'Blok 3, Waarde Creëren',
    title: 'Advies voor Bamboi',
    description: "Het onderzoeken van trends, toekomstscenario's en financiële doorrekeningen om een strategisch advies te schrijven voor Bamboi, een duurzaam bamboe wc-papiermerk. Dit project vroeg om analytisch denken, samenwerken onder druk en het vertalen van data naar een concreet advies.",
    focus: ['Zelfsturing', 'Nieuwsgierigheid', 'Communicatie'],
    results: {
      voldaan: 9,
      nietVoldaan: 4,
      eindcijfer: 7
    }
  },
  {
    block: 'Blok 4, Koers Bepalen',
    title: 'Strategisch advies voor Sheltersuit Foundation',
    description: 'Het opstellen van een strategisch marktadvies voor Sheltersuit Foundation over hoe zij jongeren effectief kunnen bereiken en activeren. Dit project vroeg om kritisch onderzoek, een onderbouwde persona en customer journey, en een helder eindadvies voor een maatschappelijke opdrachtgever.',
    focus: ['Kritisch denken', 'Zelfsturing', 'Verantwoordelijkheid'],
    results: {
      voldaan: 10,
      nietVoldaan: 1,
      eindcijfer: 'Niet bekend'
    }
  }
];

export default function Challenges() {
  
  // Custom indicators based on blocks
  const getBlockHeaderStyle = (index: number) => {
    switch (index) {
      case 0: return { 
        border: 'border-l-4 border-l-emerald-500', 
        bgTag: 'bg-emerald-50 text-emerald-800',
        icon: <Layers className="w-5 h-5 text-emerald-600" />
      };
      case 1: return { 
        border: 'border-l-4 border-l-blue-500', 
        bgTag: 'bg-blue-50 text-blue-800',
        icon: <TrendingUp className="w-5 h-5 text-blue-600" />
      };
      case 2: return { 
        border: 'border-l-4 border-l-amber-500', 
        bgTag: 'bg-amber-50 text-amber-800',
        icon: <Lightbulb className="w-5 h-5 text-amber-600" />
      };
      case 3: return { 
        border: 'border-l-4 border-l-purple-500', 
        bgTag: 'bg-purple-50 text-purple-800',
        icon: <Compass className="w-5 h-5 text-purple-600" />
      };
      default: return { 
        border: 'border-l-4 border-l-slate-400', 
        bgTag: 'bg-slate-50 text-slate-800',
        icon: <Layers className="w-5 h-5 text-slate-600" />
      };
    }
  };

  return (
    <section id="challenges" className="py-20 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-sage-100/50 text-sage-800 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <span>Portfolio</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-medium text-slate-900 tracking-tight">
            Mijn Vier Challenges
          </h2>
          <p className="text-slate-600 font-sans text-sm md:text-base leading-relaxed">
            Gedurende het eerste jaar heb ik vier intensieve blokken doorlopen. Elk blok had een unieke, 
            praktijkgerichte opdracht voor echte bedrijven en organisaties, waarbij verschillende CE-skills op de proef werden gesteld.
          </p>
        </div>

        {/* 2x2 Grid Desktop, Stacked on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {challengesData.map((item, index) => {
            const styles = getBlockHeaderStyle(index);
            return (
              <motion.div
                key={item.block}
                id={`challenge-card-${index}`}
                whileHover={{ 
                  y: -6, 
                  scale: 1.01,
                  boxShadow: "0 14px 30px -10px rgba(0, 0, 0, 0.08), 0 4px 12px -5px rgba(0, 0, 0, 0.03)"
                }}
                transition={{ type: "spring", stiffness: 400, damping: 28 }}
                className={`bg-white rounded-2xl p-6 lg:p-8 border border-slate-100 flex flex-col justify-between ${styles.border}`}
              >
                <div className="space-y-4">
                  {/* Badge & Icon Area */}
                  <div className="flex items-center justify-between">
                    <span className={`text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md ${styles.bgTag}`}>
                      {item.block}
                    </span>
                    {styles.icon}
                  </div>

                  {/* Title & Assignment */}
                  <div className="space-y-2">
                    <h3 className="text-lg md:text-xl font-display font-medium text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Focus Competencies Tags */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-850">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400 dark:text-slate-500 block mb-2.5">
                    Focus CE-skills:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {item.focus.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center space-x-1.5 text-xs font-medium text-slate-705 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/40 border border-slate-200/55 dark:border-slate-800/50 px-2.5 py-1 rounded-full"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-550 block" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Level Results & Final Grade Display */}
                {item.results && (
                  <div className="mt-5 p-3.5 rounded-xl bg-slate-50/70 dark:bg-[#16241e]/50 border border-slate-150/50 dark:border-slate-800/60 flex items-center justify-between text-xs font-sans">
                    <div className="space-y-0.5">
                      <span className="block text-[8.5px] uppercase tracking-wider font-extrabold text-slate-400 dark:text-slate-500">Behaalde Criteria</span>
                      <span className="font-semibold text-slate-755 dark:text-slate-300 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        <span>{item.results.voldaan} voldaan</span>
                        {item.results.nietVoldaan > 0 && (
                          <span className="text-rose-500 font-bold">({item.results.nietVoldaan} niet)</span>
                        )}
                      </span>
                    </div>
                    <div className="text-right space-y-0.5 border-l border-slate-200/60 dark:border-slate-800/60 pl-4">
                      <span className="block text-[8.5px] uppercase tracking-wider font-extrabold text-slate-400 dark:text-slate-500">Eindcijfer</span>
                      <span className={`inline-flex items-center justify-center font-display font-extrabold text-sm px-2.5 py-0.5 rounded-full text-white ${
                        index === 0 ? 'bg-emerald-500' :
                        index === 1 ? 'bg-blue-500' :
                        index === 2 ? 'bg-amber-500' : 'bg-purple-500'
                      }`}>
                        {item.results.eindcijfer}
                      </span>
                    </div>
                  </div>
                )}

                {/* Interactive Expand button link */}
                <div className="mt-5 pt-3.5 border-t border-dotted border-slate-100 dark:border-slate-800/50 flex justify-end">
                  <button
                    onClick={() => {
                      const id = index === 0 ? 'blok1' : index === 1 ? 'blok2' : index === 2 ? 'blok3' : 'blok4';
                      const event = new CustomEvent('navigate-to-block', { detail: id });
                      window.dispatchEvent(event);
                    }}
                    className="text-xs font-bold text-sage-600 dark:text-sage-400 hover:text-sage-700 dark:hover:text-sage-300 transition-colors inline-flex items-center gap-1 cursor-pointer group/btn"
                  >
                    <span>Bekijk volledige uitwerking</span>
                    <svg className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
