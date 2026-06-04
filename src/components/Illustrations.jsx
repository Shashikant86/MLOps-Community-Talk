import { motion } from 'framer-motion'

/*
 * Small looping SVG illustrations used as side-art on otherwise text-only
 * slides. Each uses its own gradient id to avoid clashing defs, and animates
 * forever so the slide feels alive. White-background friendly.
 */

/* Memory fills up over a session, then wipes to zero. "Starts from scratch." */
export function SessionReset() {
  const bars = [0, 1, 2, 3, 4]
  return (
    <svg className="ill-svg" viewBox="0 0 300 280" aria-hidden="true">
      <defs>
        <linearGradient id="gReset" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6366f1" />
          <stop offset="1" stopColor="#db2777" />
        </linearGradient>
      </defs>
      {/* context window frame */}
      <rect x="34" y="34" width="232" height="212" rx="16" fill="#fff" stroke="#e7e8ef" strokeWidth="2" />
      <text x="50" y="60" fontSize="13" fontWeight="700" fill="#6b7185" fontFamily="monospace">context</text>
      {/* filling bars */}
      {bars.map((i) => (
        <g key={i}>
          <rect x="50" y={78 + i * 30} width="200" height="16" rx="8" fill="#eef0ff" />
          <motion.rect
            x="50" y={78 + i * 30} height="16" rx="8" fill="url(#gReset)"
            animate={{ width: [0, 200, 200, 0] }}
            transition={{
              duration: 4.2, repeat: Infinity, ease: 'easeInOut',
              times: [0, 0.55, 0.78, 0.86], delay: i * 0.12,
            }}
          />
        </g>
      ))}
      {/* reset flash */}
      <motion.circle
        cx="240" cy="58" r="6" fill="#db2777"
        animate={{ opacity: [0, 0, 1, 0], scale: [1, 1, 1.6, 1] }}
        transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.78, 0.84, 0.92] }}
      />
    </svg>
  )
}

/* Problem 1: context bars that decay / shrink in waves. */
export function SessionsDegrade() {
  const bars = [0, 1, 2, 3, 4]
  return (
    <svg viewBox="0 0 220 90" className="ci-svg" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="gDeg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6366f1" />
          <stop offset="1" stopColor="#a5b4fc" />
        </linearGradient>
      </defs>
      {bars.map((i) => (
        <motion.rect
          key={i} x={16 + i * 40} width="26" rx="6" fill="url(#gDeg)"
          animate={{ y: [14, 52, 14], height: [62, 24, 62], opacity: [1, 0.25, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.35 }}
        />
      ))}
    </svg>
  )
}

/* Problem 2: noisy dots light up while the real signal stays dim; a scan sweeps. */
export function NoisyRetrieval() {
  const noise = [
    [24, 24], [60, 18], [96, 30], [132, 20], [168, 26],
    [40, 56], [76, 64], [148, 58], [184, 50], [112, 68],
  ]
  return (
    <svg viewBox="0 0 220 90" className="ci-svg" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      {noise.map(([x, y], i) => (
        <motion.circle
          key={i} cx={x} cy={y} r="5" fill="#c7c9f7"
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 1.6, repeat: Infinity, delay: (i % 5) * 0.28 }}
        />
      ))}
      {/* the real signal: stays faint, never quite caught */}
      <motion.circle
        cx="112" cy="44" r="7" fill="#db2777"
        animate={{ opacity: [0.15, 0.4, 0.15] }}
        transition={{ duration: 2.4, repeat: Infinity }}
      />
      {/* scanning magnifier */}
      <motion.g animate={{ x: [-10, 200, -10] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
        <circle cx="12" cy="44" r="13" fill="none" stroke="#4f46e5" strokeWidth="2.5" />
        <line x1="22" y1="54" x2="30" y2="62" stroke="#4f46e5" strokeWidth="2.5" strokeLinecap="round" />
      </motion.g>
    </svg>
  )
}

/* Problem 3: the "why" note drifts away from the code and fades. */
export function IntentOutside() {
  return (
    <svg viewBox="0 0 220 90" className="ci-svg" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      {/* code window */}
      <rect x="14" y="20" width="92" height="54" rx="8" fill="#fff" stroke="#e7e8ef" strokeWidth="2" />
      <rect x="24" y="32" width="40" height="5" rx="2.5" fill="#c7c9f7" />
      <rect x="24" y="44" width="64" height="5" rx="2.5" fill="#e7e8ef" />
      <rect x="24" y="56" width="52" height="5" rx="2.5" fill="#e7e8ef" />
      {/* breaking dashed link */}
      <motion.line
        x1="106" y1="46" x2="150" y2="46" stroke="#db2777" strokeWidth="2" strokeDasharray="4 4"
        animate={{ opacity: [0.9, 0.1, 0.9] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      {/* the intent note drifting off + fading */}
      <motion.g
        animate={{ y: [0, -18, 0], opacity: [1, 0.1, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="150" y="30" width="58" height="34" rx="8" fill="#fdf2f8" stroke="#f9a8d4" strokeWidth="2" />
        <text x="179" y="51" fontSize="15" fontWeight="800" fill="#db2777" textAnchor="middle" fontFamily="monospace">why?</text>
      </motion.g>
    </svg>
  )
}

/* Scattered markdown files snap into a neat, tagged, governed stack. */
export function ChaosToOrder() {
  // each file animates between a messy pose and an aligned slot (reverse loop)
  const files = [
    { from: { x: 12, y: 18, r: -16 }, to: { x: 70, y: 60, r: 0 }, c: '#a5b4fc' },
    { from: { x: 150, y: 10, r: 12 }, to: { x: 70, y: 96, r: 0 }, c: '#c7b5fd' },
    { from: { x: 38, y: 150, r: 9 }, to: { x: 70, y: 132, r: 0 }, c: '#f9a8d4' },
    { from: { x: 170, y: 140, r: -11 }, to: { x: 70, y: 168, r: 0 }, c: '#93c5fd' },
  ]
  return (
    <svg className="ill-svg" viewBox="0 0 300 280" aria-hidden="true">
      <defs>
        <linearGradient id="gOrder" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6366f1" />
          <stop offset="1" stopColor="#db2777" />
        </linearGradient>
      </defs>
      {/* the governed container they snap into */}
      <motion.rect
        x="56" y="46" width="160" height="150" rx="14"
        fill="#fafbff" stroke="#ddd6fe" strokeWidth="2"
        animate={{ opacity: [0.2, 0.2, 1, 1, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, times: [0, 0.35, 0.5, 0.85, 1] }}
      />
      {files.map((f, i) => (
        <motion.g
          key={i}
          initial={{ x: f.from.x, y: f.from.y, rotate: f.from.r }}
          animate={{
            x: [f.from.x, f.to.x, f.to.x, f.from.x],
            y: [f.from.y, f.to.y, f.to.y, f.from.y],
            rotate: [f.from.r, 0, 0, f.from.r],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', times: [0, 0.45, 0.85, 1], delay: i * 0.08 }}
        >
          <rect width="120" height="26" rx="6" fill="#fff" stroke="#e7e8ef" strokeWidth="1.5" />
          <rect x="8" y="8" width="10" height="10" rx="3" fill={f.c} />
          <rect x="26" y="10" width="78" height="6" rx="3" fill="#e7e8ef" />
        </motion.g>
      ))}
      {/* "governed" badge */}
      <motion.g
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        transition={{ duration: 6, repeat: Infinity, times: [0, 0.5, 0.6, 0.85, 1] }}
      >
        <rect x="98" y="206" width="78" height="24" rx="12" fill="url(#gOrder)" />
        <text x="137" y="222" fontSize="12" fontWeight="700" fill="#fff" textAnchor="middle" fontFamily="monospace">governed</text>
      </motion.g>
    </svg>
  )
}
