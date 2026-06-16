import { useState, useEffect } from 'react';
import { Compass, Edit, Calendar, BookOpen, AlertCircle, Save } from 'lucide-react';

export default function FutureScope() {
  const defaultChallengesText = 
    "In jaar 2 ga ik aan de slag met complexere vraagstukken. Ik wil mijn focus leggen op " +
    "het strategisch vertalen van data naar concrete groeiplannen. Daarnaast wil ik grotere rollen pakken " +
    "binnen teamwork en mijn ADD-organisatiesystemen (zoals de wekelijkse evaluaties) structureel handhaven " +
    "zodat de start van niveau 2 meteen soepel verloopt.";

  const [challengesText, setChallengesText] = useState(() => {
    const saved = localStorage.getItem('daan_challenges_lvl2');
    return saved !== null ? saved : defaultChallengesText;
  });

  const [isSavedNotify, setIsSavedNotify] = useState(false);

  useEffect(() => {
    localStorage.setItem('daan_challenges_lvl2', challengesText);
  }, [challengesText]);

  const handleReset = () => {
    if (window.confirm("Weet je zeker dat je de tekst wilt herstellen naar de standaard?")) {
      setChallengesText(defaultChallengesText);
      setIsSavedNotify(true);
      setTimeout(() => setIsSavedNotify(false), 2000);
    }
  };

  return (
    <section id="level2" className="py-20 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-sage-100/50 text-sage-800 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <span>Toekomst</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-medium text-slate-900 tracking-tight block">
            Naar niveau 2
          </h2>
          <p className="text-slate-600 font-sans text-sm md:text-base leading-relaxed">
            Met de opgedane lessen en bewezen groei uit het eerste jaar blik ik vooruit. 
            Hier leg ik mijn vizier op de uitdagingen van niveau 2 en mijn concrete SMARTi-leerdoelen.
          </p>
        </div>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column (Challanges niveau 2): Occupies 5 cols */}
          <div 
            id="level2-challenges-editor"
            className="lg:col-span-5 bg-white rounded-2xl border border-slate-100 p-6 lg:p-8 flex flex-col justify-between shadow-3xs"
          >
            <div className="space-y-4 flex-grow flex flex-col">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-sage-50 text-sage-700 flex items-center justify-center">
                    <Compass className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="font-display font-semibold text-base text-slate-900">
                    Challenges niveau 2
                  </h3>
                </div>
                <Edit className="w-3.5 h-3.5 text-slate-350" />
              </div>



              {/* Editable note card */}
              <div className="flex-grow flex flex-col pt-2 min-h-[180px]">
                <textarea
                  id="daan-level2-textarea"
                  value={challengesText}
                  onChange={(e) => {
                    setChallengesText(e.target.value);
                    setIsSavedNotify(true);
                    // Debounce state clean
                    const t = setTimeout(() => setIsSavedNotify(false), 1500);
                    return () => clearTimeout(t);
                  }}
                  placeholder="Typ hier de planning voor niveau 2 challenges..."
                  className="w-full flex-grow p-4 text-sm text-slate-700 bg-slate-50/50 border border-slate-200/60 rounded-xl focus:bg-white focus:border-sage-400 focus:ring-1 focus:ring-sage-200/50 outline-none transition-all resize-none font-sans leading-relaxed"
                />
              </div>
            </div>

            {/* Footer with actions/notifications */}
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full transition-colors duration-300 ${isSavedNotify ? 'bg-emerald-500 animate-ping' : 'bg-slate-300'}`} />
                <span className="text-[10px] text-slate-400 font-mono">
                  {isSavedNotify ? 'Opgeslagen...' : 'In sync met browser'}
                </span>
              </div>
              <button
                id="reset-challenges-btn"
                onClick={handleReset}
                className="text-[10px] uppercase font-bold tracking-wider text-slate-405 hover:text-sage-700 transition-colors"
              >
                Herstel Standaard
              </button>
            </div>
          </div>

          {/* Right Column (SMARTi-leerdoelen): Occupies 7 cols */}
          <div 
            id="level2-smart-goals"
            className="lg:col-span-7 bg-white rounded-2xl border border-slate-100 p-6 lg:p-8 flex flex-col justify-between shadow-3xs"
          >
            <div className="space-y-6">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center">
                  <Calendar className="w-4.5 h-4.5" />
                </div>
                <h3 className="font-display font-semibold text-col base text-slate-900">
                  SMARTi-leerdoelen
                </h3>
              </div>

              {/* Three Specific SMARTi Target blocks (Requested texts) */}
              <div className="space-y-4">
                
                {/* Goal 1 */}
                <div className="p-4 bg-slate-50/30 rounded-xl border border-slate-100/65 flex items-start space-x-3.5 hover:border-emerald-100 transition-all">
                  <div className="w-6 h-6 rounded-md bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-emerald-700 block">Administratie & Structuur</span>
                    <p className="text-sm font-sans text-slate-700 leading-relaxed">
                      Elke vrijdag na de laatste les 15 minuten portflow bijwerken, direct vanaf week 1.
                    </p>
                  </div>
                </div>

                {/* Goal 2 */}
                <div className="p-4 bg-slate-50/30 rounded-xl border border-slate-100/65 flex items-start space-x-3.5 hover:border-emerald-100 transition-all">
                  <div className="w-6 h-6 rounded-md bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-emerald-700 block">Feedback & Evaluatie</span>
                    <p className="text-sm font-sans text-slate-700 leading-relaxed">
                      Elke twee weken een kort gesprek met een docent over mijn voortgang, ook als het goed gaat.
                    </p>
                  </div>
                </div>

                {/* Goal 3 */}
                <div className="p-4 bg-slate-50/30 rounded-xl border border-slate-100/65 flex items-start space-x-3.5 hover:border-emerald-100 transition-all">
                  <div className="w-6 h-6 rounded-md bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-emerald-700 block">Kritische Dialoog</span>
                    <p className="text-sm font-sans text-slate-700 leading-relaxed">
                      Elke presentatie voorbereiden met minimaal drie kritische vragen die ik mijzelf stel over mijn eigen werk.
                    </p>
                  </div>
                </div>

              </div>

            </div>

            <div className="mt-8 pt-4 border-t border-slate-50 text-slate-400 text-[11px] leading-relaxed flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-slate-300 shrink-0" />
              <span>Deze doelen tackelen direct mijn ADD-impulsiviteit door automatische routines en check-ins vast te leggen.</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
