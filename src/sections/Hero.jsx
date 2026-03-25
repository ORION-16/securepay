import { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { motion } from 'framer-motion'
import { FiVolume2, FiZap } from 'react-icons/fi'

/* ─── Particle field ─── */
function Particles() {
  const ref  = useRef()
  const N    = 170
  const pos  = useRef(new Float32Array(N * 3))
  const vel  = useRef([])
  const mouse= useRef({ x:-99, y:-99 })

  useEffect(() => {
    for (let i = 0; i < N; i++) {
      pos.current[i*3]   = (Math.random()-.5)*22
      pos.current[i*3+1] = (Math.random()-.5)*13
      pos.current[i*3+2] = (Math.random()-.5)*3
      vel.current.push({ x:(Math.random()-.5)*.005, y:(Math.random()-.5)*.005 })
    }
    const mv = e => { mouse.current.x=(e.clientX/window.innerWidth-.5)*22; mouse.current.y=-(e.clientY/window.innerHeight-.5)*13 }
    window.addEventListener('mousemove', mv)
    return () => window.removeEventListener('mousemove', mv)
  }, [])

  useFrame(() => {
    if (!ref.current) return
    const p = ref.current.geometry.attributes.position
    for (let i = 0; i < N; i++) {
      let x = p.getX(i), y = p.getY(i)
      x += vel.current[i].x; y += vel.current[i].y
      if (Math.abs(x) > 11) vel.current[i].x *= -1
      if (Math.abs(y) > 6.5) vel.current[i].y *= -1
      const dx = mouse.current.x - x, dy = mouse.current.y - y
      const d  = Math.sqrt(dx*dx + dy*dy)
      if (d < 3) { x -= dx*.02; y -= dy*.02 }
      p.setXY(i, x, y)
    }
    p.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={pos.current} count={N} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.055} color="#c4891f" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}

/* ─── 3D tilt card ─── */
const BADGES = ['UPI','CARDS','QR','POS','BBPS','WALLETS','NEFT','IMPS']
const BPOS = [
  {top:'6%',right:'2%'},{top:'20%',left:'-8%'},{top:'40%',right:'-6%'},
  {bottom:'32%',left:'-7%'},{bottom:'14%',right:'4%'},{top:'62%',left:'18%'},
  {top:'8%',left:'15%'},{bottom:'8%',left:'38%'},
]

function Card3D({ isTablet, isMobile, isSmallPhone, showToasts, badgeCount }) {
  const ref = useRef()
  const [tilt, setTilt] = useState({rx:4,ry:-8})

  const cardStyle = {
    ...C.card,
    width: isSmallPhone ? 264 : isMobile ? 300 : isTablet ? 332 : 370,
    height: isSmallPhone ? 166 : isMobile ? 188 : isTablet ? 206 : 225,
    padding: isSmallPhone ? '14px 14px' : isMobile ? '18px 18px' : isTablet ? '22px 22px' : '28px 30px',
  }

  const sceneStyle = {
    ...C.scene,
    height: isSmallPhone ? 360 : isMobile ? 420 : isTablet ? 490 : 540,
  }

  const numStyle = {
    ...C.num,
    fontSize: isMobile ? 14 : 17,
    letterSpacing: isMobile ? '2.4px' : '3.5px',
    marginBottom: isMobile ? 12 : 20,
  }

  return (
    <div style={sceneStyle}>
      {/* Ghost bg card */}
      <div style={{...cardStyle,...C.cardBg}}>
        <div style={C.chip}/>
        <div style={numStyle}>•••• •••• •••• 7741</div>
        <div style={C.footer}>
          <div><div style={C.lbl}>Merchant</div><div style={C.val}>SHARMA TRADERS</div></div>
        </div>
      </div>

      {/* Main interactive card */}
      <div
        ref={ref}
        style={{...cardStyle,...C.cardMain,transform:`translate(-50%,-50%) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(20px)`}}
        onMouseMove={e => {
          const r=ref.current.getBoundingClientRect()
          setTilt({rx:((e.clientY-r.top-r.height/2)/(r.height/2))*-16, ry:((e.clientX-r.left-r.width/2)/(r.width/2))*20})
        }}
        onMouseLeave={() => setTilt({rx:4,ry:-8})}
      >
        <div style={C.cardTop}>
          <div style={C.chip}/>
          <div style={C.upiTag}>UPI</div>
        </div>
        <div style={numStyle}>4721 •••• •••• 9834</div>
        <div style={C.footer}>
          <div><div style={C.lbl}>Card holder</div><div style={C.val}>ALEX MORGAN</div></div>
          <div><div style={C.lbl}>Valid thru</div><div style={C.val}>12/28</div></div>
          <div style={C.rings}><div style={C.r1}/><div style={C.r2}/></div>
        </div>
      </div>

      {/* Payment method badges */}
      {BADGES.slice(0, badgeCount).map((b,i) => (
        <motion.div
          key={b}
          style={{...C.badge, ...BPOS[i]}}
          initial={{opacity:0,scale:.7}}
          animate={{opacity:1,scale:1}}
          transition={{delay:.5+i*.07,duration:.4,ease:[.23,1,.32,1]}}
        >{b}</motion.div>
      ))}

      {/* Live toasts */}
      {showToasts && <motion.div style={C.toast1} initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} transition={{delay:.9}}>
        <div style={{...C.tIcon,background:'rgba(0,240,204,.12)'}}><FiZap aria-hidden="true" style={{width:16,height:16}}/></div>
        <div><div style={C.tTitle}>Payment confirmed</div><div style={C.tSub}>₹4,200 · UPI · 0.4s</div></div>
      </motion.div>}

      {showToasts && <motion.div style={C.toast2} initial={{opacity:0,x:-40}} animate={{opacity:1,x:0}} transition={{delay:1.1}}>
        <div style={{...C.tIcon,background:'rgba(196,137,31,.12)'}}><FiVolume2 aria-hidden="true" style={{width:16,height:16}}/></div>
        <div><div style={C.tTitle}>Soundbox active</div><div style={C.tSub}>Audio confirmation on</div></div>
      </motion.div>}
    </div>
  )
}

const fu = (d=0) => ({
  initial:{opacity:0,y:26},
  animate:{opacity:1,y:0},
  transition:{duration:.7,delay:d,ease:[.23,1,.32,1]},
})

export default function Hero() {
  const [vw, setVw] = useState(1280)

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth)
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const isTablet = vw <= 1100
  const isMobile = vw <= 768
  const isSmallPhone = vw <= 420
  const showToasts = vw > 900
  const badgeCount = isSmallPhone ? 2 : isMobile ? 4 : 8

  const wrapStyle = {
    ...H.wrap,
    minHeight: isMobile ? 'auto' : '100vh',
    padding: isMobile ? '98px 0 48px' : isTablet ? '110px 0 62px' : H.wrap.padding,
  }

  const innerStyle = {
    ...H.inner,
    gridTemplateColumns: isTablet ? '1fr' : '1fr 1fr',
    gap: isTablet ? 36 : H.inner.gap,
  }

  const descStyle = {
    ...H.desc,
    maxWidth: isTablet ? '100%' : H.desc.maxWidth,
    marginBottom: isMobile ? 28 : H.desc.marginBottom,
    fontSize: isMobile ? 15 : H.desc.fontSize,
  }

  const statRowStyle = {
    ...H.statRow,
    gap: isMobile ? 18 : H.statRow.gap,
    flexWrap: 'wrap',
  }

  const titleStyle = {
    ...H.title,
    fontSize: isSmallPhone ? 'clamp(34px, 10vw, 44px)' : H.title.fontSize,
    letterSpacing: isSmallPhone ? '-1.6px' : H.title.letterSpacing,
  }

  const actionsStyle = {
    ...H.actions,
    gap: isSmallPhone ? 10 : H.actions.gap,
  }

  const btnGStyle = {
    ...H.btnG,
    width: isSmallPhone ? '100%' : 'auto',
    justifyContent: 'center',
    padding: isSmallPhone ? '12px 16px' : H.btnG.padding,
    fontSize: isSmallPhone ? 14 : H.btnG.fontSize,
  }

  const btnOStyle = {
    ...H.btnO,
    width: isSmallPhone ? '100%' : 'auto',
    justifyContent: 'center',
    padding: isSmallPhone ? '12px 16px' : H.btnO.padding,
    fontSize: isSmallPhone ? 14 : H.btnO.fontSize,
  }

  return (
    <section style={wrapStyle} id="home">
      <div style={H.canvas}>
        <Canvas camera={{position:[0,0,8],fov:60}}><Particles/></Canvas>
      </div>
      <div style={H.gridBg}/>

      <div className="si" style={innerStyle}>
        {/* LEFT */}
        <div>
          <motion.div style={H.pill} {...fu(0)}>
            <span style={H.dot}/>
            2,500+ merchants live across India
          </motion.div>

          <motion.h1 style={titleStyle} {...fu(.08)}>
            Payments Solution<br/>
            <span className="grad">For Everyone</span>
          </motion.h1>

          <motion.p style={descStyle} {...fu(.15)}>
            From seamless payment experiences and smart transaction routing to managing multiple banks,
            QR codes, Soundbox UPI, Cards and end-to-end payment infrastructure — SecurePay powers
            everything that helps you scale faster, safer, and smarter.
          </motion.p>

          <motion.div style={actionsStyle} {...fu(.22)}>
            <a href="#contact" style={btnGStyle}>Get started with SecurePay</a>
            <a href="#products" style={btnOStyle}>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2"/><path d="M6.5 5.5L10.5 8L6.5 10.5V5.5Z" fill="currentColor"/></svg>
              Explore products
            </a>
          </motion.div>

          <motion.div style={statRowStyle} {...fu(.30)}>
            {[{n:'2,500+',l:'Active merchants'},{n:'₹1,200 Cr+',l:'Transactions processed'},{n:'4.7 ★',l:'App rating'}].map(s=>(
              <div key={s.l}>
                <div style={{...H.statN,color:'var(--gold2)'}}>{s.n}</div>
                <div style={H.statL}>{s.l}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT */}
        <motion.div initial={{opacity:0,x:44}} animate={{opacity:1,x:0}} transition={{duration:.9,delay:.15,ease:[.23,1,.32,1]}}>
          <Card3D isTablet={isTablet} isMobile={isMobile} isSmallPhone={isSmallPhone} showToasts={showToasts} badgeCount={badgeCount}/>
        </motion.div>
      </div>
    </section>
  )
}

/* ── Styles ── */
const H = {
  wrap:{minHeight:'100vh',display:'flex',alignItems:'center',position:'relative',overflow:'hidden',padding:'120px 0 80px'},
  canvas:{position:'absolute',inset:0,zIndex:0},
  gridBg:{position:'absolute',inset:0,zIndex:1,backgroundImage:'linear-gradient(rgba(255,255,255,.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.02) 1px,transparent 1px)',backgroundSize:'80px 80px',maskImage:'radial-gradient(ellipse 80% 80% at 50% 50%,black,transparent)'},
  inner:{position:'relative',zIndex:2,display:'grid',gridTemplateColumns:'1fr 1fr',gap:64,alignItems:'center',width:'100%'},
  pill:{display:'inline-flex',alignItems:'center',gap:9,background:'rgba(196,137,31,.1)',border:'1px solid rgba(196,137,31,.28)',color:'var(--gold2)',fontSize:11,fontWeight:500,letterSpacing:'.09em',textTransform:'uppercase',padding:'7px 16px',borderRadius:100,marginBottom:28},
  dot:{width:7,height:7,background:'var(--cyan)',borderRadius:'50%',animation:'pulse 2s ease infinite'},
  title:{fontFamily:'Syne,sans-serif',fontSize:'clamp(46px,5.2vw,76px)',fontWeight:800,lineHeight:1.02,letterSpacing:'-2.5px',marginBottom:24},
  desc:{fontSize:17,color:'var(--muted)',lineHeight:1.72,maxWidth:510,marginBottom:36,fontWeight:300},
  actions:{display:'flex',gap:14,alignItems:'center',flexWrap:'wrap',marginBottom:44},
  btnG:{display:'inline-flex',alignItems:'center',background:'linear-gradient(135deg,var(--gold),var(--gold2))',color:'#1a0a00',fontWeight:700,fontSize:15,padding:'14px 30px',borderRadius:100,boxShadow:'0 0 40px var(--glow)',transition:'box-shadow .25s'},
  btnO:{display:'inline-flex',alignItems:'center',gap:9,color:'var(--muted)',border:'1px solid var(--bord2)',fontSize:15,padding:'14px 28px',borderRadius:100,transition:'all .2s'},
  statRow:{display:'flex',gap:32},
  statN:{fontFamily:'Syne,sans-serif',fontSize:26,fontWeight:800,letterSpacing:'-1px'},
  statL:{fontSize:12,color:'var(--muted)',marginTop:3},
}
const C = {
  scene:{position:'relative',height:540,perspective:1100},
  card:{width:370,height:225,borderRadius:22,padding:'28px 30px',position:'absolute',top:'50%',left:'50%',transformStyle:'preserve-3d',willChange:'transform'},
  cardMain:{background:'linear-gradient(135deg,#1c2e4a,#0d1d33 55%,#071220)',border:'1px solid rgba(255,255,255,.12)',boxShadow:'0 48px 100px rgba(0,0,0,.65),inset 0 1px 0 rgba(255,255,255,.08)',zIndex:3,cursor:'default',transition:'transform .25s cubic-bezier(.23,1,.32,1)'},
  cardBg:{background:'linear-gradient(135deg,#0f1d30,#081526)',border:'1px solid rgba(255,255,255,.05)',transform:'translate(-52%,-48%) rotateX(2deg) rotateY(-4deg) translateZ(-28px)',opacity:.5,zIndex:2,pointerEvents:'none'},
  cardTop:{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20},
  chip:{width:44,height:34,background:'linear-gradient(135deg,#c4891f,#e5a83a)',borderRadius:7},
  upiTag:{fontFamily:'Syne,sans-serif',fontSize:12,fontWeight:800,letterSpacing:2,color:'var(--gold2)',background:'rgba(196,137,31,.12)',padding:'4px 10px',borderRadius:6,border:'1px solid rgba(196,137,31,.25)'},
  num:{fontFamily:'Syne,sans-serif',fontSize:17,letterSpacing:'3.5px',color:'rgba(255,255,255,.82)',marginBottom:20,fontWeight:600},
  footer:{display:'flex',justifyContent:'space-between',alignItems:'flex-end'},
  lbl:{fontSize:9,color:'rgba(255,255,255,.32)',textTransform:'uppercase',letterSpacing:'.12em',marginBottom:3},
  val:{fontFamily:'Syne,sans-serif',fontSize:12,fontWeight:600,letterSpacing:'.04em',color:'rgba(255,255,255,.86)'},
  rings:{display:'flex',alignItems:'center'},
  r1:{width:26,height:26,borderRadius:'50%',background:'var(--gold)',marginRight:-9},
  r2:{width:26,height:26,borderRadius:'50%',background:'var(--gold3)',opacity:.6},
  badge:{position:'absolute',background:'rgba(6,15,28,.9)',backdropFilter:'blur(14px)',border:'1px solid rgba(196,137,31,.22)',borderRadius:10,padding:'6px 13px',fontFamily:'Syne,sans-serif',fontSize:11,fontWeight:700,color:'var(--gold2)',letterSpacing:'.08em',zIndex:5,boxShadow:'0 8px 24px rgba(0,0,0,.35)'},
  toast1:{position:'absolute',top:'8%',right:'-2%',background:'rgba(6,15,28,.92)',backdropFilter:'blur(18px)',border:'1px solid rgba(255,255,255,.09)',borderRadius:14,padding:'12px 16px',display:'flex',alignItems:'center',gap:12,zIndex:6,boxShadow:'0 16px 40px rgba(0,0,0,.4)',whiteSpace:'nowrap'},
  toast2:{position:'absolute',bottom:'16%',left:'-6%',background:'rgba(6,15,28,.92)',backdropFilter:'blur(18px)',border:'1px solid rgba(255,255,255,.09)',borderRadius:14,padding:'12px 16px',display:'flex',alignItems:'center',gap:12,zIndex:6,boxShadow:'0 16px 40px rgba(0,0,0,.4)',whiteSpace:'nowrap'},
  tIcon:{width:36,height:36,borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',fontSize:16,flexShrink:0},
  tTitle:{fontSize:12,fontWeight:600,color:'#fff',marginBottom:2},
  tSub:{fontSize:10,color:'var(--muted)'},
}
