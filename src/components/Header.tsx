import { useState, useEffect } from 'react';
import { Menu, X, BookOpen, Sun, Moon } from 'lucide-react';

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#hero' },
  { label: 'Over Mij', href: '#about' },
  { label: 'CE-Skills', href: '#skills' },
  { label: 'Challenges', href: '#challenges' },
  { label: 'Cijfers', href: '#progress' },
  { label: 'Zelfinzicht', href: '#learnings' },
  { label: 'Momenten', href: '#moments' },
  { label: 'Vakinhoudelijk', href: '#coursework' },
  { label: 'Niveau 2', href: '#level2' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileChallengesOpen, setMobileChallengesOpen] = useState(false);
  const [theme, setTheme] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-xs py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand */}
          <a 
            id="header-brand-logo"
            href="#hero" 
            className="flex items-center space-x-2.5 group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-sage-600 flex items-center justify-center text-white font-display font-bold text-sm shadow-xs transition-transform group-hover:scale-105">
              DB
            </div>
            <div className="flex flex-col">
              <span className="font-display font-medium text-slate-900 text-sm tracking-tight leading-none">
                Daan Bosscha
              </span>
              <span className="text-[10px] text-slate-500 font-medium tracking-wide">
                Commerciële Economie
              </span>
            </div>
          </a>

          {/* Desktop Navigation Link Menu */}
          <nav id="desktop-nav-menu" className="hidden md:flex items-center space-x-1.5">
            {NAV_LINKS.map((link) => {
              if (link.label === 'Challenges') {
                return (
                  <div 
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      onClick={() => {
                        setDropdownOpen(!dropdownOpen);
                        const event = new CustomEvent('navigate-to-block', { detail: null });
                        window.dispatchEvent(event);
                        setTimeout(() => {
                          const el = document.getElementById('challenges');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }, 50);
                      }}
                      className="text-xs font-semibold px-3 py-2 rounded-lg text-slate-600 hover:text-sage-700 dark:hover:text-sage-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all font-sans cursor-pointer flex items-center space-x-1"
                    >
                      <span>Challenges</span>
                      <svg className={`w-3 h-3 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {/* Dropdown Card */}
                    <div className={`absolute left-1/2 -translate-x-1/2 top-full mt-1 w-64 bg-white dark:bg-[#121c17] rounded-xl border border-slate-100 dark:border-slate-800 shadow-md p-2 space-y-1 transition-all duration-200 ${
                      dropdownOpen 
                        ? 'opacity-100 translate-y-0 pointer-events-auto' 
                        : 'opacity-0 -translate-y-1 pointer-events-none'
                    }`}>
                      {[
                        { id: 'blok1', label: 'Blok 1: Realiseren', desc: 'Triple Threats Evenement' },
                        { id: 'blok2', label: 'Blok 2: Business Dev.', desc: 'Caffé Lusso Sales' },
                        { id: 'blok3', label: 'Blok 3: Waarde Creëren', desc: 'Bamboi Marketing' },
                        { id: 'blok4', label: 'Blok 4: Koers Bepalen', desc: 'Sheltersuit Advies' },
                      ].map((blockItem) => (
                        <button
                          key={blockItem.id}
                          onClick={() => {
                            setDropdownOpen(false);
                            const event = new CustomEvent('navigate-to-block', { detail: blockItem.id });
                            window.dispatchEvent(event);
                          }}
                          className="w-full text-left p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 group/item cursor-pointer block"
                        >
                          <div className="text-xs font-bold font-sans text-slate-800 dark:text-slate-200 group-hover/item:text-sage-700 dark:group-hover/item:text-sage-300">
                            {blockItem.label}
                          </div>
                          <div className="text-[10px] text-slate-400 dark:text-slate-500 font-sans mt-0.5 truncate">
                            {blockItem.desc}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    const event = new CustomEvent('navigate-to-block', { detail: null });
                    window.dispatchEvent(event);
                  }}
                  className="text-xs font-semibold px-3 py-2 rounded-lg text-slate-600 hover:text-sage-700 dark:hover:text-sage-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all font-sans"
                >
                  {link.label}
                </a>
              );
            })}
            
            {/* Desktop Theme Switcher */}
            <button
              onClick={toggleTheme}
              className="ml-2 p-2 rounded-lg text-slate-600 hover:text-sage-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all cursor-pointer flex items-center justify-center border border-slate-100/50 dark:border-slate-800"
              title={theme === 'dark' ? 'Wissel naar licht' : 'Wissel naar donker'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-sage-600" />}
            </button>
          </nav>

          {/* Mobile Actions Container (Theme toggle + Menu button) */}
          <div className="flex items-center space-x-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-600 hover:text-sage-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
              aria-label="Wissel thema"
            >
              {theme === 'dark' ? <Sun className="w-4.5 h-4.5 text-amber-500" /> : <Moon className="w-4.5 h-4.5 text-sage-600" />}
            </button>
            <button
              id="mobile-nav-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-sage-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

       {/* Mobile Navigation Drawer Overlay */}
      {mobileMenuOpen && (
        <div id="mobile-nav-drawer" className="md:hidden bg-white/95 dark:bg-[#111a15]/95 backdrop-blur-lg border-b border-slate-100 dark:border-slate-800 shadow-md">
          <nav className="flex flex-col space-y-1.5 px-4 pt-3 pb-6 border-t border-slate-50 dark:border-slate-800/40">
            {NAV_LINKS.map((link) => {
              if (link.label === 'Challenges') {
                return (
                  <div key={link.href} className="flex flex-col">
                    <button
                      onClick={() => setMobileChallengesOpen(!mobileChallengesOpen)}
                      className="text-sm font-semibold px-3.5 py-2.5 rounded-lg text-slate-600 dark:text-slate-350 hover:text-sage-700 dark:hover:text-sage-300 hover:bg-sage-50 dark:hover:bg-slate-800/40 transition-colors flex items-center justify-between text-left cursor-pointer"
                    >
                      <span>Challenges</span>
                      <svg className={`w-4 h-4 transition-transform duration-200 ${mobileChallengesOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    
                    {/* Collapsible Sublist */}
                    {mobileChallengesOpen && (
                      <div className="pl-4 pr-2 py-1 flex flex-col space-y-1 bg-slate-50/40 dark:bg-slate-900/20 rounded-xl border border-slate-100/50 dark:border-slate-800/20">
                        {[
                          { id: 'blok1', label: 'Blok 1: Realiseren' },
                          { id: 'blok2', label: 'Blok 2: Business Dev.' },
                          { id: 'blok3', label: 'Blok 3: Waarde Creëren' },
                          { id: 'blok4', label: 'Blok 4: Koers Bepalen' },
                        ].map((blockItem) => (
                          <button
                            key={blockItem.id}
                            onClick={() => {
                              setMobileMenuOpen(false);
                              setMobileChallengesOpen(false);
                              const event = new CustomEvent('navigate-to-block', { detail: blockItem.id });
                              window.dispatchEvent(event);
                            }}
                            className="text-xs font-semibold py-2 px-3 text-left rounded-lg text-slate-500 dark:text-slate-400 hover:text-sage-700 dark:hover:text-sage-300 hover:bg-sage-50 dark:hover:bg-slate-800/50 cursor-pointer block"
                          >
                            {blockItem.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    const event = new CustomEvent('navigate-to-block', { detail: null });
                    window.dispatchEvent(event);
                  }}
                  className="text-sm font-semibold px-3.5 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:text-sage-700 dark:hover:text-sage-300 hover:bg-sage-50 dark:hover:bg-slate-800/40 transition-colors"
                >
                  {link.label}
                </a>
              );
            })}

          </nav>
        </div>
      )}
    </header>
  );
}
