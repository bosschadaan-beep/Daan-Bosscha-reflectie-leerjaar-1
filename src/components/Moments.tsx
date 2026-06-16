import { ReactNode } from 'react';
import { BookOpen, MapPin, Sparkles, Briefcase, HelpCircle, CheckSquare } from 'lucide-react';

interface MomentItem {
  block: string;
  context: string;
  quote: string;
  icon: ReactNode;
  accentBg: string;
  accentText: string;
}

const timelineMoments: MomentItem[] = [
  {
    block: 'Blok 1, Het Organiseren',
    context: 'Praktijkervaring bij Evenementenbureau TTT',
    quote: 'Het event organiseren was iets totaal nieuws. Op het moment dat er 20 gasten stonden te lachen in TTT, besefte ik dat je als eerstejaars student al iets neer kunt zetten.',
    icon: <Sparkles className="w-5 h-5" />,
    accentBg: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    accentText: 'text-emerald-800'
  },
  {
    block: 'Blok 2, De Doorbraak',
    context: 'Actieve rol oppakken in projectgroep Marktonderzoek',
    quote: 'Tijdens Blok 2 merkte ik dat mijn neiging om de kat uit de boom te kijken de groep afremde. Ik besloot in te grijpen en nam de leiding over de interviews, wat leidde tot hernieuwd vertrouwen.',
    icon: <BookOpen className="w-5 h-5" />,
    accentBg: 'bg-amber-50 text-amber-700 border-amber-100',
    accentText: 'text-amber-800'
  },
  {
    block: 'Blok 3, De Inspiratie',
    context: 'Bedrijfsbezoek bij mijn vader (Sales & Carrièrepad)',
    quote: 'Het bedrijfsbezoek bij mijn vader zette mij aan het denken over sales als carrièrepad. Ik zag hoe belangrijk voorbereiding is, ook als het er vanzelfsprekend uitziet.',
    icon: <Briefcase className="w-5 h-5" />,
    accentBg: 'bg-blue-50 text-blue-700 border-blue-100',
    accentText: 'text-blue-800'
  },
  {
    block: 'Blok 4, Het Kwartje',
    context: 'Kritisch Denken bij de Customer Journey voor Sheltersuit',
    quote: "De customer journey voor Sheltersuit was het moment dat Zakaria zei: 'Iets zien wat niet klopt is ook kritisch denken.' Dat klikte voor mij, en ik leverde het opnieuw in. Het resultaat: een zeer goed.",
    icon: <CheckSquare className="w-5 h-5" />,
    accentBg: 'bg-indigo-50 text-indigo-700 border-indigo-100',
    accentText: 'text-indigo-800'
  }
];

export default function Moments() {
  return (
    <section id="moments" className="py-20 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-sage-100/50 text-sage-800 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <span>Inspiratie</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-medium text-slate-900 tracking-tight">
            Meest memorabele momenten
          </h2>
          <p className="text-slate-600 font-sans text-sm md:text-base leading-relaxed">
            Echte groei ontstaat vaak op onverwachte momenten, zoals een gesprek, een succeservaring, 
            of een bedrijfsbezoek dat ineens de deuren opent naar nieuwe inzichten.
          </p>
        </div>

        {/* Timeline Structure */}
        <div id="timeline-container" className="relative max-w-3xl mx-auto">
          
          {/* Vertical Connecting Line */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-slate-200 -translate-x-1/2 hidden md:block" />
          <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-slate-200 md:hidden" />

          {/* Timeline Nodes */}
          <div className="space-y-12 md:space-y-16">
            {timelineMoments.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={item.block} 
                  id={`timeline-node-${idx}`}
                  className={`relative flex flex-col md:flex-row items-stretch ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  
                  {/* Timeline Node Center Badge */}
                  {/* Mobile style: left 6 offset, Desktop style: center 1/2 offset */}
                  <div className="absolute left-6 md:left-1/2 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-3xs flex items-center justify-center -translate-x-1/2 z-10 text-slate-500 hover:text-sage-700 hover:border-sage-400 transition-colors duration-200">
                    {item.icon}
                  </div>

                  {/* Left or Right Content Box depending on layout alignment */}
                  <div className="w-full md:w-1/2 pl-16 md:pl-0 flex flex-col justify-center">
                    <div className={`p-6 md:p-8 bg-white border border-slate-100 rounded-2xl shadow-3xs transition-transform hover:scale-[1.01] ${
                      isEven ? 'md:mr-10' : 'md:ml-10'
                    }`}>
                      
                      {/* Label of active block / sprint */}
                      <div className="flex items-center justify-between mb-3.5">
                        <span className={`text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded border ${item.accentBg}`}>
                          {item.block}
                        </span>
                      </div>

                      {/* Heading Event/Context */}
                      <h4 className="text-sm font-sans font-bold text-slate-400 mb-4 tracking-tight">
                        {item.context}
                      </h4>

                      {/* Block quote */}
                      <p className="text-slate-700 font-display text-sm md:text-base leading-relaxed italic border-l-2 border-slate-200 pl-4 py-1">
                        "{item.quote}"
                      </p>

                    </div>
                  </div>

                  {/* Empty Spacer on other side in Desktop */}
                  <div className="hidden md:block w-1/2" />

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
