import { Zap, Award, Key, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function KeyLearnings() {
  return (
    <section id="learnings" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-sage-50 text-sage-800 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <span>Inzichten</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-medium text-slate-900 tracking-tight">
            Wat ik over mezelf geleerd heb
          </h2>
          <p className="text-slate-600 font-sans text-sm md:text-base leading-relaxed">
            Persoonlijke ontwikkeling gaat niet alleen over vakkennis, maar vooral over zelfinzicht. 
            Dit jaar leverde mij diepe lessen op over mijn kwaliteiten, trots en werkethiek.
          </p>
        </div>

        {/* 3-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Mijn Kracht */}
          <div
            id="learning-block-strength"
            className="flex flex-col bg-slate-50/40 rounded-2xl p-6 lg:p-8 border border-slate-100 hover:border-emerald-200 hover:bg-white transition-all hover:shadow-xs group"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold shadow-2xs group-hover:bg-emerald-600 group-hover:text-white transition-all">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-display font-medium text-lg text-slate-900 flex items-center gap-1.5">
                <span>💪 Mijn kracht</span>
              </h3>
            </div>
            
            <p className="text-slate-600 font-sans text-sm leading-relaxed flex-grow">
              "Ik ben van nature communicatief sterk, neem snel de leiding en houd contact. Dat merkte ik al in blok 1, toen ik in het team de taken verdeelde en iedereen aanstuurde, hoewel ik dacht dat ik dat niet kon."
            </p>
            
            <div className="mt-6 pt-4 border-t border-slate-100/60 flex items-center text-xs font-semibold text-emerald-700">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2 block" />
              <span>Natuurlijk Leiderschap & Coördinatie</span>
            </div>
          </div>

          {/* Card 2: Trots */}
          <div
            id="learning-block-pride"
            className="flex flex-col bg-slate-50/40 rounded-2xl p-6 lg:p-8 border border-slate-100 hover:border-blue-200 hover:bg-white transition-all hover:shadow-xs group"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold shadow-2xs group-hover:bg-blue-600 group-hover:text-white transition-all">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-display font-medium text-lg text-slate-900 flex items-center gap-1.5">
                <span>🏆 Waar ik trots op ben</span>
              </h3>
            </div>
            
            <p className="text-slate-600 font-sans text-sm leading-relaxed flex-grow">
              "Van een voldoende naar een zeer goed in één sprint, mijn Engels presentatie waarbij Jason zei: <span className="font-medium text-slate-800">'To be confident is one thing. But to be confident and presenting like this is something you can be really proud of.'</span> En het feit dat ik überhaupt dit jaar heb doorgezet."
            </p>
            
            <div className="mt-6 pt-4 border-t border-slate-100/60 flex items-center text-xs font-semibold text-blue-700">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2 block" />
              <span>Spreekvaardigheid & Doorbettingsvermogen</span>
            </div>
          </div>

          {/* Card 3: Inzicht & Leerpunt ADD */}
          <div
            id="learning-block-add"
            className="flex flex-col bg-slate-50/40 rounded-2xl p-6 lg:p-8 border border-slate-100 hover:border-orange-200 hover:bg-white transition-all hover:shadow-xs group"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center font-bold shadow-2xs group-hover:bg-orange-600 group-hover:text-white transition-all">
                <Key className="w-5 h-5" />
              </div>
              <h3 className="font-display font-medium text-lg text-slate-900 flex items-center gap-1.5">
                <span>🔑 Wat ik geleerd heb</span>
              </h3>
            </div>
            
            <p className="text-slate-600 font-sans text-sm leading-relaxed flex-grow">
              "Mijn ADD zorgt ervoor dat ik een goede structuur nodig heb en dat ik lang in een negatieve gedachte kan blijven hangen na een tegenslag. Dit jaar heb ik geleerd dat systemen (een whiteboard, een checklist, visualisatie) het verschil maken, en niet wilskracht op het moment zelf."
            </p>
            
            <div className="mt-6 pt-4 border-t border-slate-100/60 flex items-center text-xs font-semibold text-orange-700">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mr-2 block" />
              <span>Systemen vs. Wilskracht (ADD)</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
