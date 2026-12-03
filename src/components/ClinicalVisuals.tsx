import React from 'react';

export function ClinicBrandMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M9.5 6.5C6.8 6.5 4.8 8.7 4.8 11.9C4.8 15.8 6.9 18.6 7.8 22.8C8.3 25.2 9.2 26.8 10.6 26.8C12.1 26.8 12.7 24.4 13.7 21.8C14.3 20.2 15.1 19.6 16 19.6C16.9 19.6 17.7 20.2 18.3 21.8C19.3 24.4 19.9 26.8 21.4 26.8C22.8 26.8 23.7 25.2 24.2 22.8C25.1 18.6 27.2 15.8 27.2 11.9C27.2 8.7 25.2 6.5 22.5 6.5C20.2 6.5 18.5 7.9 16 7.9C13.5 7.9 11.8 6.5 9.5 6.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 11.5C12.2 12.6 14 13 16 13C18 13 19.8 12.6 21.5 11.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}

export function TreatmentDiagram({ type }: { type: 'scaling' | 'rct' | 'pediatric' }) {
  if (type === 'scaling') {
    return (
      <div className="relative h-52 w-full overflow-hidden bg-gradient-to-br from-teal-50/90 via-slate-50 to-cyan-50/70 dark:from-slate-800/80 dark:via-slate-900 dark:to-teal-950/50 flex items-center justify-center p-6 border-b border-slate-200/70 dark:border-slate-800">
        <svg viewBox="0 0 260 150" className="w-full max-w-[230px] h-auto" aria-hidden="true">
          <defs>
            <linearGradient id="enamelGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>
          </defs>
          <path
            d="M45 98 Q130 78 215 98"
            fill="none"
            stroke="#0D9488"
            strokeWidth="2"
            strokeDasharray="4 4"
            opacity="0.45"
          />
          {[68, 108, 152, 192].map((cx, i) => (
            <g key={cx} transform={`translate(${cx}, ${i === 1 || i === 2 ? 48 : 54})`}>
              <rect
                x="-16"
                y="-22"
                width="32"
                height="44"
                rx="11"
                fill="url(#enamelGrad)"
                stroke="#94A3B8"
                strokeWidth="1.5"
              />
              <path
                d="M-8 -10 Q0 -14 8 -10"
                fill="none"
                stroke="#0D9488"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.7"
              />
            </g>
          ))}
          <path
            d="M24 38 C55 24, 92 26, 118 38"
            fill="none"
            stroke="#0D9488"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="122" cy="40" r="3.5" fill="#0D9488" />
          <path
            d="M132 34 Q142 27 152 34 M134 45 Q144 38 154 45"
            fill="none"
            stroke="#14B8A6"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute bottom-3 left-4 font-mono-num text-[11px] text-teal-800 dark:text-teal-300 tracking-wide">
          ULTRASONIC SCALER · 28 kHz
        </span>
      </div>
    );
  }

  if (type === 'rct') {
    return (
      <div className="relative h-52 w-full overflow-hidden bg-gradient-to-br from-slate-50 via-teal-50/50 to-slate-100 dark:from-slate-900 dark:via-slate-800/70 dark:to-slate-900 flex items-center justify-center p-6 border-b border-slate-200/70 dark:border-slate-800">
        <svg viewBox="0 0 240 150" className="w-full max-w-[210px] h-auto" aria-hidden="true">
          <path
            d="M84 30 C76 30, 68 42, 70 58 C72 74, 86 92, 92 126 C94 134, 102 134, 105 122 C110 100, 114 88, 120 88 C126 88, 130 100, 135 122 C138 134, 146 134, 148 126 C154 92, 168 74, 170 58 C172 42, 164 30, 156 30 C142 30, 132 37, 120 37 C108 37, 98 30, 84 30 Z"
            fill="#FFFFFF"
            stroke="#64748B"
            strokeWidth="1.75"
          />
          <path
            d="M101 58 C101 49, 139 49, 139 58 C139 68, 129 73, 127 92 L139 124 M113 92 L101 124"
            fill="none"
            stroke="#0D9488"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line x1="120" y1="14" x2="120" y2="54" stroke="#0F766E" strokeWidth="1.75" strokeDasharray="3 3" />
          <circle cx="101" cy="124" r="3" fill="#0D9488" />
          <circle cx="139" cy="124" r="3" fill="#0D9488" />
        </svg>
        <span className="absolute bottom-3 left-4 font-mono-num text-[11px] text-slate-600 dark:text-slate-300 tracking-wide">
          ROTARY APEX-LOCATED ENDODONTICS
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-52 w-full overflow-hidden bg-gradient-to-br from-emerald-50/70 via-slate-50 to-teal-50/80 dark:from-slate-900 dark:via-emerald-950/25 dark:to-slate-900 flex items-center justify-center p-6 border-b border-slate-200/70 dark:border-slate-800">
      <svg viewBox="0 0 250 150" className="w-full max-w-[220px] h-auto" aria-hidden="true">
        <path
          d="M36 96 C62 42, 188 42, 214 96"
          fill="none"
          stroke="#94A3B8"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        {[58, 88, 125, 162, 192].map((x, idx) => {
          const y = idx === 2 ? 52 : idx === 1 || idx === 3 ? 58 : 72;
          const isWisdom = idx === 0 || idx === 4;
          return (
            <g key={x} transform={`translate(${x}, ${y})`}>
              <rect
                x={isWisdom ? -11 : -13}
                y={isWisdom ? -13 : -16}
                width={isWisdom ? 22 : 26}
                height={isWisdom ? 26 : 32}
                rx="8"
                fill={isWisdom ? '#CCFBF1' : '#FFFFFF'}
                stroke={isWisdom ? '#0D9488' : '#64748B'}
                strokeWidth="1.6"
              />
            </g>
          );
        })}
        <path
          d="M42 114 L74 114 M176 114 L208 114"
          stroke="#0D9488"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute bottom-3 left-4 font-mono-num text-[11px] text-teal-800 dark:text-teal-300 tracking-wide">
        ATRAUMATIC EXTRACTION &amp; PEDIATRIC CARE
      </span>
    </div>
  );
}

export function SmileComparisonVisual({
  type,
  splitPercent,
}: {
  type: 'whitening' | 'aligners' | 'bonding';
  splitPercent: number;
}) {
  const renderTeethSet = (mode: 'before' | 'after') => {
    const isAfter = mode === 'after';
    const fill =
      type === 'whitening'
        ? isAfter
          ? '#FFFFFF'
          : '#E8DFC5'
        : isAfter
          ? '#F8FAFC'
          : '#EDE7D9';
    const stroke = isAfter ? '#0D9488' : '#94A3B8';

    const teeth = [
      { x: 48, w: 30, h: 48, rot: isAfter ? 0 : type === 'aligners' ? -7 : 0, dy: isAfter ? 0 : type === 'aligners' ? 6 : 0 },
      { x: 84, w: 34, h: 56, rot: isAfter ? 0 : type === 'aligners' ? 6 : 0, dy: 0 },
      { x: 124, w: 40, h: 64, rot: isAfter ? 0 : type === 'aligners' ? -4 : 0, dy: 0, chip: !isAfter && type === 'bonding' },
      { x: 170, w: 40, h: 64, rot: isAfter ? 0 : type === 'aligners' ? 5 : 0, dy: 0, gap: !isAfter && type === 'bonding' ? 6 : 0 },
      { x: 216, w: 34, h: 56, rot: isAfter ? 0 : type === 'aligners' ? -5 : 0, dy: 0 },
      { x: 256, w: 30, h: 48, rot: isAfter ? 0 : type === 'aligners' ? 7 : 0, dy: isAfter ? 0 : type === 'aligners' ? 5 : 0 },
    ];

    return (
      <svg viewBox="0 0 340 160" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <rect
          width="340"
          height="160"
          fill={isAfter ? '#F0FDFA' : '#F8FAFC'}
          className={isAfter ? 'dark:fill-[#0B1D1E]' : 'dark:fill-[#111827]'}
        />
        <path
          d="M20 48 Q170 24 320 48 L320 0 L20 0 Z"
          fill={isAfter ? '#FDA4AF' : '#E2A3A8'}
          opacity={isAfter ? '0.32' : '0.24'}
        />
        <g transform="translate(0, 40)">
          {teeth.map((t, i) => (
            <g
              key={i}
              transform={`translate(${t.x + (t.gap || 0)}, ${t.dy}) rotate(${t.rot} ${t.w / 2} ${t.h / 2})`}
            >
              {t.chip ? (
                <path
                  d={`M0 8 Q0 0 10 0 L${t.w - 10} 0 Q${t.w} 0 ${t.w} 8 L${t.w} ${t.h - 14} L${t.w - 14} ${t.h - 4} L10 ${t.h - 4} Q0 ${t.h - 4} 0 ${t.h - 12} Z`}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth="1.5"
                />
              ) : (
                <rect
                  width={t.w}
                  height={t.h}
                  rx="10"
                  fill={fill}
                  stroke={stroke}
                  strokeWidth="1.5"
                />
              )}
              <line
                x1={t.w * 0.25}
                y1={10}
                x2={t.w * 0.25}
                y2={t.h - 14}
                stroke={isAfter ? '#FFFFFF' : '#CBD5E1'}
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.7"
              />
            </g>
          ))}
        </g>
      </svg>
    );
  };

  return (
    <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 select-none">
      <div className="absolute inset-0">{renderTeethSet('after')}</div>
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
      >
        {renderTeethSet('before')}
      </div>
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-teal-600 dark:bg-teal-400 pointer-events-none"
        style={{ left: `${splitPercent}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white dark:bg-slate-900 border-2 border-teal-600 dark:border-teal-400 shadow-sm flex items-center justify-center text-teal-700 dark:text-teal-300 text-xs font-semibold">
          ↔
        </div>
      </div>
    </div>
  );
}
