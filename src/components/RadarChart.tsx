import { useState } from 'react';
import { SkillMeasurement } from '../types';
import { motion } from 'motion/react';
import { TrendingUp, Plus, Minus, Info } from 'lucide-react';

const skillsData: SkillMeasurement[] = [
  { name: 'Kritisch denken', zeroMeting: 5, semester1: 7.5, semester2: 8.5 },
  { name: 'Creativiteit', zeroMeting: 7, semester1: 8, semester2: 8.5 },
  { name: 'Nieuwsgierigheid', zeroMeting: 8, semester1: 8, semester2: 8.5 },
  { name: 'Communiceren', zeroMeting: 7, semester1: 8, semester2: 9 },
  { name: 'Samenwerken', zeroMeting: 5, semester1: 6, semester2: 8 },
  { name: 'Leiderschap', zeroMeting: 4, semester1: 6, semester2: 7 },
  { name: 'Initiatief', zeroMeting: 5, semester1: 7, semester2: 7.5 },
  { name: 'Commercieel bewustzijn', zeroMeting: 4, semester1: 7, semester2: 8 },
  { name: 'Doorzettingsvermogen', zeroMeting: 3, semester1: 6, semester2: 9 },
  { name: 'Aanpassingsvermogen', zeroMeting: 6, semester1: 7, semester2: 8.5 },
  { name: 'Zelfsturing', zeroMeting: 4, semester1: 7, semester2: 9 },
  { name: 'Verantwoordelijkheidsbesef', zeroMeting: 5, semester1: 6, semester2: 7.5 }
];

export default function RadarChart() {
  const [activeSkill, setActiveSkill] = useState<number | null>(null);
  const [showZero, setShowZero] = useState(true);
  const [showS1, setShowS1] = useState(true);
  const [showS2, setShowS2] = useState(true);

  // SVG Geometry Details
  const cx = 300;
  const cy = 300;
  const maxRadius = 180;
  const totalPoints = skillsData.length;

  const getCoordinates = (index: number, score: number) => {
    const angle = (index * 2 * Math.PI) / totalPoints - Math.PI / 2;
    const r = (score / 10) * maxRadius;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    return { x, y };
  };

  const getPolygonPoints = (key: 'zeroMeting' | 'semester1' | 'semester2') => {
    return skillsData
      .map((skill, index) => {
        const { x, y } = getCoordinates(index, skill[key]);
        return `${x},${y}`;
      })
      .join(' ');
  };

  // Color Definitions matching requested colors
  // Green (0-meting), Blue (semester 1), Orange (semester 2)
  const colors = {
    zero: {
      stroke: '#10b981', // EMERALD 500
      fill: 'rgba(16, 185, 129, 0.12)',
      dot: '#10b981',
      bgText: 'bg-emerald-50 text-emerald-800 border-emerald-200'
    },
    s1: {
      stroke: '#2563eb', // BLUE 600
      fill: 'rgba(37, 99, 235, 0.12)',
      dot: '#2563eb',
      bgText: 'bg-blue-50 text-blue-800 border-blue-200'
    },
    s2: {
      stroke: '#ea580c', // ORANGE 600
      fill: 'rgba(234, 88, 12, 0.12)',
      dot: '#ea580c',
      bgText: 'bg-orange-50 text-orange-800 border-orange-200'
    }
  };

  const gridLevels = [2, 4, 6, 8, 10];

  const currentActiveSkillObj = activeSkill !== null ? skillsData[activeSkill] : null;

  return (
    <div id="radar-chart-section" className="bg-white rounded-2xl border border-slate-100 p-6 md:p-10 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Left Column: Outer Information / Selector and Highlights */}
        <div className="lg:col-span-4 flex flex-col justify-between h-full space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-2 bg-sage-50 text-sage-800 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Ontwikkeling</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-display font-medium text-slate-900 leading-tight">
              De 12 CE-skills
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Bij Commerciële Economie aan de HvA staan deze twaalf skills centraal. 
              Mijn groei is gemeten op drie momenten: de startmeting (0-meting), direct na Semester 1 en aan het einde van Semester 2.
            </p>
          </div>

          {/* Interactive Layer Toggles */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Filters</span>
            <div className="flex flex-col gap-2">
              <button
                id="toggle-zero-btn"
                onClick={() => setShowZero(!showZero)}
                className={`flex items-center justify-between w-full p-2.5 px-4 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  showZero 
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800 shadow-xs' 
                    : 'bg-slate-50 border-slate-200/60 text-slate-400 line-through opacity-60'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <span className="w-3 h-3 rounded-full bg-emerald-500 block" />
                  <span>0-meting (September)</span>
                </div>
                <span className="text-[10px] bg-white px-2 py-0.5 rounded-md border border-slate-100 shadow-2xs">Begin</span>
              </button>

              <button
                id="toggle-s1-btn"
                onClick={() => setShowS1(!showS1)}
                className={`flex items-center justify-between w-full p-2.5 px-4 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  showS1 
                    ? 'bg-blue-50 border-blue-200 text-blue-800 shadow-xs' 
                    : 'bg-slate-50 border-slate-200/60 text-slate-400 line-through opacity-60'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <span className="w-3 h-3 rounded-full bg-blue-500 block" />
                  <span>Semester 1 (Februari)</span>
                </div>
                <span className="text-[10px] bg-white px-2 py-0.5 rounded-md border border-slate-100 shadow-2xs">Midden</span>
              </button>

              <button
                id="toggle-s2-btn"
                onClick={() => setShowS2(!showS2)}
                className={`flex items-center justify-between w-full p-2.5 px-4 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  showS2 
                    ? 'bg-orange-50 border-orange-200 text-orange-800 shadow-xs' 
                    : 'bg-slate-50 border-slate-200/60 text-slate-400 line-through opacity-60'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <span className="w-3 h-3 rounded-full bg-orange-600 block" />
                  <span>Semester 2 (Juni)</span>
                </div>
                <span className="text-[10px] bg-white px-2 py-0.5 rounded-md border border-slate-100 shadow-2xs">Einde</span>
              </button>
            </div>
            <span className="text-[10px] text-slate-400 italic block mt-1">
              * Tip: Beweeg over de namen op de grafiek voor een diepgaand verloop.
            </span>
          </div>

          {/* Interactive Tooltip Card */}
          <div className="min-h-[148px] pt-4">
            {currentActiveSkillObj ? (
              <motion.div
                id="active-skill-drilldown"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-50/80 rounded-xl border border-slate-200/50 p-4 space-y-3"
              >
                <div className="flex justify-between items-start">
                  <h4 className="font-semibold text-sm text-slate-900">{currentActiveSkillObj.name}</h4>
                  <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/50">
                    Groei: +{(currentActiveSkillObj.semester2 - currentActiveSkillObj.zeroMeting).toFixed(1)}
                  </span>
                </div>
                
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-white p-2 rounded-lg border border-slate-100">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase">Sept</span>
                    <span className="text-base font-display font-medium text-emerald-600">{currentActiveSkillObj.zeroMeting}</span>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-100">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase">Feb</span>
                    <span className="text-base font-display font-medium text-blue-600">{currentActiveSkillObj.semester1}</span>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-100">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase">Juni</span>
                    <span className="text-base font-display font-medium text-orange-600">{currentActiveSkillObj.semester2}</span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="bg-slate-50/40 rounded-xl border border-dashed border-slate-200 p-4 h-full flex flex-col justify-center items-center text-center">
                <Info className="w-5 h-5 text-slate-300 mb-2" />
                <span className="text-xs text-slate-400 font-medium leading-relaxed px-4">
                  Beweeg je muis over de grafiekpunten of labels om de precieze groei per indicator te vergelijken.
                </span>
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Custom SVGRadarChart */}
        <div className="lg:col-span-8 flex justify-center items-center relative py-2">
          <div id="radar-svg-container" className="w-full max-w-[500px] aspect-square relative selection:bg-none">
            
            {/* SVG Plot */}
            <svg
              viewBox="0 0 600 600"
              className="w-full h-full overflow-visible"
              style={{ userSelect: 'none' }}
            >
              <defs>
                {/* Clean shadow for elements */}
                <filter id="soft-shadow" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.06" />
                </filter>
              </defs>

              {/* Dodecagon Grid Lines */}
              {gridLevels.map((level) => {
                const points = skillsData
                  .map((_, i) => {
                    const angle = (i * 2 * Math.PI) / totalPoints - Math.PI / 2;
                    const r = (level / 10) * maxRadius;
                    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
                  })
                  .join(' ');
                
                return (
                  <g key={`grid-${level}`}>
                    <polygon
                      points={points}
                      fill="none"
                      stroke="#f1f5f9"
                      strokeWidth="1.5"
                    />
                    {/* Grid Numbers (along the 12 o'clock axis) */}
                    <text
                      x={cx}
                      y={cy - (level / 10) * maxRadius + 4}
                      className="text-[10px] font-mono font-medium fill-slate-300 text-center"
                      textAnchor="middle"
                    >
                      {level}
                    </text>
                  </g>
                );
              })}

              {/* Axis lines (from center to corners) */}
              {skillsData.map((_, i) => {
                const angle = (i * 2 * Math.PI) / totalPoints - Math.PI / 2;
                const outerX = cx + maxRadius * Math.cos(angle);
                const outerY = cy + maxRadius * Math.sin(angle);
                const isHovered = activeSkill === i;

                return (
                  <line
                    key={`axis-${i}`}
                    x1={cx}
                    y1={cy}
                    x2={outerX}
                    y2={outerY}
                    stroke={isHovered ? '#cbd5e1' : '#f1f5f9'}
                    strokeWidth={isHovered ? '2' : '1'}
                    className="transition-colors duration-200"
                  />
                );
              })}

              {/* Startmeting (Zero Meting) Area */}
              {showZero && (
                <polygon
                  points={getPolygonPoints('zeroMeting')}
                  fill={colors.zero.fill}
                  stroke={colors.zero.stroke}
                  strokeWidth="2"
                  strokeDasharray="4 2"
                  className="transition-all duration-300"
                />
              )}

              {/* Semester 1 Area */}
              {showS1 && (
                <polygon
                  points={getPolygonPoints('semester1')}
                  fill={colors.s1.fill}
                  stroke={colors.s1.stroke}
                  strokeWidth="2"
                  className="transition-all duration-300"
                />
              )}

              {/* Semester 2 Area */}
              {showS2 && (
                <polygon
                  points={getPolygonPoints('semester2')}
                  fill={colors.s2.fill}
                  stroke={colors.s2.stroke}
                  strokeWidth="3.5"
                  className="transition-all duration-300"
                  filter="url(#soft-shadow)"
                />
              )}

              {/* Highlight Lines for Hovered Skill */}
              {activeSkill !== null && (
                <g>
                  {/* Highlight axis line */}
                  {(() => {
                    const angle = (activeSkill * 2 * Math.PI) / totalPoints - Math.PI / 2;
                    const maxOuterX = cx + (maxRadius + 15) * Math.cos(angle);
                    const maxOuterY = cy + (maxRadius + 15) * Math.sin(angle);
                    return (
                      <line
                        x1={cx}
                        y1={cy}
                        x2={maxOuterX}
                        y2={maxOuterY}
                        stroke="#94a3b8"
                        strokeWidth="1.5"
                        strokeDasharray="3 3"
                      />
                    );
                  })()}
                </g>
              )}

              {/* Interactive Dots Plotting */}
              {skillsData.map((skill, index) => {
                const isHovered = activeSkill === index;
                const coordsZero = getCoordinates(index, skill.zeroMeting);
                const coordsS1 = getCoordinates(index, skill.semester1);
                const coordsS2 = getCoordinates(index, skill.semester2);

                return (
                  <g key={`dots-${index}`}>
                    {/* Hover zone circle (invisible trigger) */}
                    {(() => {
                      const angle = (index * 2 * Math.PI) / totalPoints - Math.PI / 2;
                      const triggerX = cx + (maxRadius + 10) * Math.cos(angle) * 0.75;
                      const triggerY = cy + (maxRadius + 10) * Math.sin(angle) * 0.75;
                      return (
                        <circle
                          cx={triggerX}
                          cy={triggerY}
                          r="45"
                          className="fill-transparent cursor-pointer"
                          onMouseEnter={() => setActiveSkill(index)}
                          onMouseLeave={() => setActiveSkill(null)}
                        />
                      );
                    })()}

                    {/* Zero Meting Dot */}
                    {showZero && (
                      <circle
                        cx={coordsZero.x}
                        cy={coordsZero.y}
                        r={isHovered ? 4.5 : 3}
                        fill="white"
                        stroke={colors.zero.stroke}
                        strokeWidth={isHovered ? 2.5 : 1.5}
                        className="transition-all duration-150"
                      />
                    )}

                    {/* S1 Dot */}
                    {showS1 && (
                      <circle
                        cx={coordsS1.x}
                        cy={coordsS1.y}
                        r={isHovered ? 4.5 : 3}
                        fill="white"
                        stroke={colors.s1.stroke}
                        strokeWidth={isHovered ? 2.5 : 1.5}
                        className="transition-all duration-150"
                      />
                    )}

                    {/* S2 Dot */}
                    {showS2 && (
                      <circle
                        cx={coordsS2.x}
                        cy={coordsS2.y}
                        r={isHovered ? 6 : 4}
                        fill={colors.s2.dot}
                        stroke="white"
                        strokeWidth={isHovered ? 2.5 : 1.5}
                        className="transition-all duration-150 select-none pointer-events-none"
                      />
                    )}
                  </g>
                );
              })}

              {/* Labels on outer circle */}
              {skillsData.map((skill, index) => {
                const angle = (index * 2 * Math.PI) / totalPoints - Math.PI / 2;
                // Outer distance for labels
                const labelRadius = maxRadius + 24;
                const labelX = cx + labelRadius * Math.cos(angle);
                const labelY = cy + labelRadius * Math.sin(angle);
                const isHovered = activeSkill === index;

                // Dynamically adjust text alignment to prevent layout overflow
                let textAnchor = 'middle';
                let dx = 0;
                let dy = 4; // micro adjustments

                const cosVal = Math.cos(angle);
                const sinVal = Math.sin(angle);

                if (cosVal > 0.15) {
                  textAnchor = 'start';
                  dx = 2;
                } else if (cosVal < -0.15) {
                  textAnchor = 'end';
                  dx = -2;
                } else {
                  textAnchor = 'middle';
                }

                if (sinVal > 0.8) {
                  dy = 12; // lower vertical offset for bottom elements
                } else if (sinVal < -0.8) {
                  dy = -6; // higher vertical offset for top elements
                }

                return (
                  <text
                    key={`label-${index}`}
                    x={labelX + dx}
                    y={labelY + dy}
                    textAnchor={textAnchor}
                    className={`text-[10px] md:text-[11px] font-medium transition-all duration-200 cursor-pointer select-none ${
                      isHovered 
                        ? 'fill-indigo-900 font-bold scale-105' 
                        : 'fill-slate-600 font-medium'
                    }`}
                    onMouseEnter={() => setActiveSkill(index)}
                    onMouseLeave={() => setActiveSkill(null)}
                  >
                    {skill.name}
                  </text>
                );
              })}
            </svg>
          </div>
        </div>
        
      </div>

      {/* Under-Chart Quote (Requested wording) */}
      <div id="radar-summary-quote" className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 bg-slate-50/50 rounded-xl p-4 md:p-6">
        <div className="bg-sage-600 text-white rounded-lg p-2.5 shadow-2xs shrink-0">
          <TrendingUp className="w-5 h-5" />
        </div>
        <p className="text-slate-700 text-sm md:text-base leading-relaxed italic">
          "De grootste groei zit in doorzettingsvermogen (+6), zelfsturing (+5) en commercieel bewustzijn (+4). Dat zijn precies de skills waar ik een jaar geleden het meest moeite mee had."
        </p>
      </div>

    </div>
  );
}
