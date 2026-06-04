import { Fragment, useCallback, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Hero from './components/Hero.jsx'
import Terminal from './components/Terminal.jsx'
import {
  SessionReset, ChaosToOrder,
  SessionsDegrade, NoisyRetrieval, IntentOutside,
} from './components/Illustrations.jsx'
import {
  IconBolt, IconBook, IconBrain, IconBridge, IconClock, IconDatabase,
  IconGear, IconGithub, IconGraph, IconLinkedin, IconRecycle, IconSearch,
  IconSession, IconShield, IconSparkle, IconTarget, IconX,
} from './components/Icons.jsx'

/* card tag with a leading icon */
const Tag = ({ icon: I, children }) => (
  <span className="tag"><span className="tag-ic"><I size={16} /></span>{children}</span>
)

/* ---------- tiny animation helpers ---------- */
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.12 } },
}
const rise = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
}
const M = ({ children, className, style }) => (
  <motion.div variants={rise} className={className} style={style}>
    {children}
  </motion.div>
)
const Li = ({ n, children }) => (
  <motion.li variants={rise}>
    <span className="n">{n}</span>
    <span>{children}</span>
  </motion.li>
)
const Slide = ({ children }) => (
  <motion.div className="slide" variants={stagger} initial="hidden" animate="show">
    {children}
  </motion.div>
)

/* ---------- Harness diagram: Memory <-> Harness -> Execution ---------- */
const HarnessDiagram = () => (
  <div className="hdiagram">
    <div className="hnode"><b>Memory</b><small>store &amp; recall</small></div>
    <span className="harrow">⇄</span>
    <motion.div
      className="hnode hub"
      animate={{ scale: [1, 1.04, 1], boxShadow: ['0 14px 30px -22px rgba(79,70,229,0.4)', '0 22px 50px -20px rgba(79,70,229,0.7)', '0 14px 30px -22px rgba(79,70,229,0.4)'] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <b>Harness</b><small>orchestrate</small>
    </motion.div>
    <span className="harrow">→</span>
    <div className="hnode"><b>Execution</b><small>act on the repo</small></div>
  </div>
)

/* ---------- Continual learning loop: Memory -> Skills -> Harness -> ... ---------- */
const Cycle = () => {
  const nodes = [
    { t: 'Memory', s: 'store, refine, govern' },
    { t: 'Skills', s: 'extract & reuse' },
    { t: 'Harness', s: 'handoff & optimize' },
  ]
  const [active, setActive] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % nodes.length), 1300)
    return () => clearInterval(id)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="cycle">
      {nodes.map((n, k) => (
        <Fragment key={n.t}>
          <motion.div
            className={`cnode ${active === k ? 'on' : ''}`}
            animate={active === k ? { y: -4 } : { y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <b>{n.t}</b><small>{n.s}</small>
          </motion.div>
          <span className="carrow">{k === nodes.length - 1 ? '↻' : '→'}</span>
        </Fragment>
      ))}
      <span className="cloop">continual loop, no catastrophic forgetting</span>
    </div>
  )
}

/* two-column slide body: text on the left, looping art on the right */
const Split = ({ children, art }) => (
  <motion.div className="split-2" variants={stagger}>
    <motion.div className="split-text" variants={stagger}>{children}</motion.div>
    <motion.div className="split-art" variants={rise}>{art}</motion.div>
  </motion.div>
)

/* pipeline with a highlight that sweeps through the stages */
const PIPE = ['Collect', 'Index', 'Retrieve', 'Govern', 'Pack']
const PipelineFlow = () => {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % PIPE.length), 750)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="pipeline">
      {PIPE.map((s, i) => (
        <Fragment key={s}>
          <motion.span
            className={`step ${s === 'Govern' ? 'hi' : ''} ${active === i ? 'flow' : ''}`}
            animate={{ y: active === i ? -4 : 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          >
            {s}
          </motion.span>
          {i < PIPE.length - 1 && <span className="arrow">→</span>}
        </Fragment>
      ))}
    </div>
  )
}

/* ============================ SLIDES ============================ */

const TitleSlide = () => (
  <Slide>
    <div className="title-hero">
      <div className="title-slide" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <M><span className="eyebrow">Memory engineering for coding agents</span></M>
        <M><h1 style={{ marginTop: 16 }}>Building Your Own<br />Memory Layer for<br /><span className="accent">Coding Agents</span></h1></M>
        <M>
          <div className="speaker-min">
            <b>Shashi Jagtap</b>
            <span>Founder, Superagentic AI</span>
          </div>
        </M>
        <M>
          <a className="title-event" href="https://luma.com/9k4ohvyj" target="_blank" rel="noreferrer">
            <span className="ev-date"><b>JUN</b>04</span>
            <span className="ev-meta">
              <b>The Hidden Layers of AI Systems: Memory, Retrieval &amp; Search</b>
              <span>MLOps Community London · Thursday, 4 June</span>
              <span className="ev-link">luma.com/9k4ohvyj</span>
            </span>
          </a>
        </M>
      </div>
      <motion.div variants={rise} className="title-art"><Hero /></motion.div>
    </div>
  </Slide>
)

const CodingMemorySlide = () => (
  <Slide>
    <M><span className="kicker">First, a definition</span></M>
    <M><h2>Memory for a coding agent is its own problem</h2></M>
    <M><p className="lead" style={{ marginBottom: 22, maxWidth: '64ch' }}>Most memory tools are built for general assistants. Code is different, so the memory has to be different too.</p></M>
    <motion.div className="grid cols-2" variants={stagger}>
      <M>
        <div className="card">
          <Tag icon={IconBrain}>General agent memory</Tag>
          <ul className="act-list">
            <li>Remembers <b>you</b>: preferences, facts, past chats.</li>
            <li>Subjective, and it just accumulates over time.</li>
            <li>A wrong memory is usually harmless.</li>
            <li>Recency and similarity are mostly enough.</li>
          </ul>
        </div>
      </M>
      <M>
        <div className="card" style={{ borderColor: 'var(--accent)' }}>
          <Tag icon={IconGraph}>Coding agent memory</Tag>
          <ul className="act-list">
            <li>Remembers the <b>codebase</b>: decisions, constraints, conventions, test mappings.</li>
            <li>Must stay verifiable against code that changes fast.</li>
            <li>A stale memory ships a bug.</li>
            <li>Needs exact identifiers <i>and</i> the why, not just similarity.</li>
          </ul>
        </div>
      </M>
    </motion.div>
    <M><p style={{ marginTop: 18 }} className="muted">Code is the ground truth. <b style={{ color: 'var(--ink)' }}>Memory has to hold the intent, and stay honest as the code moves.</b></p></M>
  </Slide>
)

const PromiseSlide = () => (
  <Slide>
    <M><span className="kicker">How we will approach it</span></M>
    <M><h2>Let's learn to reason about it, together</h2></M>
    <motion.div className="grid cols-3" variants={stagger} style={{ marginTop: 8 }}>
      <M><div className="card"><Tag icon={IconBook}>A vocabulary</Tag><p>The types of memory, so we stop treating it as one blob.</p></div></M>
      <M><div className="card"><Tag icon={IconGraph}>A pipeline</Tag><p>The stages a real memory layer moves through.</p></div></M>
      <M><div className="card" style={{ borderColor: 'var(--accent)' }}><Tag icon={IconShield}>A scorecard</Tag><p>A few questions to reflect on the agent you already run.</p></div></M>
    </motion.div>
  </Slide>
)

const ProblemIntroSlide = () => (
  <Slide>
    <Split art={<SessionReset />}>
      <M><span className="kicker">The problem</span></M>
      <M><h2>Working with a coding agent feels like onboarding a new developer every single day</h2></M>
      <M><p style={{ marginTop: 18 }} className="accent"><b>Not a failure of intelligence. A failure of memory.</b></p></M>
    </Split>
  </Slide>
)

const ProblemSlide = () => (
  <Slide>
    <M><span className="kicker">The problem</span></M>
    <M><h2>Three persistent problems</h2></M>
    <M><p className="lead" style={{ marginBottom: 22 }}>They repeat across every long running agent session.</p></M>
    <motion.div className="grid cols-3" variants={stagger}>
      <M><div className="card"><div className="card-ill"><SessionsDegrade /></div><Tag icon={IconSession}>01 · Sessions</Tag><h3>Sessions degrade</h3><p>Long context gets compressed, dropped, or forgotten. The reasoning disappears with it.</p></div></M>
      <M><div className="card"><div className="card-ill"><NoisyRetrieval /></div><Tag icon={IconSearch}>02 · Retrieval</Tag><h3>Retrieval is noisy</h3><p>Agents find the code, but not the reason behind the code. Code says <i>what</i>, never <i>why</i>.</p></div></M>
      <M><div className="card"><div className="card-ill"><IntentOutside /></div><Tag icon={IconTarget}>03 · Intent</Tag><h3>Intent lives outside code</h3><p>Requirements, decisions, trade offs, and test mappings vanish between sessions.</p></div></M>
    </motion.div>
  </Slide>
)

const EvolutionSlide = () => (
  <Slide>
    <M><span className="kicker">Landscape</span></M>
    <M><h2>How we got here: a progressive journey</h2></M>
    <motion.div variants={stagger}>
      <ul className="clean" style={{ gap: 11 }}>
        <Li n="1"><b>Agent files.</b> <code className="chip">CLAUDE.md</code>, <code className="chip">AGENTS.md</code>. Simple, always loaded context you pay for every session.</Li>
        <Li n="2"><b>Memory tools.</b> Agents generate persistent files, progress logs, and steering documents across runs.</Li>
        <Li n="3"><b>Skills.</b> Reusable procedural knowledge: patterns, workflows, and conventions loaded on demand.</Li>
        <Li n="4"><b>Agent harnesses.</b> Structured runtimes like OpenClaw for transparent orchestration and Hermes for compact, self curating memory.</Li>
        <Li n="5"><b>Consolidation and dreaming.</b> Agents review past sessions and rewrite their own memory, like Anthropic's Dreaming, on top of governed memory architectures.</Li>
      </ul>
    </motion.div>
    <M><p style={{ marginTop: 18 }} className="muted">Today, optimization happens at the intersection of <b style={{ color: 'var(--ink)' }}>Skills, Harness, and the Memory Layer.</b></p></M>
  </Slide>
)

const TaxonomySlide = () => (
  <Slide>
    <M><span className="kicker">Mental model</span></M>
    <M><h2>Memory has types, like human memory</h2></M>
    <motion.div className="grid cols-4" variants={stagger}>
      <M><div className="card"><Tag icon={IconClock}>Episodic</Tag><h3>What happened</h3><p>Session transcripts and debugging history.</p></div></M>
      <M><div className="card"><Tag icon={IconBook}>Semantic</Tag><h3>What is known</h3><p>Requirements, architecture, and facts.</p></div></M>
      <M><div className="card"><Tag icon={IconGear}>Procedural</Tag><h3>How it is done</h3><p>Coding standards, workflows, conventions. This is Skills.</p></div></M>
      <M><div className="card"><Tag icon={IconBolt}>Working</Tag><h3>Right now</h3><p>The current task and active context.</p></div></M>
    </motion.div>
    <M><p style={{ marginTop: 22 }}>Typed memory retrieves, filters, ranks, and ages far better than plain text chunks. <b>Skills are the optimized form of procedural memory.</b></p></M>
  </Slide>
)

const MapSlide = () => (
  <Slide>
    <M><span className="kicker">Landscape</span></M>
    <M><h2>The current market map</h2></M>
    <M>
      <table className="map">
        <thead>
          <tr><th>Approach</th><th>Examples</th><th>Solves</th><th>Misses</th></tr>
        </thead>
        <tbody>
          <tr><td><b>Always loaded files</b></td><td>CLAUDE.md, AGENTS.md</td><td>Simple and readable</td><td>Token heavy, static</td></tr>
          <tr><td><b>Scoped instructions</b></td><td>Claude, Copilot rules</td><td>Granularity</td><td>No lifecycle</td></tr>
          <tr><td><b>Repository retrieval</b></td><td>Cursor, Cody</td><td>Code lookup</td><td>Weak on intent</td></tr>
          <tr><td><b>Vector memory</b></td><td>Chroma, pgvector</td><td>Semantic recall</td><td>No structure or freshness</td></tr>
          <tr><td><b>Graph and managed</b></td><td>Mem0, Zep Graphiti</td><td>Relationships</td><td>Often general purpose</td></tr>
          <tr><td><b>Dedicated frameworks</b></td><td>Supermemory, Letta, Engram</td><td>MCP and persistence</td><td>Varies by tool</td></tr>
        </tbody>
      </table>
    </M>
    <M><p style={{ marginTop: 18 }} className="muted">Each approach adds value. A vector database is one index, not the layer. <b style={{ color: 'var(--ink)' }}>None alone is a complete memory layer.</b></p></M>
  </Slide>
)

const HarnessSlide = () => (
  <Slide>
    <M><span className="kicker">The bridge</span></M>
    <M><h2>The harness connects memory to execution</h2></M>
    <M><p className="lead" style={{ marginBottom: 24, maxWidth: '62ch' }}>The harness manages session handoff, memory read and write, and the optimization loop.</p></M>
    <M><HarnessDiagram /></M>
    <motion.div className="grid cols-2" variants={stagger} style={{ marginTop: 24 }}>
      <M><div className="card"><Tag icon={IconBridge}>OpenClaw</Tag><h3>Transparent orchestration</h3><p>Visible memory and explicit multi step orchestration you can read and trust.</p></div></M>
      <M><div className="card" style={{ borderColor: 'var(--accent)' }}><Tag icon={IconBolt}>Hermes</Tag><h3 className="accent">Compact, self curating</h3><p>Bounded memory, skill extraction, and intelligent forgetting that forces triage.</p></div></M>
    </motion.div>
    <M><p style={{ marginTop: 18 }} className="accent"><b>Memory without a capable harness is just storage.</b></p></M>
  </Slide>
)

const PipelineSlide = () => (
  <Slide>
    <M><span className="kicker">A way to frame it</span></M>
    <M><h2>A memory layer is a pipeline</h2></M>
    <M style={{ marginTop: 10 }}><PipelineFlow /></M>
    <M><p className="lead" style={{ marginTop: 30, maxWidth: '60ch' }}>Most teams stop at <b style={{ color: 'var(--ink)' }}>Index</b>. That is just search. The real wins start at <span className="accent"><b>Govern</b></span>.</p></M>
  </Slide>
)

const GovernSlide = () => (
  <Slide>
    <M><span className="kicker">The missing piece</span></M>
    <M><h2>Governance: memory needs a lifecycle</h2></M>
    <M><p className="lead" style={{ marginBottom: 24 }}>Repositories change fast. A stale decision can be worse than no memory at all. So every memory item carries a <b>state</b>.</p></M>
    <M>
      <div className="states">
        <div className="state active">Active<small>trusted, in force</small></div>
        <div className="state deprecated">Deprecated<small>warn when used</small></div>
        <div className="state legacy">Legacy<small>historical reference</small></div>
        <div className="state obsolete">Obsolete<small>prune or archive</small></div>
      </div>
    </M>
    <M><p style={{ marginTop: 26 }}>Plus <b>pinning</b> for critical constraints that must never be violated.</p></M>
  </Slide>
)

const SCORE_ROWS = [
  { k: 'Typed', q: 'Is memory split into episodic, semantic, procedural, working? Or one blob?' },
  { k: 'Retrieved', q: 'Hybrid recall: vector plus keyword plus graph? Or similarity only?' },
  { k: 'Governed', q: 'Does every item have a lifecycle and pinning? Or does nothing expire?' },
  { k: 'Packed', q: 'Do you send the smallest sufficient context? Or ten chunks and hope?' },
  { k: 'Evaluated', q: 'Do you measure retrieval like a system that ships? Or never?' },
]

const ScorecardSlide = () => (
  <Slide>
    <M><span className="kicker">Take this home</span></M>
    <M><h2>Score your agent's memory</h2></M>
    <M><p className="lead" style={{ marginBottom: 20 }}>Five questions. Every <b>no</b> is a gap you now know how to close.</p></M>
    <motion.div className="scorecard" variants={stagger}>
      {SCORE_ROWS.map((r, idx) => (
        <M key={r.k}>
          <div className="sc-row">
            <span className="sc-num">{idx + 1}</span>
            <span className="sc-key">{r.k}</span>
            <span className="sc-q">{r.q}</span>
            <span className="sc-box" />
          </div>
        </M>
      ))}
    </motion.div>
    <M><p style={{ marginTop: 18 }} className="muted"><b style={{ color: 'var(--ink)' }}>Most agents score 1 or 2 out of 5.</b></p></M>
  </Slide>
)

const BeforeAfterSlide = () => (
  <Slide>
    <M><span className="kicker">Proof</span></M>
    <M><h2>Same edit, same model. One agent remembers.</h2></M>
    <div className="ba-grid">
      <M>
        <div className="ba bad">
          <motion.span className="ba-stamp bad" initial={{ scale: 0, rotate: -25, opacity: 0 }} animate={{ scale: 1, rotate: -12, opacity: 1 }} transition={{ delay: 1.4, type: 'spring', stiffness: 260, damping: 12 }}>✕</motion.span>
          <div className="ba-head"><span className="ba-dot r" /> agent · no memory</div>
          <motion.div className="ba-body" variants={stagger}>
            <motion.div className="ba-line" variants={rise}><span className="p">❯</span> edit src/auth/service.py</motion.div>
            <motion.div className="ba-line dim" variants={rise}>set token TTL → never expires</motion.div>
            <motion.div className="ba-line dim" variants={rise}>tests pass · opened PR</motion.div>
          </motion.div>
          <div className="ba-foot bad">Broke a token-expiry rule it never knew existed.</div>
        </div>
      </M>
      <M>
        <div className="ba good">
          <motion.span className="ba-stamp good" initial={{ scale: 0, rotate: 25, opacity: 0 }} animate={{ scale: 1, rotate: 10, opacity: 1 }} transition={{ delay: 1.7, type: 'spring', stiffness: 260, damping: 12 }}>✓</motion.span>
          <div className="ba-head"><span className="ba-dot g" /> agent · with a memory layer</div>
          <motion.div className="ba-body" variants={stagger}>
            <motion.div className="ba-line" variants={rise}><span className="p">❯</span> edit src/auth/service.py</motion.div>
            <motion.div className="ba-line warn" variants={rise}>⚠ PINNED: tokens must expire after inactivity</motion.div>
            <motion.div className="ba-line dim" variants={rise}>impacted: session.py · test_session_expiry.py</motion.div>
            <motion.div className="ba-line ok" variants={rise}>→ kept TTL, added refresh token</motion.div>
          </motion.div>
          <div className="ba-foot good">Caught before it shipped.</div>
        </div>
      </M>
    </div>
    <M><p className="muted" style={{ marginTop: 18 }}><b style={{ color: 'var(--ink)' }}>The difference is governed memory.</b></p></M>
  </Slide>
)

const MyProblemSlide = () => (
  <Slide>
    <Split art={<ChaosToOrder />}>
      <M><span className="kicker">Then it happened to me</span></M>
      <M><h2>I hit the same wall, in my own work</h2></M>
      <M><p className="lead" style={{ maxWidth: '44ch' }}>Using Kiro, my agents generated piles of useful markdown. I had memory. I just could not trust it, find it, or retire it.</p></M>
    </Split>
  </Slide>
)

const SpecMemSlide = () => (
  <Slide>
    <M><span className="kicker">So, what I did</span></M>
    <M><h2>Remember my markdown pile? I gave it a memory layer</h2></M>
    <M><p className="lead" style={{ marginBottom: 18, maxWidth: '62ch' }}>SpecMem turns those agent generated artifacts into typed, governed memory. I made the four parts concrete. This is just one way to do it, not the way.</p></M>
    <motion.div className="grid cols-4" variants={stagger} style={{ marginTop: 8 }}>
      <M><div className="card"><Tag icon={IconBook}>Typed</Tag><p>Requirement, decision, and test mapping.</p></div></M>
      <M><div className="card"><Tag icon={IconRecycle}>Lifecycle</Tag><p>Active, deprecated, legacy, obsolete, with pinning.</p></div></M>
      <M><div className="card"><Tag icon={IconGraph}>Impact graph</Tag><p>Bidirectional links across specs, code, and tests.</p></div></M>
      <M><div className="card"><Tag icon={IconDatabase}>Vector store</Tag><p>Qdrant, Chroma, or LanceDB as the index.</p></div></M>
    </motion.div>
    <M><p style={{ marginTop: 18 }} className="muted">The point is not the tool. <b style={{ color: 'var(--ink)' }}>It is that each of these is a deliberate design choice you can make too.</b></p></M>
    <M>
      <a className="link-pill" href="https://github.com/SuperagenticAI/specmem" target="_blank" rel="noreferrer" style={{ marginTop: 16 }}>
        <IconGithub size={16} /> github.com/SuperagenticAI/specmem
      </a>
    </M>
  </Slide>
)

const DemoScanSlide = () => (
  <Slide>
    <M><span className="kicker">Live demo</span></M>
    <M><h2 style={{ marginBottom: 16 }}>Scan and build: specs become typed memory</h2></M>
    <M>
      <Terminal
        active
        title="specmem-demo"
        steps={[
          { cmd: 'uv run specmem version', out: [{ t: 'SpecMem version 0.2.2', c: 'dim' }] },
          {
            cmd: 'specmem scan .',
            out: [
              { t: 'Scanning . for specifications...', c: 'dim' },
              { t: '✓ Detected Kiro', c: 'ok' },
              '  Loaded 31 specification blocks',
              ' ',
              { t: 'Specifications by Type', c: 'head' },
              { t: '┏━━━━━━━━━━━━━┳━━━━━━━┓', c: 'dim' },
              { t: '┃ Type        ┃ Count ┃', c: 'dim' },
              { t: '┡━━━━━━━━━━━━━╇━━━━━━━┩', c: 'dim' },
              '│ decision    │     4 │',
              '│ design      │     7 │',
              '│ requirement │    15 │',
              '│ task        │     5 │',
              { t: '└─────────────┴───────┘', c: 'dim' },
            ],
          },
          {
            cmd: 'specmem build .',
            out: [
              { t: '✓ Loaded 31 blocks from Kiro', c: 'ok' },
              'Qdrant initialized',
              'Stored 31 blocks in Qdrant',
              { t: '✓ Built Agent Experience Pack at .specmem', c: 'ok' },
            ],
          },
        ]}
      />
    </M>
    <M>
      <div className="demo-stats">
        <span className="pill"><IconBook size={14} /> 31 typed blocks</span>
        <span className="pill"><IconRecycle size={14} /> 4 types</span>
        <span className="pill"><IconDatabase size={14} /> Stored in Qdrant</span>
        <a className="link-pill" href="https://github.com/SuperagenticAI/specmem-demo" target="_blank" rel="noreferrer"><IconGithub size={15} /> specmem-demo</a>
      </div>
    </M>
  </Slide>
)

const DemoQuerySlide = () => (
  <Slide>
    <M><span className="kicker">Live demo</span></M>
    <M><h2 style={{ marginBottom: 16 }}>Query: ask in plain English, get the specs that constrain the change</h2></M>
    <M>
      <Terminal
        active
        title="specmem-demo"
        steps={[
          {
            cmd: 'specmem query "What should I know before changing src/auth/service.py?"',
            out: [
              ' ',
              { t: '1. (0.581) session-auth/tasks.md    Task 4: refresh-token rotation in src/auth/service.py', c: 'file' },
              '2. (0.554) session-auth/design.md   Architecture: AuthService / SessionManager',
              '3. (0.526) session-auth/design.md   Testing Strategy: tests/auth/test_session_expiry.py',
              '4. (0.281) session-auth/design.md   Decision: inactivity expiry lives in SessionManager',
              '5. (0.280) session-auth/design.md   Overview',
            ],
          },
          {
            cmd: 'specmem query "why did we move off database sessions?"',
            out: [
              ' ',
              '1. (0.665) legacy-db-sessions/requirements.md   sessions stored as database rows',
              { t: '2. (0.615) session-auth/design.md   Migration Note: DEPRECATED, do not reintroduce', c: 'warn' },
              '3. (0.594) legacy-db-sessions/design.md   Why it was replaced',
            ],
          },
          {
            cmd: 'make test',
            out: [
              { t: '...                                                  [100%]', c: 'dim' },
              { t: '3 passed in 0.00s', c: 'ok' },
            ],
          },
        ]}
      />
    </M>
    <M><p className="muted" style={{ marginTop: 12 }}>RAG retrieves text. <b style={{ color: 'var(--ink)' }}>A memory layer returns the specs, decisions, and tests that constrain your change.</b></p></M>
  </Slide>
)

const ContinualLearningSlide = () => (
  <Slide>
    <M><span className="kicker">The future</span></M>
    <M><h2>Continual learning is the future of coding agents</h2></M>
    <M><p className="lead" style={{ marginBottom: 28, maxWidth: '62ch' }}>Agents must improve over time without catastrophic forgetting. That happens through three layers running as one loop.</p></M>
    <M><Cycle /></M>
    <M><p style={{ marginTop: 28 }} className="muted">Real examples: Anthropic Dreaming, Hermes skill extraction, modular memory systems. <b style={{ color: 'var(--ink)' }}>Governed memory is the foundation for safe continual learning.</b></p></M>
  </Slide>
)

const ActionSlide = () => (
  <Slide>
    <M><span className="kicker">Do this</span></M>
    <M><h2>What you can start this week</h2></M>
    <motion.div className="grid cols-2" variants={stagger} style={{ marginTop: 6 }}>
      <M>
        <div className="card">
          <Tag icon={IconBolt}>This week</Tag>
          <ul className="act-list">
            <li>Audit your agent's memory: files, logs, rules.</li>
            <li>Tag lifecycle: Active or Deprecated.</li>
            <li>Split stable memory from session noise.</li>
            <li>Try one harness: Hermes or OpenClaw.</li>
            <li>Script one context bundle.</li>
          </ul>
        </div>
      </M>
      <M>
        <div className="card" style={{ borderColor: 'var(--accent)' }}>
          <Tag icon={IconGraph}>Then</Tag>
          <ul className="act-list">
            <li>Sketch a lightweight memory pipeline.</li>
            <li>Write 10 "what should I know before changing X?" queries, and evaluate retrieval.</li>
            <li>Treat Skills as first-class artifacts.</li>
          </ul>
        </div>
      </M>
    </motion.div>
    <M><p style={{ marginTop: 18 }} className="accent"><b>You do not need the perfect tool. Start your memory discipline today.</b></p></M>
  </Slide>
)

const TakeawaySlide = () => (
  <Slide>
    <M><span className="kicker">The key takeaway</span></M>
    <M><h2>There is no perfect off the shelf solution</h2></M>
    <M><p className="lead" style={{ marginBottom: 22, maxWidth: '62ch' }}>Memory is contextual by definition, and nobody knows your context better than you. Your codebase and team practices are unique.</p></M>
    <motion.div className="grid cols-3" variants={stagger}>
      <M><div className="card persona"><div className="who"><span className="who-ic"><IconSparkle size={18} /></span>Solo</div><p>Lightweight, local, episodic memory may be all you need.</p></div></M>
      <M><div className="card persona"><div className="who"><span className="who-ic"><IconBrain size={18} /></span>Team</div><p>Shared semantic memory. Decisions and conventions everyone trusts.</p></div></M>
      <M><div className="card persona"><div className="who"><span className="who-ic"><IconShield size={18} /></span>Enterprise</div><p>Governance, lifecycle, access control, and audit are non negotiable.</p></div></M>
    </motion.div>
    <M>
      <p className="big-quote" style={{ marginTop: 26, maxWidth: '30ch' }}>
        A bigger context window helps an agent <span className="muted">read more</span>. A better memory layer helps it <span className="accent">remember what matters</span>.
      </p>
    </M>
  </Slide>
)

const ThanksSlide = () => (
  <Slide>
    <div style={{ textAlign: 'center', width: '100%' }}>
      <M><h1>Build your own<br />memory layer.</h1></M>
      <M><p className="lead" style={{ margin: '20px auto 0', textAlign: 'center', maxWidth: '52ch' }}>The future belongs to agents with optimized skills, smart harnesses, and governed memory for continual learning.</p></M>
      <M>
        <div className="social-row">
          <a className="link-pill" href="https://github.com/SuperagenticAI/specmem" target="_blank" rel="noreferrer"><IconGithub size={18} /> SpecMem</a>
          <a className="link-pill" href="https://github.com/SuperagenticAI/specmem-demo" target="_blank" rel="noreferrer"><IconGithub size={18} /> SpecMem demo</a>
          <a className="link-pill" href="https://www.linkedin.com/in/shashikantjagtap/" target="_blank" rel="noreferrer"><IconLinkedin size={18} /> in/shashikantjagtap</a>
          <a className="link-pill" href="https://x.com/Shashikant86" target="_blank" rel="noreferrer"><IconX size={16} /> @Shashikant86</a>
        </div>
      </M>
      <M><p className="muted" style={{ marginTop: 32, textAlign: 'center' }}>Shashi Jagtap · Superagentic AI · Thank you. Questions?</p></M>
    </div>
  </Slide>
)

/* ============================ DECK ============================ */

const slides = [
  // 1. Title
  TitleSlide,
  // ACT 1 — the general problem (the past)
  ProblemIntroSlide, ProblemSlide, CodingMemorySlide,
  // ACT 2 — then it happened to me
  MyProblemSlide,
  // ACT 3 — how to think about it: approach + framework
  PromiseSlide, EvolutionSlide, MapSlide, TaxonomySlide, PipelineSlide, GovernSlide, ScorecardSlide,
  // Where it is going
  HarnessSlide, ContinualLearningSlide,
  // ACT 4 — what I did (the solution, saved for the end)
  SpecMemSlide, DemoScanSlide, DemoQuerySlide, BeforeAfterSlide,
  // Act + close
  ActionSlide, TakeawaySlide, ThanksSlide,
]

export default function App() {
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)

  const go = useCallback((n) => {
    setI((cur) => {
      const next = Math.max(0, Math.min(slides.length - 1, n))
      setDir(next >= cur ? 1 : -1)
      return next
    })
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (['ArrowRight', ' ', 'PageDown'].includes(e.key)) { e.preventDefault(); go(i + 1) }
      else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(i - 1) }
      else if (e.key === 'Home') go(0)
      else if (e.key === 'End') go(slides.length - 1)
      else if (e.key.toLowerCase() === 'f') {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.()
        else document.exitFullscreen?.()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [i, go])

  const Current = slides[i]
  const pct = ((i + 1) / slides.length) * 100

  const variants = {
    enter: (d) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (d) => ({ opacity: 0, x: d > 0 ? -60 : 60 }),
  }

  return (
    <div className="deck">
      <div className="ambient" aria-hidden="true">
        <motion.span className="blob b1" animate={{ x: [0, 30, 0], y: [0, -24, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.span className="blob b2" animate={{ x: [0, -26, 0], y: [0, 20, 0] }} transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.span className="blob b3" animate={{ x: [0, 18, 0], y: [0, 26, 0] }} transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }} />
      </div>
      <div className="progress" style={{ width: `${pct}%` }} />
      <div className="stage">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={i}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'absolute', inset: 0 }}
          >
            <Current active={true} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="footer">
        <div className="brand" />
        <div className="counter">{String(i + 1).padStart(2, '0')} / {slides.length}</div>
      </div>

      <div className="nav">
        <button onClick={() => go(i - 1)} aria-label="Previous">‹</button>
        <button onClick={() => go(i + 1)} aria-label="Next">›</button>
      </div>

      {i === 0 && (
        <div className="hint">
          <kbd>→</kbd> next · <kbd>←</kbd> back · <kbd>F</kbd> fullscreen
        </div>
      )}
    </div>
  )
}
