import { CheckCircle, Target, ArrowRight } from 'lucide-react';

export default function Vakinhoudelijk() {
  return (
    <section id="coursework" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-sage-50 text-sage-800 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <span>Inhoud</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-medium text-slate-900 tracking-tight">
            Vakinhoudelijke verdieping
          </h2>
          <p className="text-slate-600 font-sans text-sm md:text-base leading-relaxed">
            Als commercieel econoom is het leggen van een stevig fundament cruciaal. 
            Dit overzicht toont wat ik het afgelopen jaar heb verankerd en waar de komende stappen liggen.
          </p>
        </div>

        {/* 2-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          
          {/* Column 1: Wat ik het meest geleerd heb */}
          <div 
            id="coursework-column-learned"
            className="bg-slate-50/50 rounded-2xl border border-slate-100 p-8 lg:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                  <CheckCircle className="w-5.5 h-5.5" />
                </div>
                <h3 className="text-xl font-display font-medium text-slate-900">
                  Wat ik het meest geleerd heb
                </h3>
              </div>

              <ul className="space-y-6">
                <li className="flex items-start space-x-4">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 text-xs mt-0.5 font-bold">✓</div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-slate-800">Commercieel denken</h4>
                    <span className="text-xs text-slate-500 block leading-relaxed">
                      Leren segmenteren van specifieke doelgroepen, opstellen van doordachte salesstrategieën, en positioneren van vernieuwende merken.
                    </span>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 text-xs mt-0.5 font-bold">✓</div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-slate-800">Trendanalyse & toekomstscenario's</h4>
                    <span className="text-xs text-slate-500 block leading-relaxed">
                      Het opsporen van macro- en micro-trends en deze doorvertalen naar kansrijke toekomstscenario’s voor verschillende sectoren.
                    </span>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 text-xs mt-0.5 font-bold">✓</div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-slate-800">Effectief AI-gebruik</h4>
                    <span className="text-xs text-slate-500 block leading-relaxed">
                      Inzetten van generatieve AI-modellen als efficiënte sparringpartner voor het structureren van ideeën, snelle analyses, en inspiratie.
                    </span>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 text-xs mt-0.5 font-bold">✓</div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-slate-800">Financiële analyses & verdienmodellen</h4>
                    <span className="text-xs text-slate-500 block leading-relaxed">
                      Doorrekenen van marges, opstellen van eenvoudige exploitatiebegrotingen en het bepalen van houdbare verdienmodellen.
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-200/50">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">
                Resultaat Jaar 1
              </span>
              <span className="text-xs text-slate-500 font-medium">
                Vlotte vertaling van theorie naar adviesrapporten voor o.a. Bamboi en Caffé Lusso.
              </span>
            </div>
          </div>

          {/* Column 2: Wat ik nog wil leren */}
          <div 
            id="coursework-column-goals"
            className="bg-slate-50/50 rounded-2xl border border-slate-100 p-8 lg:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                  <Target className="w-5.5 h-5.5" />
                </div>
                <h3 className="text-xl font-display font-medium text-slate-900">
                  Wat ik nog wil leren
                </h3>
              </div>

              <ul className="space-y-6">
                <li className="flex items-start space-x-4">
                  <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center shrink-0 text-xs mt-0.5 font-bold">→</div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-slate-800">Spreken in Duits en Engels</h4>
                    <span className="text-xs text-slate-500 block leading-relaxed">
                      Mezelf comfortabeler maken in professionele zakelijke talen. Met name mijn mondelinge communicatie versterken om makkelijk te netwerken.
                    </span>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center shrink-0 text-xs mt-0.5 font-bold">→</div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-slate-800">Scherper presenteren</h4>
                    <span className="text-xs text-slate-500 block leading-relaxed">
                      Niet alleen een vlot verhaal vertellen, maar op de plek zelf kritische feedback of onverwachte vragen overtuigend en scherp kunnen beantwoorden.
                    </span>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center shrink-0 text-xs mt-0.5 font-bold">→</div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-slate-800">Commercieel bewustzijn uitbouwen</h4>
                    <span className="text-xs text-slate-500 block leading-relaxed">
                      Dit concept nog actiever toepassen in mijn bijbanen en stages. De geleerde salesstrategieën echt toetsen aan de weerbarstige marktpraktijk.
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-200/50">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">
                Focus voor Jaar 2
              </span>
              <span className="text-xs text-slate-500 font-medium">
                Klaarstomen voor niveau 2 challenges en verbreding binnen internationale CE-routes.
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
