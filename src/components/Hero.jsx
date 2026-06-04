import { motion } from 'framer-motion'

/*
 * Animated hero for the title slide: three stacked "memory layers" that
 * breathe, an orbiting ring of graph nodes, and connector lines that draw in.
 * Pure SVG + framer-motion, no assets.
 */
const node = (cx, cy, delay) => ({ cx, cy, delay })

const NODES = [
  node(150, 40, 0.2),
  node(250, 95, 0.45),
  node(255, 200, 0.7),
  node(150, 250, 0.95),
  node(45, 200, 1.2),
  node(40, 95, 1.45),
]

export default function Hero() {
  return (
    <motion.svg
      className="hero-svg"
      viewBox="0 0 300 300"
      initial="hidden"
      animate="show"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6366f1" />
          <stop offset="1" stopColor="#db2777" />
        </linearGradient>
        <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* connector lines between orbiting nodes */}
      {NODES.map((n, i) => {
        const m = NODES[(i + 1) % NODES.length]
        return (
          <motion.line
            key={`l${i}`}
            x1={n.cx} y1={n.cy} x2={m.cx} y2={m.cy}
            stroke="#c7c9f7" strokeWidth="1.4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.9 }}
            transition={{ delay: 0.6 + i * 0.12, duration: 0.7, ease: 'easeOut' }}
          />
        )
      })}
      {/* spokes to the center */}
      {NODES.map((n, i) => (
        <motion.line
          key={`s${i}`}
          x1={150} y1={150} x2={n.cx} y2={n.cy}
          stroke="#e2e3fb" strokeWidth="1.2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ delay: 0.9 + i * 0.1, duration: 0.6 }}
        />
      ))}

      {/* breathing stacked layers in the middle */}
      <motion.g
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ellipse cx="150" cy="172" rx="62" ry="22" fill="url(#g1)" opacity="0.22" />
        <ellipse cx="150" cy="150" rx="62" ry="22" fill="url(#g1)" opacity="0.45" />
        <ellipse cx="150" cy="128" rx="62" ry="22" fill="url(#g1)" />
        <ellipse cx="150" cy="128" rx="62" ry="22" fill="none" stroke="#fff" strokeWidth="1.5" opacity="0.5" />
      </motion.g>

      {/* orbiting nodes */}
      {NODES.map((n, i) => (
        <motion.circle
          key={`n${i}`}
          cx={n.cx} cy={n.cy} r="9"
          fill="#fff" stroke="url(#g1)" strokeWidth="3"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: n.delay, type: 'spring', stiffness: 220, damping: 14 }}
        />
      ))}

      {/* slow rotating accent ring */}
      <motion.circle
        cx="150" cy="150" r="118"
        fill="none" stroke="#a5b4fc" strokeWidth="1.2"
        strokeDasharray="3 10" opacity="0.6"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '150px 150px' }}
      />
    </motion.svg>
  )
}
