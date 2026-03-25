import { useCallback, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { FiAlertTriangle } from 'react-icons/fi'
import { useInView } from '../hooks/useInView'
import styles from './TransactionFlow.module.css'

const NODES = [
  { label: 'Customer',  color: '#3b82f6', x: -4.0 },
  { label: 'Auth',      color: '#d4a843', x: -2.4 },
  { label: 'Fraud AI',  color: '#00f5d4', x: -0.8 },
  { label: 'Router',    color: '#6366f1', x:  0.8 },
  { label: 'Bank',      color: '#f43f5e', x:  2.4 },
  { label: 'Merchant',  color: '#22c55e', x:  4.0 },
]

const MODES = {
  normal:        { label: 'Normal Payment',       speed: 0.0035, orbColor: '#fde68a', endNode: 5, blockedAt: null },
  fraud:         { label: 'Fraud Attempt',         speed: 0.0045, orbColor: '#ef4444', endNode: 2, blockedAt: 2   },
  international: { label: 'International',         speed: 0.0025, orbColor: '#00f5d4', endNode: 5, blockedAt: null },
  bulk:          { label: 'Bulk Payout',           speed: 0.0055, orbColor: '#a855f7', endNode: 5, blockedAt: null },
}

const MODE_EXPLAIN = {
  normal: 'Standard checkout route: auth, risk scoring, smart rail selection, issuer confirmation, and merchant acknowledgement.',
  fraud: 'Suspicious signatures are detected in-flight and blocked at the Fraud AI checkpoint before touching downstream banking rails.',
  international: 'Cross-border route optimizes currency conversion and corridor latency while preserving local compliance controls.',
  bulk: 'Parallelized payout mode prioritizes throughput by batching routing decisions while preserving per-beneficiary risk checks.',
}

const FLOW_STEPS = [
  { title: 'Customer initiated', desc: 'Tokenized payment request is created in checkout.' },
  { title: 'Authentication', desc: 'Identity and device checks validate the sender.' },
  { title: 'Fraud scoring', desc: 'ML risk engine scores and gates suspicious traffic.' },
  { title: 'Smart routing', desc: 'Engine picks the fastest and most reliable rail.' },
  { title: 'Bank confirmation', desc: 'Issuer and acquiring partners confirm ledger state.' },
  { title: 'Merchant settled', desc: 'Receipt posted and funds marked available.' },
]

function Pipeline({ mode, onProgress, paused }) {
  const orbRef   = useRef()
  const trailRef = useRef()
  const nodeRefs = useRef([])
  const t        = useRef(0)
  const frame    = useRef(0)
  const trailPts = useRef(Array(28).fill(0).map(() => new THREE.Vector3(-5, 0, 0)))

  const cfg = MODES[mode]

  useFrame(() => {
    if (paused) return;
    frame.current++
    const endX   = NODES[cfg.endNode].x
    const startX = NODES[0].x
    t.current    = (t.current + cfg.speed) % 1.2

    const progress = Math.min(t.current, 1);
    const x = startX + (endX - startX) * progress
    const y = Math.sin(frame.current * 0.045) * 0.08

    if (orbRef.current) {
      orbRef.current.position.set(x, y, 0)

      // Pulse scale near blockedAt node
      if (cfg.blockedAt !== null) {
        const bx   = NODES[cfg.blockedAt].x
        const dist = Math.abs(x - bx)
        if (dist < 0.5) {
          const s = 1 + (1 - dist / 0.5) * 0.9
          orbRef.current.scale.setScalar(s)
          orbRef.current.material.color.set('#ef4444')
        } else {
          orbRef.current.scale.setScalar(1)
          orbRef.current.material.color.set(cfg.orbColor)
        }
      } else {
        orbRef.current.material.color.set(cfg.orbColor)
      }
    }

    // Trail
    trailPts.current.pop()
    trailPts.current.unshift(new THREE.Vector3(x, y, 0))
    if (trailRef.current) {
      trailRef.current.geometry.setFromPoints(trailPts.current)
    }

    // Node pulse when orb passes
    nodeRefs.current.forEach((n, i) => {
      if (!n) return
      const dist = Math.abs(x - NODES[i].x)
      const s    = dist < 0.5 ? 1 + (1 - dist / 0.5) * 0.4 : 1
      n.scale.setScalar(s)
    })

    if (onProgress && frame.current % 3 === 0) {
      let nodeIndex = 0
      for (let i = 0; i <= cfg.endNode; i++) {
        if (x >= NODES[i].x - 0.1) nodeIndex = i
      }
      nodeIndex = Math.min(nodeIndex, cfg.endNode)

      let status = 'running'
      if (cfg.blockedAt !== null && nodeIndex >= cfg.blockedAt) {
        status = 'blocked'
      } else if (t.current >= 1) {
        status = 'complete';
        nodeIndex = cfg.endNode;
      }

      onProgress({
        progress: progress,
        nodeIndex,
        status,
      })
    }
  })

  return (
    <group>
      {/* Ground grid lines */}
      {Array.from({ length: 11 }, (_, i) => {
        const z = -5 + i
        return (
          <line key={i}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                array={new Float32Array([-5, -0.6, z, 5, -0.6, z])}
                count={2} itemSize={3}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#0d2040" transparent opacity={0.5} />
          </line>
        )
      })}

      {/* Connector lines between nodes */}
      {NODES.slice(0, -1).map((n, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={new Float32Array([n.x + 0.22, 0, 0, NODES[i + 1].x - 0.22, 0, 0])}
              count={2} itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#1a3a5c" transparent opacity={0.7} />
        </line>
      ))}

      {/* Node cylinders */}
      {NODES.map((n, i) => (
        <group key={i} position={[n.x, 0, 0]}>
          <mesh ref={el => (nodeRefs.current[i] = el)}>
            <cylinderGeometry args={[0.22, 0.22, 0.1, 36]} />
            <meshBasicMaterial color={n.color} transparent opacity={0.9} />
          </mesh>
          {/* Glow disc */}
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.06, 0]}>
            <circleGeometry args={[0.38, 36]} />
            <meshBasicMaterial color={n.color} transparent opacity={0.12} side={THREE.DoubleSide} />
          </mesh>
          {/* Vertical pillar */}
          <mesh position={[0, -0.35, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.5, 6]} />
            <meshBasicMaterial color={n.color} transparent opacity={0.2} />
          </mesh>
        </group>
      ))}

      {/* Orb trail */}
      <line ref={trailRef}>
        <bufferGeometry />
        <lineBasicMaterial color={cfg.orbColor} transparent opacity={0.55} />
      </line>

      {/* Transaction orb */}
      <mesh ref={orbRef} position={[-5, 0, 0]}>
        <sphereGeometry args={[0.13, 20, 20]} />
        <meshBasicMaterial color={cfg.orbColor} />
      </mesh>
    </group>
  )
}

export default function TransactionFlow() {
  const [mode, setMode] = useState('normal')
  const [flowState, setFlowState] = useState({ progress: 0, nodeIndex: 0, status: 'running' })
  const [ref, inView]   = useInView()
  const [paused, setPaused] = useState(false);
  const [focusedStepIndex, setFocusedStepIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768)
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    setFlowState({ progress: 0, nodeIndex: 0, status: 'running' })
  }, [mode])

  const onProgress = useCallback((next) => {
    setFlowState(prev => {
      const progressDelta = Math.abs(prev.progress - next.progress)
      if (progressDelta < 0.02 && prev.nodeIndex === next.nodeIndex && prev.status === next.status) {
        return prev
      }
      return next
    })
  }, [])

  const handleStepClick = (index) => {
    setFocusedStepIndex(index);
    setPaused(true);
    setTimeout(() => {
        setPaused(false);
        setFocusedStepIndex(null);
    }, 5000);
  };

  const blockedIndex = MODES[mode].blockedAt
  const activeStep = FLOW_STEPS[Math.min(flowState.nodeIndex, FLOW_STEPS.length - 1)]
  const focusedStep = focusedStepIndex !== null ? FLOW_STEPS[focusedStepIndex] : null;
  const displayStep = focusedStep || activeStep;
  const stateText =
    flowState.status === 'blocked'
      ? 'Blocked at Fraud AI'
      : flowState.status === 'complete'
        ? 'Delivered to Merchant'
        : 'In transit'

  return (
    <section className={styles.section} id="flow" style={{ padding: 'clamp(96px, 12vw, 130px) 0', background: 'var(--bg2)' }}>
      <div className="si">
        <div className={`${styles.header} ${inView ? styles.visible : ''}`} ref={ref}>
          <div className={styles.tag}>How it works</div>
          <h2 className={styles.title}>A payment in <span className="grad-gold">300 milliseconds</span></h2>
          <p className={styles.sub}>Watch money move through our infrastructure in real time. Switch modes to see how SecurePay handles every scenario.</p>
        </div>

        <div className={`${styles.canvasWrap} ${inView ? styles.visible : ''}`}>
          {/* Node labels row */}
          <div className={styles.nodeLabels}>
            {NODES.map(n => (
              <div key={n.label} className={styles.nodeLabel} style={{ color: n.color }}>
                {n.label}
              </div>
            ))}
          </div>

          <Canvas
            camera={{ position: [0, 2.0, 7], fov: 52 }}
            style={{ height: isMobile ? '260px' : '320px' }}
          >
            <Pipeline mode={mode} key={mode} onProgress={onProgress} paused={paused} />
          </Canvas>

          {/* Mode status bar */}
          <div className={styles.statusBar}>
            <div className={styles.statusDot} style={{ background: MODES[mode].orbColor }} />
            <span className={styles.statusText}>{MODES[mode].label}</span>
            <span className={styles.statusState}>{stateText}</span>
            {mode === 'fraud' && (
              <span className={styles.statusAlert}>
                <FiAlertTriangle aria-hidden="true" />
                Blocked at Fraud AI
              </span>
            )}
          </div>

          <div className={styles.progressRail}>
            <span
              className={styles.progressFill}
              style={{
                width: `${Math.max(8, flowState.progress * 100)}%`,
                background: MODES[mode].orbColor,
              }}
            />
          </div>
        </div>

        <div className={`${styles.explain} ${inView ? styles.visible : ''}`}>
          <p className={styles.explainMode}>{MODE_EXPLAIN[mode]}</p>

          <div className={styles.stepFocus}>
            <div className={styles.stepFocusLabel}>{focusedStep ? 'Viewing checkpoint' : 'Current checkpoint'}</div>
            <div className={styles.stepFocusTitle}>{displayStep.title}</div>
            <div className={styles.stepFocusDesc}>{displayStep.desc}</div>
          </div>

          <div className={styles.timeline}>
            {FLOW_STEPS.map((step, i) => {
              const done = i < flowState.nodeIndex || (flowState.status === 'complete' && i <= flowState.nodeIndex)
              const active = i === flowState.nodeIndex
              const blocked = blockedIndex !== null && i === blockedIndex && flowState.status === 'blocked'

              return (
                <div
                  key={step.title}
                  className={`${styles.step} ${done ? styles.stepDone : ''} ${active ? styles.stepActive : ''} ${blocked ? styles.stepBlocked : ''}`}
                  onClick={() => handleStepClick(i)}
                >
                  <span className={styles.stepDot} style={{ '--step-color': NODES[i].color }} />
                  <div>
                    <div className={styles.stepTitle}>{step.title}</div>
                    <div className={styles.stepDesc}>{step.desc}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className={`${styles.controls} ${inView ? styles.visible : ''}`}>
          {Object.entries(MODES).map(([key, cfg]) => (
            <button
              key={key}
              className={`${styles.modeBtn} ${mode === key ? styles.modeBtnActive : ''}`}
              onClick={() => setMode(key)}
              style={mode === key ? { '--c': cfg.orbColor } : {}}
            >
              {cfg.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
