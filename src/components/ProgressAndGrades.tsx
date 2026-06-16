import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Line, LineChart, ReferenceArea } from 'recharts';
import { Award, CheckCircle, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

const barData = [
  {
    name: 'Blok 1',
    'Onvoldoende': 3,
    'Voldoende': 6,
    'Goed': 3,
    'Zeer Goed': 0,
  },
  {
    name: 'Blok 2',
    'Onvoldoende': 1,
    'Voldoende': 5,
    'Goed': 3,
    'Zeer Goed': 1,
  },
  {
    name: 'Blok 3',
    'Onvoldoende': 1,
    'Voldoende': 5,
    'Goed': 4,
    'Zeer Goed': 1,
  },
  {
    name: 'Blok 4',
    'Onvoldoende': 0,
    'Voldoende': 3,
    'Goed': 1,
    'Zeer Goed': 3,
  },
];

const trendData = [
  { name: 'Blok 1', cijfer: 6, isForecast: false },
  { name: 'Blok 2', cijfer: 6, isForecast: false },
  { name: 'Blok 3', cijfer: 7, isForecast: false },
  { name: 'Blok 4', cijfer: 7.8, isForecast: true }, // Forecast/tentative point to draw dotted line
];

const CustomDot = (props: any) => {
  const { cx, cy, payload } = props;
  if (!cx || !cy) return null;
  if (payload.name === 'Blok 4') {
    return (
      <g>
        {/* Pulsing visual echo */}
        <circle cx={cx} cy={cy} r={18} fill="none" stroke="#f97316" strokeWidth={1} strokeDasharray="3 3" className="animate-pulse opacity-70" />
        <circle cx={cx} cy={cy} r={10} fill="#fff7ed" stroke="#ea580c" strokeWidth={2} className="dark:fill-amber-950/40" />
        <text x={cx} y={cy + 4} textAnchor="middle" fill="#ea580c" className="font-display font-bold text-xs dark:fill-amber-400">?</text>
        
        {/* Elegant floating badge above the dot */}
        <g transform={`translate(${cx - 38}, ${cy - 34})`}>
          <rect width={76} height={16} rx={8} fill="#f97316" className="shadow-xs dark:fill-amber-600" />
          <text x={38} y={11} textAnchor="middle" fill="#ffffff" fontSize={8} fontWeight="700" fontFamily="Inter" tracking="wider">
            IN PROGRESS
          </text>
        </g>
      </g>
    );
  }
  return (
    <circle cx={cx} cy={cy} r={5} fill="#10b981" stroke="#ffffff" strokeWidth={2} className="dark:stroke-slate-900" />
  );
};

const CustomXAxisTick = (props: any) => {
  const { x, y, payload } = props;
  const isBlok4 = payload.value === 'Blok 4';
  return (
    <g transform={`translate(${x},${y})`}>
      <text
        x={0}
        y={0}
        dy={16}
        textAnchor="middle"
        fill={isBlok4 ? '#ea580c' : '#64748b'}
        fontWeight={isBlok4 ? '600' : '400'}
        fontSize={11}
        style={{ fontFamily: 'Inter' }}
        className={isBlok4 ? 'dark:fill-amber-400' : 'dark:fill-slate-400'}
      >
        {payload.value}
      </text>
      {isBlok4 && (
        <g transform="translate(-36, 22)">
          <rect width={72} height={16} rx={8} fill="#ffedd5" stroke="#fed7aa" strokeWidth={1} className="dark:fill-amber-950/40 dark:stroke-amber-900/40" />
          <text x={36} y={11} textAnchor="middle" fill="#ea580c" fontSize={8} fontWeight="bold" fontFamily="Inter" className="dark:fill-amber-400">
            In Progress
          </text>
        </g>
      )}
    </g>
  );
};

const AnyReferenceArea = ReferenceArea as any;

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const titleVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15,
    },
  },
};

const chartCardVariants = {
  hidden: { opacity: 0, scale: 0.96, y: 15 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1], // Custom slow-out cubic-bezier
    },
  },
};

export default function ProgressAndGrades() {
  return (
    <section id="progress" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      
      {/* Title block */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={titleVariants}
        className="text-center max-w-3xl mx-auto mb-14"
      >
        <span className="text-xs font-bold tracking-widest text-emerald-600 dark:text-emerald-400 uppercase font-mono px-3 py-1 bg-emerald-50 dark:bg-emerald-950/30 rounded-full border border-emerald-100 dark:border-emerald-900/30">
          Resultaten & Ontwikkeling
        </span>
        <h2 className="text-3xl sm:text-4xl font-display font-medium text-slate-900 dark:text-white tracking-tight mt-4">
          Progressie & Cijfers
        </h2>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
          Elk blok liet een duidelijke verschuiving zien: minder rood, meer groen. Blok 4 is nog niet afgerond, maar die stijgende lijn spreekt voor zich.
        </p>
      </motion.div>

      {/* Drie stat-kaartjes */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
      >
        <motion.div 
          variants={cardVariants}
          className="bg-white dark:bg-[#121c17]/60 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs flex items-center space-x-4 transition-all hover:translate-y-[-2px] hover:shadow-md"
        >
          <div className="w-12 h-12 bg-amber-50 dark:bg-amber-950/30 rounded-xl flex items-center justify-center text-amber-600 dark:text-amber-400">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold font-sans text-slate-800 dark:text-slate-100">4x</div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Zeer Goed behaald</div>
            <p className="text-[10px] text-slate-400 mt-0.5">blok 1 t/m 4 opgeteld</p>
          </div>
        </motion.div>

        <motion.div 
          variants={cardVariants}
          className="bg-white dark:bg-[#121c17]/60 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs flex items-center space-x-4 transition-all hover:translate-y-[-2px] hover:shadow-md"
        >
          <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold font-sans text-slate-800 dark:text-slate-100">11x</div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Goede resultaten</div>
            <p className="text-[10px] text-slate-400 mt-0.5">kwalitatief sterke sprints</p>
          </div>
        </motion.div>

        <motion.div 
          variants={cardVariants}
          className="bg-white dark:bg-[#121c17]/60 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs flex items-center space-x-4 transition-all hover:translate-y-[-2px] hover:shadow-md"
        >
          <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950/30 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold font-sans text-emerald-600 dark:text-emerald-400 flex items-center">
              ✓
            </div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Nul onvoldoendes in blok 4</div>
            <p className="text-[10px] text-slate-400 mt-0.5">volledige kwaliteitsverbetering</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Graphs Wrapper */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={containerVariants}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8"
      >
        
        {/* Gegroepeerde staafgrafiek kaart */}
        <motion.div 
          variants={chartCardVariants}
          className="lg:col-span-12 xl:col-span-7 bg-white dark:bg-[#121c17]/40 p-6 rounded-2xl border border-slate-100 dark:border-slate-800/80 shadow-xs"
        >
          <div className="mb-6">
            <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100 text-base">Resultaten verdeling per Blok</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Aantal behaalde resultaten verdeeld over kwaliteitsniveaus</p>
          </div>
          <div className="h-[280px] sm:h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 5, right: 5, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800/60" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} style={{ fontFamily: 'Inter' }} tick={<CustomXAxisTick />} height={52} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} allowDecimals={false} style={{ fontFamily: 'Inter' }} />
                
                {/* Visual identifier highlighting Blok 4 as In Progress */}
                <AnyReferenceArea 
                  x1="Blok 4" 
                  x2="Blok 4" 
                  fill="#fef3c7" 
                  fillOpacity={0.12} 
                  stroke="#f97316" 
                  strokeDasharray="4 4" 
                  strokeOpacity={0.4}
                  className="dark:fill-amber-950/10 dark:stroke-amber-700/20"
                />

                <Tooltip 
                  cursor={{ fill: 'rgba(148, 163, 184, 0.05)' }} 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    borderColor: '#f1f5f9',
                    borderRadius: '8px',
                    fontSize: '11px',
                    fontWeight: 'bold',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                  }}
                  itemStyle={{ paddingBottom: '2px', paddingTop: '2px' }}
                />
                <Legend 
                  verticalAlign="top" 
                  height={36} 
                  iconType="circle" 
                  iconSize={8}
                  wrapperStyle={{ fontSize: '11px', fontFamily: 'Inter', fontWeight: 500 }} 
                />
                <Bar dataKey="Onvoldoende" fill="#ef4444" radius={[4, 4, 0, 0]} isAnimationActive={true} animationDuration={1200} />
                <Bar dataKey="Voldoende" fill="#eab308" radius={[4, 4, 0, 0]} isAnimationActive={true} animationDuration={1200} />
                <Bar dataKey="Goed" fill="#10b981" radius={[4, 4, 0, 0]} isAnimationActive={true} animationDuration={1200} />
                <Bar dataKey="Zeer Goed" fill="#15803d" radius={[4, 4, 0, 0]} isAnimationActive={true} animationDuration={1200} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Trendlijn eindcijfers kaart */}
        <motion.div 
          variants={chartCardVariants}
          className="lg:col-span-12 xl:col-span-5 bg-white dark:bg-[#121c17]/40 p-6 rounded-2xl border border-slate-100 dark:border-slate-800/80 shadow-xs flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100 text-base">Eindcijfers Trendlijn</h3>
              <div className="flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/30 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                <TrendingUp className="w-3 h-3" />
                <span>Stijgende lijn (6 → 7)</span>
              </div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Ontwikkeling van je bloc-eindcijfers door het jaar heen</p>
          </div>
          
          <div className="h-[200px] sm:h-[220px] w-full my-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 20, right: 30, left: -25, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800/60" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} style={{ fontFamily: 'Inter' }} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} domain={[5, 9]} ticks={[5, 6, 7, 8, 9]} style={{ fontFamily: 'Inter' }} />
                <Tooltip 
                  content={({ payload }) => {
                    if (!payload || !payload.length) return null;
                    const data = payload[0].payload;
                    return (
                      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-lg p-2.5 shadow-md text-xs font-sans">
                        <span className="font-bold text-slate-700 dark:text-slate-300">{data.name}</span>
                        <div className="text-emerald-600 dark:text-emerald-400 font-bold mt-1">
                          Eindcijfer: {data.isForecast ? 'nog niet bekend' : data.cijfer}
                        </div>
                      </div>
                    );
                  }}
                />
                {/* Line segment solid for Block 1 to 3 */}
                <Line 
                  type="monotone" 
                  dataKey="cijfer" 
                  stroke="url(#gradientCijfer)" 
                  strokeWidth={3} 
                  dot={<CustomDot />}
                  connectNulls={true}
                  activeDot={{ r: 6 }}
                  isAnimationActive={true}
                  animationDuration={1500}
                />
                
                {/* Custom dashed line overlay for Block 3 -> 4 */}
                <Line 
                  type="monotone" 
                  stroke="#94a3b8" 
                  strokeWidth={2.5} 
                  strokeDasharray="5 5" 
                  dot={false}
                  dataKey={(value) => value.isForecast || value.name === 'Blok 3' ? value.cijfer : null}
                  isAnimationActive={true}
                  animationDuration={1500}
                />

                <defs>
                  <linearGradient id="gradientCijfer" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                </defs>
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900/30 rounded-xl p-3 border border-slate-100/50 dark:border-slate-800/40">
            <h4 className="text-[10px] font-bold font-sans tracking-wide uppercase text-slate-400">Ontwikkelingsanalyse</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal mt-1">
              De stijging van een <strong>6</strong> in Blok 1 &amp; 2 naar een <strong>7</strong> in Blok 3 markeert de vakmatige en persoonlijke groei. Blok 4 toont de ultieme verfijning, klaar voor Niveau 2.
            </p>
          </div>

        </motion.div>

      </motion.div>

    </section>
  );
}
