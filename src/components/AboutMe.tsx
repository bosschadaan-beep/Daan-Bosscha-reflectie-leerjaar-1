import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, GraduationCap, Copy, Check, Calendar, Sparkles, Send, Globe, Heart, Compass } from 'lucide-react';
import daanProfilePic from '../assets/images/regenerated_image_1781426679271.jpg';

export default function AboutMe() {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'motivatie' | 'ambitie' | 'kracht'>('motivatie');
  const emailAddress = "Daan.bosscha@hva.nl";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabContents = {
    motivatie: {
      title: "Mijn Motivatie & Passie",
      text: "Commerciële Economie is voor mij de perfecte mix van marketing, sales en creativiteit. Ik vind het fascinerend om te onderzoeken waar de sterktes en zwaktes van een bedrijf zich bevinden.",
      icon: <Heart className="w-5 h-5 text-emerald-600" />
    },
    ambitie: {
      title: "Toekomst & Ambities",
      text: "De komende jaren wil ik me verder specialiseren in eventorganisatie en innovatieve marketingstrategieën. De overstap naar Jaar 2 (Niveau 2) is voor mij de ultieme kans om meer de diepte in te gaan, grotere projecten te leiden en strategische beslissingen te nemen. Mijn doel is om uitdagende stages te lopen bij toonaangevende bureaus waar sport en business samenkomen.",
      icon: <Compass className="w-5 h-5 text-indigo-600" />
    },
    kracht: {
      title: "Mijn Kernkrachten",
      text: "Dit jaar heeft me geleerd dat ik een rasechte 'verbinder' ben. In groepen breng ik energie, herstel ik de communicatie bij knelpunten en zorg ik voor daadkracht als plannen dreigen te stagneren. Waar ik vorig jaar nog weleens de kat uit de boom keek, ben ik nu degene die de leiding pakt en snel schakelt om resultaat te boeken.",
      icon: <Sparkles className="w-5 h-5 text-sage-600" />
    }
  };

  return (
    <section 
      id="about" 
      className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative overflow-hidden"
    >
      {/* Visual background design element */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-sage-50/50 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Header section with brand typography */}
      <div className="text-center mb-16">
        <span className="text-xs font-bold tracking-widest text-sage-600 uppercase">
          Wie Ben Ik?
        </span>
        <h2 className="text-4xl md:text-5xl font-display text-slate-900 mt-2 tracking-tight">
          Even Voorstellen
        </h2>
        <div className="w-12 h-1 bg-sage-500 mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Portrait and Digital Card */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          
          {/* Portrait Container */}
          <div className="flex flex-col items-center">
            <div 
              className="relative max-w-sm mx-auto w-full aspect-square rounded-2xl overflow-hidden shadow-md bg-white border border-slate-100 p-2.5 transition-all duration-300"
            >
              {/* Badge indicator */}
              <div className="absolute top-4 left-4 z-10 bg-slate-900/80 backdrop-blur-xs text-white font-sans text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full shadow-xs">
                HvA Student
              </div>
              
              <img 
                src={daanProfilePic} 
                alt="Daan Bosscha Portret" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
          </div>

          {/* Premium Digital Business Card */}
          <div className="bg-gradient-to-br from-white to-slate-50 border border-slate-150 rounded-2xl p-6 shadow-xs relative overflow-hidden max-w-sm mx-auto w-full">
            
            {/* Inner background grid design */}
            <div className="absolute top-0 right-0 p-3 opacity-10">
              <Globe className="w-24 h-24 text-slate-950" />
            </div>

            {/* Profile Info Header in Card */}
            <div className="flex items-center space-x-3.5 mb-5 pb-4 border-b border-slate-100">
              <div className="w-11 h-11 rounded-full bg-sage-100 flex items-center justify-center font-display font-medium text-sage-800 text-sm">
                DB
              </div>
              <div>
                <h3 className="font-display font-medium text-slate-900 text-lg leading-tight uppercase tracking-tight">
                  Daan Bosscha
                </h3>
                <p className="text-xs text-sage-600 font-semibold tracking-wide">
                  Commerciële Economie Student
                </p>
              </div>
            </div>

            {/* Detailed Metadata fields */}
            <div className="space-y-3 font-sans">
              <div className="flex items-center space-x-3 text-slate-700">
                <GraduationCap className="w-4 h-4 text-sage-500" />
                <span className="text-xs">Hogeschool van Amsterdam</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-700">
                <Calendar className="w-4 h-4 text-sage-500" />
                <span className="text-xs">Propedeusefase Jaar 1 (CE)</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-700">
                <MapPin className="w-4 h-4 text-sage-500" />
                <span className="text-xs">Hooglanderveen / Amersfoort, NL</span>
              </div>
              
              {/* Interactive Email Bar */}
              <div className="pt-2">
                <div className="flex items-center justify-between bg-white border border-slate-100 rounded-lg p-2.5 shadow-3xs group/email">
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <Mail className="w-4 h-4 text-sage-500 shrink-0" />
                    <span className="text-[11px] font-mono text-slate-800 truncate select-all">
                      {emailAddress}
                    </span>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded-md hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
                    title="Kopieer e-mailadres"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-slate-400 group-hover/email:text-sage-600" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Dynamic visual tag strip */}
            <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-slate-100">
              <span className="text-[10px] bg-sage-50 text-sage-700 border border-sage-100/60 rounded px-2 py-0.5 font-semibold">
                Actiegericht
              </span>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-100/60 rounded px-2 py-0.5 font-semibold">
                Samenwerker
              </span>
              <span className="text-[10px] bg-slate-50 text-slate-700 border border-slate-150 rounded px-2 py-0.5 font-semibold">
                Creatieve Denker
              </span>
            </div>

          </div>
        </div>

        {/* Right Column: Bio presentation & Interactive traits slider/tabs */}
        <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-8">
          
          <div className="space-y-5">
            <h3 className="text-2xl font-display text-slate-900 uppercase tracking-tight">
              Mijn Verhaal & Ontwikkeling
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed font-sans font-normal">
              Welkom op mijn portfolio! Mijn naam is <strong>Daan Bosscha</strong>. Gedurende mijn eerste jaar aan de Hogeschool van Amsterdam binnen de opleiding <strong>Commerciële Economie</strong>, heb ik een enorme persoonlijke transformatie doorgemaakt. 
            </p>
            <p className="text-sm text-slate-700 leading-relaxed font-sans font-normal">
              Waar ik aan het begin van het semester vaak nog de neiging had om op de achtergrond te blijven en zaken uit te stellen, ben ik gaan inzien dat actieve participatie en initiatief mij veel verder brengen. Ik geniet ervan om samen te werken aan uitdagende opgaven en een positieve, stimulerende sfeer in teams te creëren.
            </p>
          </div>

          {/* Interactive tabs */}
          <div className="bg-white border border-slate-150 rounded-2xl shadow-3xs p-6" id="about-tabs-container">
            <div className="flex border-b border-slate-100 pb-3 gap-2">
              <button
                onClick={() => setActiveTab('motivatie')}
                className={`flex-1 py-2 px-3 text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer text-center ${
                  activeTab === 'motivatie'
                    ? 'bg-sage-600 text-white shadow-2xs shadow-sage-600/10'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                Motivatie
              </button>
              <button
                onClick={() => setActiveTab('ambitie')}
                className={`flex-1 py-2 px-3 text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer text-center ${
                  activeTab === 'ambitie'
                    ? 'bg-sage-600 text-white shadow-2xs shadow-sage-600/10'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                Ambitie
              </button>
              <button
                onClick={() => setActiveTab('kracht')}
                className={`flex-1 py-2 px-3 text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer text-center ${
                  activeTab === 'kracht'
                    ? 'bg-sage-600 text-white shadow-2xs shadow-sage-600/10'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                Krachten
              </button>
            </div>

            {/* Animated Tab content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="pt-5 flex flex-col space-y-3"
            >
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-150 flex items-center justify-center">
                  {tabContents[activeTab].icon}
                </div>
                <h4 className="font-display text-slate-805 tracking-wide text-lg">
                  {tabContents[activeTab].title}
                </h4>
              </div>
              <p className="text-xs text-slate-650 font-sans leading-relaxed">
                {tabContents[activeTab].text}
              </p>
            </motion.div>
          </div>

          {/* Quick actionable buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              id="about-readmore-btn"
              href="#skills"
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition-all tracking-wider uppercase cursor-pointer"
            >
              <span>Bekijk mijn competenties</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
