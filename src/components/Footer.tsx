import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="portflow" className="bg-slate-900 text-white relative">
      
      {/* Decorative colored visual elements inside footer */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-orange-500" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center relative z-10">
        
        {/* Closing Reflective Quote */}
        <div className="max-w-3xl mx-auto mb-12">
          <p className="text-xl md:text-3xl font-display font-light leading-relaxed text-slate-100 italic tracking-tight" id="footer-closing-quote">
            "Vorig schooljaar schreef ik mij uit bij mijn eerste studie. Dit jaar sluit ik mijn eerste jaar CE af met groei op alle twaalf CE-skills, een zeer goed voor mijn Engels, en het besef dat structuur en een positieve mindset voor mij alles zijn. Ik kom echt van niets naar iets. En dat is nog maar het begin."
          </p>
        </div>

        {/* Traditional Copyright Footer Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div className="flex flex-col items-center sm:items-start space-y-1">
            <span className="font-semibold text-slate-300">Daan Bosscha, Reflectie Website</span>
            <span>Commerciële Economie | Hogeschool van Amsterdam (HvA)</span>
          </div>
          <div className="flex items-center space-x-2 text-slate-500">
            <span>Gemaakt met</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
            <span>voor de HvA assessoren © 2026</span>
          </div>
        </div>

      </div>

    </footer>
  );
}
