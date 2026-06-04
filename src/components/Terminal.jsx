import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

/* syntax-highlight a (possibly half-typed) shell command into colored tokens */
function highlightCmd(text) {
  const parts = text.match(/(\s+|"[^"]*"?|\S+)/g) || []
  let seenProg = false
  let seenSub = false
  return parts.map((p, i) => {
    if (/^\s+$/.test(p)) return <span key={i}>{p}</span>
    let cls = 'tk-arg'
    if (p.startsWith('"')) cls = 'tk-str'
    else if (p.startsWith('-')) cls = 'tk-flag'
    else if (p === '.' || p.includes('/') || p.includes('.')) cls = 'tk-path'
    else if (!seenProg) { cls = 'tk-prog'; seenProg = true }
    else if (!seenSub) { cls = 'tk-sub'; seenSub = true }
    return <span key={i} className={cls}>{p}</span>
  })
}

/*
 * Animated terminal. Accepts either a single { command, output } pair or a
 * `steps` array of { cmd, out: [] }. It types each command character by
 * character, reveals its output lines with a stagger, then moves to the next
 * command. Re-runs whenever `active` flips to true so it replays on each visit.
 */
export default function Terminal({ active, steps, command, output, title = 'specmem' }) {
  const resolved = steps || [{ cmd: command, out: output || [] }]

  const [rendered, setRendered] = useState(() => resolved.map(() => ({ cmd: '', outShown: 0 })))
  const [activeIdx, setActiveIdx] = useState(-1)
  const [typing, setTyping] = useState(false)
  const [allDone, setAllDone] = useState(false)
  const timers = useRef([])

  useEffect(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setRendered(resolved.map(() => ({ cmd: '', outShown: 0 })))
    setActiveIdx(-1)
    setTyping(false)
    setAllDone(false)
    if (!active) return

    const state = resolved.map(() => ({ cmd: '', outShown: 0 }))
    let acc = 0
    const at = (delay, fn) => { acc += delay; timers.current.push(setTimeout(fn, acc)) }
    const push = () => setRendered(state.map((s) => ({ ...s })))

    resolved.forEach((step, si) => {
      at(si === 0 ? 450 : 440, () => { setActiveIdx(si); setTyping(true) })
      for (let c = 1; c <= step.cmd.length; c++) {
        at(26, () => { state[si].cmd = step.cmd.slice(0, c); push() })
      }
      at(170, () => setTyping(false))
      step.out.forEach((_, oi) => {
        at(oi === 0 ? 280 : 300, () => { state[si].outShown = oi + 1; push() })
      })
    })
    at(260, () => setAllDone(true))

    return () => timers.current.forEach(clearTimeout)
  }, [active]) // eslint-disable-line react-hooks/exhaustive-deps

  // keep the view pinned to the latest line as content streams in
  const bodyRef = useRef(null)
  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  })

  return (
    <div className="terminal">
      <div className="bar">
        <span className="dot r" />
        <span className="dot y" />
        <span className="dot g" />
        <span className="title">{title}</span>
      </div>
      <div className="body" ref={bodyRef}>
        {resolved.map((step, si) => {
          if (si > activeIdx) return null
          const r = rendered[si] || { cmd: '', outShown: 0 }
          return (
            <div key={si}>
              <div className="line" style={{ marginTop: si === 0 ? 0 : 14 }}>
                <span className="prompt">❯</span>
                <span className="cmd">
                  {highlightCmd(r.cmd)}
                  {si === activeIdx && typing && <span className="cursor" />}
                </span>
              </div>
              {step.out.slice(0, r.outShown).map((line, oi) => {
                const txt = typeof line === 'string' ? line : line.t
                const cls = typeof line === 'string' ? '' : (line.c || '')
                return (
                  <motion.div
                    key={oi}
                    className="line"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                    style={{ marginTop: oi === 0 ? 8 : 1 }}
                  >
                    <span className={`out ${cls}`}>{txt || ' '}</span>
                  </motion.div>
                )
              })}
            </div>
          )
        })}
        {allDone && (
          <div className="line" style={{ marginTop: 12 }}>
            <span className="prompt">❯</span>
            <span className="cursor" />
          </div>
        )}
      </div>
    </div>
  )
}
