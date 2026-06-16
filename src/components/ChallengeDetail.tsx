import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, Calendar, Award, BookOpen, Compass, Layers, 
  TrendingUp, Lightbulb, CheckCircle2, Target, Users, Sparkles, FileText, ChevronRight
} from 'lucide-react';

interface ChallengeDetailProps {
  blockId: string;
  onBack: () => void;
}

interface BlockDetailData {
  id: string;
  block: string;
  title: string;
  subtitle: string;
  client: string;
  role: string;
  period: string;
  description: string;
  themeColor: 'emerald' | 'blue' | 'amber' | 'purple';
  problem: string;
  solution: string;
  myContribution: string;
  keyTakeaway: string;
  skillsImpact: {
    skill: string;
    description: string;
  }[];
  deliverables: string[];
  results: {
    nietVoldaan: number;
    voldaan: number;
    onvoldoende: number;
    voldoende: number;
    goed: number;
    zeerGoed: number;
    eindcijfer: number | string;
  };
  sprintGrades?: {
    name: string;
    grade: 'Onvoldoende' | 'Voldoende' | 'Ruime voldoende' | 'Goed' | 'Zeer Goed' | string;
  }[];
}

const BLOCKS_DATA: Record<string, BlockDetailData> = {
  blok1: {
    id: 'blok1',
    block: 'Blok 1, Realiseren',
    title: 'Evenement organiseren bij Triple Threats',
    subtitle: 'Actieve groepsorganisatie, communicatie en overwinning op de start-achterstand',
    client: 'Triple Threats (TTT), Haarlem',
    role: 'Teamlid, communicatieverantwoordelijke en taakcoördinator',
    period: 'September 2025 - November 2025',
    description: 'Triple Threats is een organisatie in Haarlem-Schalkwijk die jongeren kansen biedt via sport en cultuur. Het team organiseerde een eigen event voor circa 20 gasten in het pand van TTT.',
    themeColor: 'emerald',
    problem: 'Hoe organiseer je als eerstejaars student een volledig event — van concept tot uitvoering — binnen een team van klasgenoten die je nauwelijks kent, en terwijl je de eerste twee weken een grote technische achterstand hebt opgelopen door problemen met Studielink?',
    solution: 'Een eigen event neergezet met een duidelijke taakverdeling, een bezoekerstevredenheidsonderzoek achteraf en actieve communicatie via WhatsApp en op school. Ondanks een stroef begin werd het event als gezellig en geslaagd ervaren door de aanwezigen.',
    myContribution: 'Ik nam al vroeg de leiding in de groepscommunicatie, verdeelde taken, stuurde teamgenoten aan en hielp anderen als ze iets niet begrepen. Ik was de chairman tijdens de Engels meeting en leidde het gesprek 20 minuten in het Engels.',
    keyTakeaway: 'Ik ontdekte dat ik goed ben in de leiding nemen en mensen aansturen — iets waarvan ik dat van mezelf niet wist. Ik was gewend alles zelfstandig te doen; dit blok leerde ik samenwerken.',
    skillsImpact: [
      { skill: 'Samenwerken', description: 'Leren samenwerken met een nieuw team na een moeizame start, taken effectief verdelen en samen tot een geslaagde dag komen.' },
      { skill: 'Communicatie', description: 'Leiding nemen in groepscommunicatie, helder afstemmen via school- en WhatsApp-kanalen en overtuigende Engelse discussievoering.' },
      { skill: 'Creativiteit', description: 'Het ontwerpen en praktisch inrichten van een aansprekende event-ervaring voor 20 unieke genodigden.' }
    ],
    deliverables: [
      'Business intake slidedeck',
      'Eventplan',
      'Bezoekerstevredenheidsonderzoek'
    ],
    results: {
      nietVoldaan: 1,
      voldaan: 11,
      onvoldoende: 3,
      voldoende: 6,
      goed: 3,
      zeerGoed: 0,
      eindcijfer: 6
    },
    sprintGrades: [
      { name: 'Engels meeting', grade: 'Goed' },
      { name: 'Sprint 1 Business intake', grade: 'Onvoldoende' },
      { name: 'Sprint 2 Eventplan', grade: 'Voldoende' },
      { name: 'Sprint 3 Bezoekerstevredenheidsonderzoek', grade: 'Voldoende' }
    ]
  },
  blok2: {
    id: 'blok2',
    block: 'Blok 2, Business Development',
    title: 'Salesstrategie voor Caffé Lusso',
    subtitle: 'Commerciële acquisitie, doelgroepsegmentatie en doorzettingsvermogen',
    client: 'Caffé Lusso, Amsterdam',
    role: 'Teamlid, commercieel analist en salespresentator',
    period: 'November 2025 – Februari 2026',
    description: 'Caffé Lusso is een premium koffiebedrijf. Het team ontwikkelde een volledige salesstrategie, inclusief doelgroepsegmentatie (A, B en C klanten), salesgesprek en operationele salesactie.',
    themeColor: 'blue',
    problem: 'Hoe ontwikkel je een overtuigende salesstrategie voor een premium merk, terwijl je nog weinig weet van commercieel denken — én terwijl je persoonlijk een moeilijke periode doormaakt door de ziekte van je opa?',
    solution: 'Wekelijkse planning via een whiteboard, actieve samenwerking als team (in tegenstelling tot sprint 1 waar iedereen individueel werkte), en een salesgesprek dat voorbereid werd samen met mijn vader. Ik nam de operationele salesactie op mij en koos voor een reviewsysteem als beste funnel-aanpak.',
    myContribution: 'Ik nam verantwoordelijkheid door toch naar school te gaan voor de Engelspitch en de conversieratio toets, ondanks dat mijn opa in het ziekenhuis lag. Ik bereidde het salesgesprek grondig voor en nam contracten mee. Voor de groepsopdracht Salesstrategie werkten we als één team in plaats van individueel, wat resulteerde in een Goed.',
    keyTakeaway: 'Commercieel denken betekent niet alleen weten wie je doelgroep is, maar ook begrijpen waarom je ze anders benadert. Ik leerde dat doorzetten in moeilijke omstandigheden geen vanzelfsprekendheid is — maar wel iets waar ik trots op ben.',
    skillsImpact: [
      { skill: 'Zelfsturing', description: 'Ondanks heftige persoonlijke omstandigheden door de ziekte van mijn opa, bleef ik consistent leveren en nam ik verantwoordelijkheid voor deadlines.' },
      { skill: 'Commercieel bewustzijn', description: 'Leren segmenteren van prospects in A, B, en C segmenten en begrijpen waarom de benadering per doelgroep verschilt.' },
      { skill: 'Verantwoordelijkheidsbesef', description: 'Het proactief oppakken van de operationele salesactie met een focus op reviews als effectieve funnel-aanpak.' }
    ],
    deliverables: [
      'Businessmodel B-to-C',
      'Salesstrategie slidedeck',
      'Operationele salesactie rapportage'
    ],
    results: {
      nietVoldaan: 2,
      voldaan: 6,
      onvoldoende: 1,
      voldoende: 5,
      goed: 3,
      zeerGoed: 1,
      eindcijfer: 6
    },
    sprintGrades: [
      { name: 'Sprint 1 Businessmodel B-to-C', grade: 'Onvoldoende' },
      { name: 'Sprint 1 SWOT en kernkwadranten', grade: 'Onvoldoende' },
      { name: 'Sprint 1 Individuele waardering', grade: 'Voldoende' },
      { name: 'Sprint 2 Salesstrategie slidedeck', grade: 'Goed' },
      { name: 'Sprint 3 Engelspitch', grade: 'Goed' },
      { name: 'Sprint 3 Conversieratio toets', grade: 'Voldoende' },
      { name: 'Sprint 3 Salesgesprek', grade: 'Ruime voldoende' }
    ]
  },
  blok3: {
    id: 'blok3',
    block: 'Blok 3, Waarde Creëren',
    title: 'Advies voor Bamboi',
    subtitle: 'Trends, toekomstscenario\'s en Triple Layered Canvas voor duurzame groei',
    client: 'Bamboi — bedrijf dat wc-papier maakt van bamboe',
    role: 'Teamlid, onderzoeker en adviseur',
    period: 'Februari 2026 – April 2026',
    description: 'Bamboi is een duurzaam merk dat bamboe wc-papier produceert. Het team onderzocht acht weken lang trends, toekomstscenario\'s, de Triple Layered Canvas en financiële scenario\'s om uiteindelijk een concreet advies te geven over de volgende stap voor het bedrijf.',
    themeColor: 'amber',
    problem: 'Hoe geef je als student een onderbouwd strategisch advies aan een echt bedrijf, terwijl de werkwijze nieuw is, de docenten anders zijn dan je gewend bent en je eerste resultaten tegenvallen?',
    solution: 'Na een onvoldoende op de Individuele waardering I voerde ik een gesprek met docent Julia. Dat gesprek was een keerpunt. Ik begreep eindelijk wat er verwacht werd, paste mijn aanpak aan en haalde daarna geen enkele onvoldoende meer. Ik maakte een fysiek whiteboard rooster en een wekelijkse checklist om overzicht te bewaren.',
    myContribution: 'Ik nam het economische deel van de Triple Layered Canvas op mij, vroeg actief feedback aan docenten (ook in de pauze), maakte een video om het verschil tussen trends en scenario\'s uit te leggen, en onderzocht Claude als sparringpartner voor betere opdrachtkwaliteit.',
    keyTakeaway: 'Een slecht resultaat is geen eindpunt. Het gesprek met Julia was het moeilijkste moment van dit blok, en tegelijk het beste. Ik leerde dat een positieve mindset en goede systemen samen het verschil maken.',
    skillsImpact: [
      { skill: 'Zelfsturing', description: 'Het omzetten van een tegenslag naar een keerpunt door zelf het initiatief te nemen voor docentfeedback en planmatig te werken met rooster en wekelijkse checklist.' },
      { skill: 'Nieuwsgierigheid', description: 'Diepgaand onderzoeken van complexe theorieën, trends, toekomstscenario\'s en economische aspecten binnen de Triple Layered Business Model Canvas.' },
      { skill: 'Communicatie', description: 'Succesvol afstemmen van kwalitatieve inzichten en het ontwerpen van een video om het verschil tussen trends en scenario\'s aan het team uit te leggen.' }
    ],
    deliverables: [
      'Theoretische verdieping',
      'Trendanalyse',
      'Triple Layered Canvas',
      'Financiële doorrekening',
      'Slidedeck en Adviesbrief'
    ],
    results: {
      nietVoldaan: 4,
      voldaan: 9,
      onvoldoende: 1,
      voldoende: 5,
      goed: 4,
      zeerGoed: 1,
      eindcijfer: 7
    },
    sprintGrades: [
      { name: 'Sprint 1 Theoretische verdieping', grade: 'Niet voldaan' },
      { name: 'Sprint 1 Trendanalyse', grade: 'Voldoende' },
      { name: 'Sprint 1 Overzichtsposter', grade: 'Voldoende' },
      { name: 'Sprint 1 Individuele waardering I', grade: 'Onvoldoende' },
      { name: 'Sprint 2 Triple Layered Canvas', grade: 'Voldoende' },
      { name: 'Sprint 2 Individuele waardering II', grade: 'Goed' },
      { name: 'Sprint 3 Slidedeck en Adviesbrief', grade: 'Voldoende' }
    ]
  },
  blok4: {
    id: 'blok4',
    block: 'Blok 4, Koers Bepalen',
    title: 'Strategisch advies voor Sheltersuit Foundation',
    subtitle: 'Kritische marktanalyse, customer journey mapping en strategische activatie',
    client: 'Sheltersuit Foundation — Nederlandse non-profitorganisatie die jassen maakt die omgebouwd kunnen worden tot slaapzak, voor daklozen en vluchtelingen',
    role: 'Duo-opdracht samen met Sarah Yassini, marktanalist en adviseur',
    period: 'April 2026 – Juni 2026',
    description: 'Sheltersuit Foundation werd opgericht door Bas Timmer. De adviesvraag: "Hoe kan Sheltersuit jongeren effectief bereiken en activeren, en welke kanalen en middelen dragen hier het meest aan bij?" Het team deed marktanalyse, ontwikkelde een persona en customer journey, en schreef een eindadvies.',
    themeColor: 'purple',
    problem: 'Hoe lever je kritisch en onderbouwd advies aan een maatschappelijke organisatie, terwijl je ook leert informatie echt te beoordelen in plaats van klakkeloos over te nemen?',
    solution: 'Elke sprint las ik minimaal één extern artikel over dakloosheid en schreef op wat ik ervan vond — klopt dit? Wie zegt dit? Wat mist er? Op deadline day in sprint 2 gooide ik mijn aanpak voor de customer journey volledig om na kritische feedback van Zakaria. Het resultaat: een zeer goed.',
    myContribution: 'Infographic marktanalyse gemaakt samen met Sarah, LinkedIn-profiel geprofessionaliseerd, customer journey volledig herschreven op deadline day, positioneringsmatrix kritisch doorgelicht samen met Julia. In sprint 3 presenteerde ik zonder de slides uit mijn hoofd te kennen en vroeg direct daarna feedback aan Julia.',
    keyTakeaway: 'Kritisch denken gaat niet alleen over wat je leest, maar ook over je eigen werk. Van klakkeloos inleveren naar alles doorlichten voordat het de deur uitgaat — dat is de grootste vakinhoudelijke groei van dit jaar.',
    skillsImpact: [
      { skill: 'Kritisch denken', description: 'Informatie niet langer klakkeloos overnemen, maar kritisch analyseren en eigen werk doorlichten voordat het de deur uitgaat.' },
      { skill: 'Zelfsturing', description: 'Het direct durven omgooien van je aanpak na feedback op de customer journey op deadline day, en presenteren zonder opgeleefde slides.' },
      { skill: 'Verantwoordelijkheid', description: 'Gezamenlijk opleveren van hoogwaardige impact-adviezen en proactief betere resultaten nastreven door direct om feedback te vragen.' }
    ],
    deliverables: [
      'Infographic marktanalyse met onderbouwingsdocument',
      'Persona',
      'Customer journey',
      'Bedrijfsscan slidedeck',
      'Slidedeck en Adviesbrief'
    ],
    results: {
      nietVoldaan: 1,
      voldaan: 10,
      onvoldoende: 0,
      voldoende: 3,
      goed: 1,
      zeerGoed: 3,
      eindcijfer: 'Niet bekend'
    },
    sprintGrades: [
      { name: 'Sprint 1 Theoretische verdieping', grade: 'Niet voldaan (ziek tijdens les)' },
      { name: 'Sprint 1 Infographic marktanalyse', grade: 'Voldoende' },
      { name: 'Sprint 1 Individuele waardering I', grade: 'Voldoende' },
      { name: 'Sprint 2 Customer journey', grade: 'Zeer goed' },
      { name: 'Sprint 2 Bedrijfsscan slidedeck', grade: 'Zeer goed' },
      { name: 'Sprint 2 Individuele waardering II', grade: 'Goed' },
      { name: 'Sprint 3 Engelspresentatie infographic', grade: 'Zeer goed ("Excellent" — Jason)' }
    ]
  }
};

export default function ChallengeDetail({ blockId, onBack }: ChallengeDetailProps) {
  const data = BLOCKS_DATA[blockId] || BLOCKS_DATA.blok1;

  // Render icons/colors depending on themeColor
  const getThemeStyles = () => {
    switch (data.themeColor) {
      case 'emerald': return {
        text: 'text-emerald-600 dark:text-emerald-400',
        bg: 'bg-emerald-50 dark:bg-emerald-950/40',
        border: 'border-emerald-100 dark:border-emerald-900/65',
        gradient: 'from-emerald-500/10 to-transparent',
        badge: 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-400',
        bullet: 'bg-emerald-500',
        accentBorder: 'border-t-emerald-500'
      };
      case 'blue': return {
        text: 'text-blue-600 dark:text-blue-400',
        bg: 'bg-blue-50 dark:bg-blue-950/40',
        border: 'border-blue-100 dark:border-blue-900/65',
        gradient: 'from-blue-500/10 to-transparent',
        badge: 'bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-400',
        bullet: 'bg-blue-500',
        accentBorder: 'border-t-blue-500'
      };
      case 'amber': return {
        text: 'text-amber-600 dark:text-amber-400',
        bg: 'bg-amber-50 dark:bg-amber-950/40',
        border: 'border-amber-100 dark:border-amber-900/65',
        gradient: 'from-amber-500/10 to-transparent',
        badge: 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-400',
        bullet: 'bg-amber-500',
        accentBorder: 'border-t-amber-500'
      };
      case 'purple': return {
        text: 'text-purple-600 dark:text-purple-400',
        bg: 'bg-purple-50 dark:bg-purple-950/40',
        border: 'border-purple-100 dark:border-purple-900/65',
        gradient: 'from-purple-500/10 to-transparent',
        badge: 'bg-purple-100 dark:bg-purple-950/70 text-purple-800 dark:text-purple-400',
        bullet: 'bg-purple-500',
        accentBorder: 'border-t-purple-500'
      };
    }
  };

  const styles = getThemeStyles();

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [blockId]);

  return (
    <div className="min-h-screen pt-28 pb-20 bg-[#fcfdfc] dark:bg-[#0a0f0d] transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <motion.button
          onClick={onBack}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="inline-flex items-center space-x-2 text-xs font-bold font-sans text-slate-500 dark:text-slate-400 hover:text-sage-700 dark:hover:text-sage-300 transition-colors uppercase tracking-wider mb-8 cursor-pointer group py-1.5 px-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/40 border border-slate-100 dark:border-slate-800/80"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Terug naar Portfolio Overview</span>
        </motion.button>

        {/* Hero Section Container */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`relative rounded-3xl overflow-hidden border border-slate-150 dark:border-slate-800 bg-white dark:bg-[#121c17] p-8 md:p-12 mb-8 shadow-xs`}
        >
          {/* Subtle Accent Background Gradient */}
          <div className={`absolute inset-0 bg-gradient-to-b ${styles.gradient} pointer-events-none`} />

          <div className="relative z-10 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full ${styles.badge}`}>
                {data.block}
              </span>
              <span className="text-[10px] font-bold tracking-widest uppercase px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-full">
                {data.period}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl md:text-5xl font-display font-medium text-slate-900 dark:text-slate-100 leading-tight">
                {data.title}
              </h1>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 font-sans font-light tracking-tight">
                {data.subtitle}
              </p>
            </div>

            {/* Client, Role Metadata Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-100 dark:border-slate-800/60">
              <div className="flex items-center space-x-3.5">
                <div className={`p-2.5 rounded-xl ${styles.bg} ${styles.text}`}>
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-widest font-bold text-slate-400">Opdrachtgever</span>
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{data.client}</span>
                </div>
              </div>
              <div className="flex items-center space-x-3.5">
                <div className={`p-2.5 rounded-xl ${styles.bg} ${styles.text}`}>
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-widest font-bold text-slate-400">Rol & Verantwoordelijkheid</span>
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{data.role}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Narrative & Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Main Story Content Column */}
          <div className="md:col-span-2 space-y-8">
            
            {/* Context & Description */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white dark:bg-[#121c17] rounded-2xl p-6 md:p-8 border border-slate-100 dark:border-slate-800/80 shadow-xs space-y-4"
            >
              <h3 className="text-lg font-display font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <BookOpen className={`w-5 h-5 ${styles.text}`} />
                <span>Projectomschrijving & Context</span>
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
                {data.description}
              </p>
            </motion.div>

            {/* Problem Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-white dark:bg-[#121c17] rounded-2xl p-6 md:p-8 border border-slate-100 dark:border-slate-800/80 shadow-xs space-y-3 border-l-4 border-l-orange-500"
            >
              <h4 className="text-sm font-bold font-sans tracking-widest uppercase text-slate-400">De Uitdaging / Het Probleem</h4>
              <p className="text-slate-700 dark:text-slate-300 font-sans text-sm md:text-base leading-relaxed italic">
                "{data.problem}"
              </p>
            </motion.div>

            {/* Key Personal Reflection/Takeaway Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className={`rounded-2xl p-6 md:p-8 border ${styles.border} ${styles.bg} space-y-4 relative overflow-hidden`}
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                <Sparkles className="w-24 h-24" />
              </div>
              <h3 className="text-lg font-display font-medium text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Sparkles className={`w-5 h-5 ${styles.text}`} />
                <span>Wat ik over mezelf geleerd heb</span>
              </h3>
              <p className="text-slate-700 dark:text-slate-300 text-sm md:text-base leading-relaxed italic font-light font-sans">
                {data.keyTakeaway}
              </p>
            </motion.div>

          </div>

          {/* Sidebar / Impact on CE Skills Column */}
          <div className="space-y-6">
            
            {/* Behaalde Resultaten & Eindcijfer Panel */}
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-white dark:bg-[#121c17] rounded-2xl p-6 border border-slate-100 dark:border-slate-800/80 shadow-xs space-y-5"
            >
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <h4 className="text-xs font-bold font-sans tracking-wider uppercase text-slate-400">Resultaten</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-sans">Beoordeling & Eindcijfer</p>
                </div>
                
                {/* Big styled Badge for Eindcijfer */}
                <div className="flex flex-col items-center">
                  <span className="text-[9px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">Cijfer</span>
                  <div className={`mt-0.5 w-12 h-12 rounded-full flex items-center justify-center font-display font-extrabold text-lg text-white ${
                    data.themeColor === 'emerald' ? 'bg-emerald-500' :
                    data.themeColor === 'blue' ? 'bg-blue-500' :
                    data.themeColor === 'amber' ? 'bg-amber-500' : 'bg-purple-500'
                  } shadow-xs`}>
                    {data.results.eindcijfer}
                  </div>
                </div>
              </div>

              {/* Criteria Section (Voldaan vs Niet voldaan) */}
              <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800/60">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-750 dark:text-slate-350">Criteria Status:</span>
                  <span className="text-[10px] font-bold uppercase py-0.5 px-2 bg-slate-100 dark:bg-slate-800 text-slate-650 dark:text-slate-400 rounded">
                    {data.results.voldaan} / {data.results.voldaan + data.results.nietVoldaan} Voldaan
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2 rounded-lg bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-100/60 dark:border-emerald-900/30 text-center">
                    <span className="block text-[9px] text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider">Voldaan</span>
                    <span className="text-base font-bold text-emerald-700 dark:text-emerald-400">{data.results.voldaan}</span>
                  </div>
                  <div className={`p-2 rounded-lg text-center ${
                    data.results.nietVoldaan > 0 
                      ? 'bg-rose-50/60 dark:bg-rose-950/20 border border-rose-100/60 dark:border-rose-900/30' 
                      : 'bg-slate-50/40 dark:bg-slate-900/20 border border-slate-100/80 dark:border-slate-800/30'
                  }`}>
                    <span className={`block text-[9px] font-bold uppercase tracking-wider ${
                      data.results.nietVoldaan > 0 ? 'text-rose-500' : 'text-slate-405 dark:text-slate-500'
                    }`}>Niet Voldaan</span>
                    <span className={`text-base font-bold ${
                      data.results.nietVoldaan > 0 ? 'text-rose-750' : 'text-slate-400 dark:text-slate-500'
                    }`}>{data.results.nietVoldaan}</span>
                  </div>
                </div>
              </div>

              {/* Assessment components distribution breakdown */}
              <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800/60">
                <h5 className="text-[10px] font-bold font-sans tracking-wide uppercase text-slate-400">Oordeel Verdeling</h5>
                
                <div className="space-y-1.5 text-xs font-sans">
                  {[
                    { label: 'Zeer Goed', val: data.results.zeerGoed, colorClass: 'bg-emerald-500' },
                    { label: 'Goed', val: data.results.goed, colorClass: 'bg-teal-500' },
                    { label: 'Voldoende', val: data.results.voldoende, colorClass: 'bg-blue-500' },
                    { label: 'Onvoldoende', val: data.results.onvoldoende, colorClass: 'bg-amber-500' }
                  ].map((row, idx) => {
                    const totalEvaluated = Math.max(1, data.results.zeerGoed + data.results.goed + data.results.voldoende + data.results.onvoldoende);
                    const pct = Math.round((row.val / totalEvaluated) * 100);
                    return (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-slate-500 dark:text-slate-400">{row.label}</span>
                          <span className="font-semibold text-slate-700 dark:text-slate-300">{row.val}x</span>
                        </div>
                        <div className="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${row.colorClass} rounded-full transition-all duration-1000`} 
                            style={{ width: `${pct}%`, opacity: row.val > 0 ? 1 : 0.15 }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Sprint-based results list if defined */}
              {data.sprintGrades && (
                <div className="space-y-2.5 pt-3.5 border-t border-slate-100 dark:border-slate-800/60">
                  <h5 className="text-[10px] font-bold font-sans tracking-wide uppercase text-slate-400">Specifieke Resultaten</h5>
                  <div className="space-y-2 text-xs">
                    {data.sprintGrades.map((gradeItem, idx) => {
                      const getGradeBadgeStyle = (grade: string) => {
                        switch (grade) {
                          case 'Zeer Goed': return 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/40';
                          case 'Goed': return 'bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400 border-teal-100 dark:border-teal-900/40';
                          case 'Voldoende': return 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 border-blue-100 dark:border-blue-900/40';
                          case 'Onvoldoende': return 'bg-rose-50/70 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400 border-rose-100/65 dark:border-rose-900/40';
                          default: return 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-100 dark:border-slate-805';
                        }
                      };
                      return (
                        <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-slate-50/50 dark:bg-slate-900/20 border border-slate-100/50 dark:border-slate-800/30">
                          <span className="font-medium text-slate-700 dark:text-slate-350 text-[11px] leading-tight max-w-[160px]">{gradeItem.name}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getGradeBadgeStyle(gradeItem.grade)}`}>
                            {gradeItem.grade}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </motion.div>

            {/* CE Skills Impact Panel */}
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white dark:bg-[#121c17] rounded-2xl p-6 border border-slate-100 dark:border-slate-800/80 shadow-xs space-y-5"
            >
              <div className="space-y-1">
                <h4 className="text-xs font-bold font-sans tracking-wider uppercase text-slate-400">Verdiepte CE-Skills</h4>
                <p className="text-[10px] text-slate-500 font-sans">Waar ik de meeste groei doormaakte:</p>
              </div>

              <div className="space-y-4">
                {data.skillsImpact.map((item, id) => (
                  <div key={id} className="p-3.5 rounded-xl bg-slate-50/50 dark:bg-[#16241e] border border-slate-100 dark:border-slate-800/60 hover:bg-slate-50 dark:hover:bg-[#1e3229] transition-all">
                    <span className="font-semibold text-xs text-slate-800 dark:text-slate-200 block mb-1">
                      {item.skill}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-450 leading-relaxed block font-sans">
                      {item.description}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Deliverables / Producten Panel */}
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 }}
              className="bg-white dark:bg-[#121c17] rounded-2xl p-6 border border-slate-100 dark:border-slate-800/80 shadow-xs space-y-5"
            >
              <h4 className="text-xs font-bold font-sans tracking-wider uppercase text-slate-400 flex items-center gap-2">
                <FileText className="w-4 h-4 text-slate-500" />
                <span>Geleverde Beroepsproducten</span>
              </h4>

              <ul className="space-y-3">
                {data.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-xs font-sans text-slate-650 dark:text-slate-350">
                    <div className="mt-1 flex-shrink-0">
                      <div className={`w-1.5 h-1.5 rounded-full ${styles.bullet}`} />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              
              {/* Fake Portflow Link to look realistic */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800/60">
                <span className="text-[10px] text-slate-400 block mb-1 font-sans">Portflow Status:</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 cursor-not-allowed">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Goedgekeurd door assessoren</span>
                </span>
              </div>
            </motion.div>

          </div>

        </div>

        {/* Closing Quick View Navigator */}
        <div className="mt-16 pt-8 border-t border-slate-200/60 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={onBack}
            className="text-xs font-bold font-sans text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-all uppercase tracking-wider flex items-center gap-2.5 cursor-pointer py-2 px-4 rounded-lg bg-slate-50 dark:bg-slate-850 hover:bg-slate-100 border border-slate-100 dark:border-slate-800"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Terug naar dashboard</span>
          </button>
          
          <div className="flex gap-2">
            {Object.keys(BLOCKS_DATA).map((blockId) => (
              <button
                key={blockId}
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  // Quick swap
                  onBack(); // sets back to main list
                  setTimeout(() => {
                    const event = new CustomEvent('navigate-to-block', { detail: blockId });
                    window.dispatchEvent(event);
                  }, 50);
                }}
                className={`text-[10px] font-bold font-sans tracking-wide uppercase px-3 py-2 rounded-lg border transition-all cursor-pointer ${
                  blockId === data.id
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent shadow-xs'
                    : 'bg-white dark:bg-[#121c17] text-slate-500 dark:text-slate-400 border-slate-100 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`}
              >
                {blockId === 'blok1' ? 'Blok 1' : blockId === 'blok2' ? 'Blok 2' : blockId === 'blok3' ? 'Blok 3' : 'Blok 4'}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
