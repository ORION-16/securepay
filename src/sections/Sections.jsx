/* =====================================================
   All remaining sections — bundled for clarity
   Each exported as named export and re-exported below
===================================================== */

import { useState, useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiAlertTriangle,
  FiBarChart2,
  FiBookOpen,
  FiCheckCircle,
  FiClock,
  FiCode,
  FiCreditCard,
  FiDollarSign,
  FiFileText,
  FiGlobe,
  FiGrid,
  FiLink,
  FiMonitor,
  FiRefreshCw,
  FiSend,
  FiShield,
  FiSmartphone,
  FiTool,
  FiTrendingUp,
  FiVolume2,
  FiZap,
} from 'react-icons/fi'

/* ════════════════════════════════════════
   TICKER
════════════════════════════════════════ */
const TICKS = ['PCI-DSS Compliant','RBI & NPCI Aligned','ISO 27001','SOC 2 Type II','256-bit AES Encryption','99.9% Uptime','Instant UPI / IMPS / NEFT','End-to-End Encrypted','Smart Routing','Zero Hidden Fees','24×7 Support','KYC in 24–48 hrs']

export function Ticker() {
  const all = [...TICKS,...TICKS]
  return (
    <div style={TK.wrap}>
      <div style={TK.track}>
        {all.map((t,i) => <span key={i} style={TK.item}><span style={{fontSize:7,color:'var(--gold)'}}>◈</span>{t}</span>)}
      </div>
    </div>
  )
}
const TK = {
  wrap:{overflow:'hidden',padding:'18px 0',background:'rgba(196,137,31,.04)',borderTop:'1px solid rgba(196,137,31,.12)',borderBottom:'1px solid rgba(196,137,31,.12)',position:'relative',zIndex:2},
  track:{display:'flex',gap:56,animation:'tickScroll 32s linear infinite',width:'max-content'},
  item:{display:'inline-flex',alignItems:'center',gap:8,fontSize:11,color:'rgba(196,137,31,.52)',letterSpacing:'.1em',textTransform:'uppercase',whiteSpace:'nowrap'},
}

/* ════════════════════════════════════════
   PARTNERS — "Powered by Giants"
════════════════════════════════════════ */
const PARTNERS = ['NPCI','RBI','VISA','Mastercard','RuPay','HDFC Bank','SBI','ICICI','Axis Bank','PhonePe','GPay','Paytm']

export function Partners() {
  return (
    <section className="sp-partners" style={{padding:'72px 0',background:'var(--bg2)',borderBottom:'1px solid var(--border)'}}>
      <div className="si">
        <p style={{textAlign:'center',fontSize:12,color:'var(--muted2)',letterSpacing:'.1em',textTransform:'uppercase',marginBottom:32}}>Powered by reliable fintech infrastructure</p>
        <div style={{display:'flex',justifyContent:'center',alignItems:'center',gap:10,flexWrap:'wrap',marginBottom:24}} className="reveal">
          {PARTNERS.map(p => (
            <div key={p} style={{background:'var(--bg3)',border:'1px solid var(--border)',borderRadius:12,padding:'12px 22px',fontFamily:'Syne,sans-serif',fontSize:13,fontWeight:700,color:'var(--muted)',letterSpacing:'.03em',transition:'all .25s',cursor:'default'}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(196,137,31,.35)';e.currentTarget.style.color='var(--gold2)'}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--border)';e.currentTarget.style.color='var(--muted)'}}
            >{p}</div>
          ))}
        </div>
        <p style={{textAlign:'center',fontSize:14,color:'var(--muted)',fontWeight:300}}>Trusted by thousands of merchants across India</p>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════
   STATS — "Numbers Tell Our Story" (REAL data)
════════════════════════════════════════ */
function CountUp({ target, suffix, prefix='', decimal=false, active }) {
  const el = useRef()
  useEffect(() => {
    if (!active||!el.current) return
    let start=null, raf
    const step = ts => {
      if (!start) start=ts
      const prog = Math.min((ts-start)/1600,1)
      const ease = 1-Math.pow(1-prog,3)
      el.current.textContent = decimal ? (ease*target).toFixed(1) : Math.floor(ease*target).toLocaleString('en-IN')
      if (prog<1) raf=requestAnimationFrame(step)
      else el.current.textContent = decimal ? target.toFixed(1) : target.toLocaleString('en-IN')
    }
    raf=requestAnimationFrame(step)
    return ()=>cancelAnimationFrame(raf)
  },[active,target,decimal])
  return <>{prefix}<span ref={el}>0</span>{suffix}</>
}

export function Stats() {
  const ref=useRef(); const [on,setOn]=useState(false)
  useEffect(()=>{
    const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){setOn(true);io.disconnect()}},{threshold:.35})
    if(ref.current) io.observe(ref.current)
    return ()=>io.disconnect()
  },[])
  const data=[
    {v:2500,s:'+',l:'Active Merchants',c:'var(--gold2)'},
    {v:1200,s:' Cr+',p:'₹',l:'Transactions Processed',c:'var(--cyan)'},
    {v:4.7,s:'★',l:'App Store Rating',c:'var(--gold2)',dec:true},
    {v:99.9,s:'%',l:'Platform Uptime',c:'#fff',dec:true},
  ]
  return (
    <section className="sp-stats" style={{background:'var(--bg)'}}>
      <div className="sp-stats-grid" ref={ref} style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:1,background:'var(--border)',border:'1px solid var(--border)',borderTop:'none'}}>
        {data.map((d,i)=>(
          <div key={i} style={{background:'var(--bg2)',padding:'52px 36px',textAlign:'center',transition:'background .3s'}}
            onMouseEnter={e=>e.currentTarget.style.background='var(--bg3)'}
            onMouseLeave={e=>e.currentTarget.style.background='var(--bg2)'}
          >
            <div style={{fontFamily:'Syne,sans-serif',fontSize:50,fontWeight:800,letterSpacing:'-2px',lineHeight:1,color:d.c,display:'flex',alignItems:'baseline',justifyContent:'center',marginBottom:12}}>
              <CountUp target={d.v} suffix={d.s} prefix={d.p||''} decimal={d.dec} active={on}/>
            </div>
            <div style={{fontSize:14,color:'var(--muted)'}}>{d.l}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ════════════════════════════════════════
   PRODUCTS — "One platform. Every payment solution."
════════════════════════════════════════ */
const CATS = [
  { id:'pay', label:'Payments & Collections', icon:FiCreditCard, color:'var(--gold2)',
    items:[
      {icon:FiGlobe,name:'Payment Gateway',desc:'Accept payments online. Fast. Secure. Reliable. Cards, UPI, net banking and wallets.'},
      {icon:FiGrid,name:'QR Code Payments',desc:'Simple scans. Instant payments. Static & dynamic QR across all UPI apps.'},
      {icon:FiMonitor,name:'POS Solutions',desc:'In-store payments simplified. Card, UPI, wallet and contactless at physical locations.'},
      {icon:FiRefreshCw,name:'Auto Collect',desc:'Automate collections using virtual accounts and smart payment identifiers.'},
      {icon:FiSend,name:'Payout System',desc:'Send money instantly at scale — to vendors, partners, or customers in real time.'},
      {icon:FiFileText,name:'BBPS Platform',desc:'One platform for all bill payments — utility, telecom and more, anytime anywhere.'},
    ]},
  { id:'bank', label:'Banking & Core Infrastructure', icon:FiShield, color:'var(--cyan)',
    items:[
      {icon:FiZap,name:'UPI Switch',desc:'Process UPI transactions with speed, reliability, and intelligent routing at high volumes.'},
      {icon:FiBarChart2,name:'Merchant Management',desc:'One dashboard. Complete control over merchants, transactions, settlements, and reports.'},
      {icon:FiSmartphone,name:'Mobile Applications',desc:'Real-time transaction data, settlements, and account insights — designed for merchants.'},
    ]},
  { id:'dev', label:'Devices & On-Ground', icon:FiSmartphone, color:'var(--purple)',
    items:[
      {icon:FiVolume2,name:'Soundbox',desc:'Hear every successful payment. Real-time audio confirmations for UPI payments.'},
      {icon:FiGrid,name:'QR Codes',desc:'Secure, easy-to-deploy QR codes working across all major UPI apps.'},
      {icon:FiSmartphone,name:'Payment App',desc:'Turn your smartphone into a payment acceptance tool. Collect, track, manage digitally.'},
    ]},
]

export function Products() {
  const [active,setActive] = useState('pay')
  const cat = CATS.find(c=>c.id===active)

  return (
    <section id="products" className="sp-products" style={{padding:'120px 0',background:'var(--bg2)'}}>
      <div className="si">
        <div style={{textAlign:'center',marginBottom:56}} className="reveal">
          <div className="sec-tag center" style={{justifyContent:'center',display:'inline-flex'}}>One platform. Every payment solution.</div>
          <h2 className="sec-title" style={{textAlign:'center'}}>A powerful, modular<br/>payment ecosystem</h2>
          <p className="sec-sub" style={{margin:'0 auto',textAlign:'center'}}>Built to simplify collections, strengthen security, and help businesses scale effortlessly — online and offline.</p>
        </div>

        {/* Tabs */}
        <div style={{display:'flex',gap:10,marginBottom:40,flexWrap:'wrap',justifyContent:'center'}} className="reveal sp-products-tabs">
          {CATS.map(c=>{
            const Icon = c.icon
            return (
              <button key={c.id} onClick={()=>setActive(c.id)}
                style={{display:'flex',alignItems:'center',gap:9,padding:'12px 22px',borderRadius:100,border:`1px solid ${active===c.id?c.color:'var(--bord2)'}`,background:active===c.id?'transparent':'var(--bg3)',color:active===c.id?c.color:'var(--muted)',fontSize:13,fontWeight:500,cursor:'pointer',transition:'all .22s',boxShadow:active===c.id?`0 0 20px rgba(196,137,31,.15)`:''}}
              ><Icon aria-hidden="true" style={{width:15,height:15}}/> {c.label}</button>
            )
          })}
        </div>

        {/* Grid */}
        <div className="sp-products-grid" key={active} style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:20}}>
          {cat.items.map((p,i)=>{
            const Icon = p.icon
            return (
            <motion.div key={p.name}
              initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*.07,duration:.45,ease:[.23,1,.32,1]}}
              style={{background:'var(--bg3)',border:'1px solid var(--border)',borderRadius:18,padding:32,position:'relative',overflow:'hidden',cursor:'default',transition:'all .3s'}}
              onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-6px)';e.currentTarget.style.borderColor='rgba(196,137,31,.22)'}}
              onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.borderColor='var(--border)'}}
            >
              <div style={{width:52,height:52,borderRadius:14,background:'rgba(196,137,31,.1)',border:'1px solid rgba(196,137,31,.15)',display:'flex',alignItems:'center',justifyContent:'center',marginBottom:18}}><Icon aria-hidden="true" style={{width:22,height:22}}/></div>
              <h3 style={{fontFamily:'Syne,sans-serif',fontSize:17,fontWeight:700,marginBottom:10,letterSpacing:'-.3px'}}>{p.name}</h3>
              <p style={{fontSize:13,color:'var(--muted)',lineHeight:1.6,fontWeight:300,marginBottom:18}}>{p.desc}</p>
              <a href="#contact" style={{fontSize:13,fontWeight:600,color:'var(--gold2)',display:'inline-flex',alignItems:'center',gap:6}}>Explore now →</a>
            </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════
   PAYMENT FLOW — 3D pipeline (Indian nodes)
════════════════════════════════════════ */
const NODES = [
  {label:'Customer', color:'#3b82f6', x:-4},
  {label:'SecurePay',color:'#c4891f', x:-2.4},
  {label:'Fraud AI', color:'#00f0cc', x:-.8},
  {label:'UPI Switch',color:'#8b5cf6', x:.8},
  {label:'Bank',     color:'#f43f5e', x:2.4},
  {label:'Merchant', color:'#22c55e', x:4},
]

const MODES = {
  upi:   {label:'UPI Payment',     speed:.007,color:'#fde68a',end:5,block:null},
  fraud: {label:'Fraud Attempt',   speed:.009,color:'#ef4444',end:2,block:2},
  neft:  {label:'NEFT Transfer',   speed:.004,color:'#00f0cc',end:5,block:null},
  bulk:  {label:'Bulk Payout',     speed:.011,color:'#a855f7',end:5,block:null},
}

function Pipeline({mode}) {
  const orb=useRef(), trail=useRef(), nodeRefs=useRef([])
  const t=useRef(0), fr=useRef(0)
  const cfg=MODES[mode]
  const trailPts=useRef(Array(24).fill(0).map(()=>new THREE.Vector3(-5,0,0)))

  useFrame(()=>{
    fr.current++
    t.current=(t.current+cfg.speed)%1
    const x=NODES[0].x+(NODES[cfg.end].x-NODES[0].x)*t.current
    const y=Math.sin(fr.current*.05)*.07
    if(orb.current){
      orb.current.position.set(x,y,0)
      if(cfg.block!==null){
        const bd=Math.abs(x-NODES[cfg.block].x)
        orb.current.scale.setScalar(bd<.5?1+(1-bd/.5)*.8:1)
        orb.current.material.color.set(bd<.5?'#ef4444':cfg.color)
      } else {
        orb.current.material.color.set(cfg.color)
      }
    }
    trailPts.current.pop()
    trailPts.current.unshift(new THREE.Vector3(x,y,0))
    if(trail.current) trail.current.geometry.setFromPoints(trailPts.current)
    nodeRefs.current.forEach((n,i)=>{
      if(!n) return
      const d=Math.abs(x-NODES[i].x)
      n.scale.setScalar(d<.5?1+(1-d/.5)*.4:1)
    })
  })

  return (
    <group>
      {Array.from({length:11},(_,i)=>(
        <line key={i}>
          <bufferGeometry><bufferAttribute attach="attributes-position" array={new Float32Array([-5,-.55,-5+i,5,-.55,-5+i])} count={2} itemSize={3}/></bufferGeometry>
          <lineBasicMaterial color="#0b1d38" transparent opacity={.5}/>
        </line>
      ))}
      {NODES.slice(0,-1).map((n,i)=>(
        <line key={i}>
          <bufferGeometry><bufferAttribute attach="attributes-position" array={new Float32Array([n.x+.22,0,0,NODES[i+1].x-.22,0,0])} count={2} itemSize={3}/></bufferGeometry>
          <lineBasicMaterial color="#1a3a5c" transparent opacity={.7}/>
        </line>
      ))}
      {NODES.map((n,i)=>(
        <group key={i} position={[n.x,0,0]}>
          <mesh ref={el=>nodeRefs.current[i]=el}>
            <cylinderGeometry args={[.22,.22,.1,36]}/>
            <meshBasicMaterial color={n.color} transparent opacity={.9}/>
          </mesh>
          <mesh rotation={[Math.PI/2,0,0]} position={[0,-.06,0]}>
            <circleGeometry args={[.38,36]}/>
            <meshBasicMaterial color={n.color} transparent opacity={.12} side={THREE.DoubleSide}/>
          </mesh>
        </group>
      ))}
      <line ref={trail}><bufferGeometry/><lineBasicMaterial color={cfg.color} transparent opacity={.55}/></line>
      <mesh ref={orb} position={[-5,0,0]}>
        <sphereGeometry args={[.13,20,20]}/>
        <meshBasicMaterial color={cfg.color}/>
      </mesh>
    </group>
  )
}

export function PaymentFlow() {
  const [mode,setMode]=useState('upi')
  return (
    <section id="flow" style={{padding:'120px 0',background:'var(--bg)'}}>
      <div className="si">
        <div style={{textAlign:'center',marginBottom:56}} className="reveal">
          <div className="sec-tag center" style={{justifyContent:'center',display:'inline-flex'}}>How it works</div>
          <h2 className="sec-title" style={{textAlign:'center'}}>A payment in <span className="grad">milliseconds</span></h2>
          <p className="sec-sub" style={{margin:'0 auto',textAlign:'center'}}>Watch money move through SecurePay's infrastructure in real time. Switch modes below.</p>
        </div>

        <div className="reveal" style={{background:'var(--bg3)',border:'1px solid var(--border)',borderRadius:24,overflow:'hidden'}}>
          <div style={{display:'flex',justifyContent:'space-around',padding:'20px 24px 0'}}>
            {NODES.map(n=><div key={n.label} style={{fontFamily:'Syne,sans-serif',fontSize:11,fontWeight:700,letterSpacing:'.08em',textTransform:'uppercase',color:n.color,opacity:.85}}>{n.label}</div>)}
          </div>
          <Canvas camera={{position:[0,2,7],fov:52}} style={{height:300}}><Pipeline mode={mode} key={mode}/></Canvas>
          <div style={{display:'flex',alignItems:'center',gap:10,padding:'14px 24px',borderTop:'1px solid var(--border)'}}>
            <div style={{width:8,height:8,borderRadius:'50%',background:MODES[mode].color,flexShrink:0,animation:'pulse 1.5s ease infinite'}}/>
            <span style={{fontSize:13,color:'var(--muted)'}}>{MODES[mode].label}</span>
            {mode==='fraud'&&<span style={{marginLeft:'auto',fontSize:12,fontWeight:600,color:'#ef4444',background:'rgba(239,68,68,.1)',border:'1px solid rgba(239,68,68,.25)',padding:'4px 12px',borderRadius:100,display:'inline-flex',alignItems:'center',gap:6}}><FiAlertTriangle aria-hidden="true" style={{width:12,height:12}}/>Blocked at Fraud AI</span>}
          </div>
        </div>

        <div style={{display:'flex',justifyContent:'center',gap:12,marginTop:24,flexWrap:'wrap'}} className="reveal">
          {Object.entries(MODES).map(([k,v])=>(
            <button key={k} onClick={()=>setMode(k)}
              style={{background:mode===k?'var(--bg4)':'var(--bg3)',border:`1px solid ${mode===k?v.color:'var(--bord2)'}`,color:mode===k?'#fff':'var(--muted)',borderRadius:100,padding:'11px 26px',fontSize:14,fontWeight:500,cursor:'pointer',transition:'all .22s',fontFamily:'var(--body)'}}
            >{v.label}</button>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════
   DEVICES — Soundbox 3D + QR + App
════════════════════════════════════════ */
function Soundbox3D() {
  const groupRef=useRef(), speakerRef=useRef(), fr=useRef(0)
  useFrame(()=>{
    fr.current++
    if(groupRef.current){ groupRef.current.rotation.y=Math.sin(fr.current*.008)*.3; groupRef.current.position.y=Math.sin(fr.current*.012)*.08 }
    if(speakerRef.current) speakerRef.current.scale.setScalar(1+Math.sin(fr.current*.06)*.04)
  })
  return (
    <group ref={groupRef}>
      {/* Body */}
      <mesh><boxGeometry args={[1.1,.7,.8]}/><meshBasicMaterial color="#0d1e35"/></mesh>
      {/* Front face */}
      <mesh position={[0,0,.41]}>
        <boxGeometry args={[1.08,.68,.02]}/>
        <meshBasicMaterial color="#0f2444"/>
      </mesh>
      {/* Speaker grille dots */}
      {Array.from({length:5},(_,i)=>Array.from({length:3},(_,j)=>(
        <mesh key={`${i}${j}`} position={[-.3+i*.15,-.08+j*.1,.42]} ref={i===2&&j===1?speakerRef:null}>
          <circleGeometry args={[.03,10]}/>
          <meshBasicMaterial color={i===2&&j===1?'#c4891f':'#1a3a5c'} side={THREE.DoubleSide}/>
        </mesh>
      ))).flat()}
      {/* Screen */}
      <mesh position={[0,.18,.415]}>
        <boxGeometry args={[.7,.18,.01]}/>
        <meshBasicMaterial color="#00f0cc" transparent opacity={.8}/>
      </mesh>
      {/* Top antenna */}
      <mesh position={[0,.42,.1]}>
        <cylinderGeometry args={[.02,.02,.2,8]}/>
        <meshBasicMaterial color="#c4891f"/>
      </mesh>
      {/* Base */}
      <mesh position={[0,-.4,0]}>
        <cylinderGeometry args={[.4,.5,.06,32]}/>
        <meshBasicMaterial color="#0a1628"/>
      </mesh>
      {/* Sound waves */}
      {[1.2,1.5,1.8].map((r,i)=>(
        <mesh key={i} position={[.5,0,0]} rotation={[0,0,0]}>
          <torusGeometry args={[r*.22,.008,8,60,Math.PI*.6]}/>
          <meshBasicMaterial color="#c4891f" transparent opacity={.4-i*.12}/>
        </mesh>
      ))}
    </group>
  )
}

export function Devices() {
  return (
    <section id="devices" style={{padding:'120px 0',background:'var(--bg2)'}}>
      <div className="si">
        <div style={{textAlign:'center',marginBottom:72}} className="reveal">
          <div className="sec-tag center" style={{justifyContent:'center',display:'inline-flex'}}>Devices & On-Ground Enablement</div>
          <h2 className="sec-title" style={{textAlign:'center'}}>Payments that<br/>work everywhere</h2>
          <p className="sec-sub" style={{margin:'0 auto',textAlign:'center'}}>From bustling kirana stores to large retail chains — our on-ground tools ensure every transaction succeeds.</p>
        </div>

        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:40,alignItems:'center'}} className="reveal">
          {/* 3D Soundbox */}
          <div>
            <div style={{height:380,borderRadius:24,overflow:'hidden',background:'var(--bg3)',border:'1px solid var(--border)',position:'relative'}}>
              <Canvas camera={{position:[0,0,2.8],fov:48}}>
                <ambientLight intensity={.4}/>
                <Soundbox3D/>
              </Canvas>
              <div style={{position:'absolute',bottom:20,left:'50%',transform:'translateX(-50%)',fontSize:11,color:'var(--muted2)',letterSpacing:'.08em',textTransform:'uppercase',whiteSpace:'nowrap'}}>Drag to rotate · auto-animating</div>
            </div>
          </div>

          {/* Device list */}
          <div style={{display:'flex',flexDirection:'column',gap:20}}>
            {[
              {icon:FiVolume2,title:'Soundbox',color:'var(--gold2)',desc:'Hear every successful payment. Real-time audio confirmations for UPI payments. Ideal for retail and high-footfall businesses — ensuring instant trust and zero payment confusion.'},
              {icon:FiGrid,title:'QR Codes',color:'var(--cyan)',desc:'Accept payments with confidence. Secure, easy-to-deploy QR codes that work across all major UPI apps. Simple setup, faster collections, and reliable confirmations.'},
              {icon:FiSmartphone,title:'Payment App',color:'var(--purple)',desc:'Accept digital payments effortlessly. Turn your smartphone into a payment acceptance tool. Collect, track, and manage payments digitally — anytime, anywhere.'},
            ].map(d=>{
              const Icon = d.icon
              return (
              <div key={d.title} style={{background:'var(--bg3)',border:'1px solid var(--border)',borderRadius:16,padding:'22px 26px',display:'flex',gap:18,transition:'all .25s'}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=d.color;e.currentTarget.style.background='rgba(196,137,31,.04)'}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--border)';e.currentTarget.style.background='var(--bg3)'}}
              >
                <div style={{width:48,height:48,borderRadius:13,background:`${d.color}18`,border:`1px solid ${d.color}33`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}><Icon aria-hidden="true" style={{width:20,height:20}}/></div>
                <div>
                  <div style={{fontFamily:'Syne,sans-serif',fontSize:16,fontWeight:700,marginBottom:6,color:d.color}}>{d.title}</div>
                  <div style={{fontSize:13,color:'var(--muted)',lineHeight:1.58,fontWeight:300}}>{d.desc}</div>
                </div>
              </div>
            )})}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════
   SECURITY — spinning 3D vault
════════════════════════════════════════ */
const SEC_ITEMS = [
  {t:'256-bit AES Encryption',d:'All data encrypted at rest and in transit. Same standard used by military and government agencies.'},
  {t:'PCI-DSS Compliant',d:'Full compliance with Payment Card Industry Data Security Standards across all transaction flows.'},
  {t:'RBI & NPCI Aligned',d:'SecurePay operates in full alignment with applicable RBI and NPCI guidelines for Indian payments.'},
  {t:'Tokenization Vault',d:'Card numbers never stored in cleartext. Every sensitive value replaced by a cryptographic token.'},
]
const COLORS = ['#c4891f','#00f0cc','#3b82f6','#8b5cf6']

function VaultObj({active}) {
  const t1=useRef(),t2=useRef(),ico=useRef(),orbs=useRef([]),fr=useRef(0)
  useFrame(()=>{
    fr.current++
    if(t1.current){t1.current.rotation.z+=.009;t1.current.rotation.y+=.005}
    if(t2.current){t2.current.rotation.y-=.011;t2.current.rotation.x+=.007}
    if(ico.current){ico.current.rotation.y+=.014;ico.current.rotation.x+=.009}
    orbs.current.forEach((o,i)=>{
      if(!o) return
      const ph=(i/6)*Math.PI*2+fr.current*(.012+i*.003)
      o.position.set(Math.cos(ph)*1.2,Math.sin(ph*.6)*.45,Math.sin(ph)*1.2*.65)
    })
  })
  const col=new THREE.Color(COLORS[active])
  return (
    <group>
      {[1.6,1.8,2.0].map((r,i)=>(
        <mesh key={i} rotation={[Math.PI/3*i,i*.7,0]}>
          <torusGeometry args={[r,.008,8,120]}/><meshBasicMaterial color="#1a3a5c" transparent opacity={.28-i*.06}/>
        </mesh>
      ))}
      <mesh ref={t1}><torusGeometry args={[1.2,.065,18,90]}/><meshBasicMaterial color={col} transparent opacity={.75}/></mesh>
      <mesh ref={t2}><torusGeometry args={[.85,.032,14,70]}/><meshBasicMaterial color="#00f0cc" transparent opacity={.55}/></mesh>
      <mesh ref={ico}><icosahedronGeometry args={[.52,1]}/><meshBasicMaterial color={col} wireframe transparent opacity={.65}/></mesh>
      <mesh><icosahedronGeometry args={[.46,0]}/><meshBasicMaterial color="#06080f"/></mesh>
      <mesh><sphereGeometry args={[.18,24,24]}/><meshBasicMaterial color={col} transparent opacity={.6}/></mesh>
      {Array.from({length:6},(_,i)=>(
        <mesh key={i} ref={el=>orbs.current[i]=el}>
          <sphereGeometry args={[.065,10,10]}/>
          <meshBasicMaterial color={i%2===0?col:new THREE.Color('#00f0cc')} transparent opacity={.9}/>
        </mesh>
      ))}
    </group>
  )
}

export function Security() {
  const [active,setActive]=useState(0)
  return (
    <section id="security" className="sp-security" style={{padding:'120px 0',background:'var(--bg)'}}>
      <div className="si">
        <div className="sp-security-grid" style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:72,alignItems:'center'}}>
          <div className="reveal">
            <div className="sec-tag">Security & Compliance</div>
            <h2 className="sec-title">Secure. Scalable.<br/>Production-ready.</h2>
            <p className="sec-sub" style={{marginBottom:36}}>Every transaction protected by layers most banks can't match. PCI-DSS compliant and RBI-aligned from day one.</p>
            <div style={{display:'flex',flexDirection:'column',gap:0}}>
              {SEC_ITEMS.map((s,i)=>(
                <button key={i} onClick={()=>setActive(i)}
                  style={{display:'flex',gap:20,alignItems:'flex-start',padding:'22px 0',borderBottom:'1px solid var(--border)',borderLeft:'none',borderRight:'none',borderTop:i===0?'1px solid var(--border)':'none',background:'none',textAlign:'left',cursor:'pointer',width:'100%',transition:'all .2s'}}
                >
                  <div style={{width:42,height:42,borderRadius:'50%',border:'1px solid var(--bord2)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'Syne,sans-serif',fontSize:13,fontWeight:700,color:active===i?'#1a0a00':'var(--muted)',background:active===i?COLORS[i]:'transparent',flexShrink:0,marginTop:2,transition:'all .3s'}}>
                    {String(i+1).padStart(2,'0')}
                  </div>
                  <div>
                    <div style={{fontSize:16,fontWeight:600,color:'#fff',marginBottom:active===i?8:0,marginTop:8}}>{s.t}</div>
                    {active===i&&<div style={{fontSize:13,color:'var(--muted)',lineHeight:1.6,fontWeight:300}}>{s.d}</div>}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="reveal" style={{height:460,position:'relative'}}>
            <Canvas camera={{position:[0,0,4.2],fov:48}}>
              <VaultObj active={active}/>
            </Canvas>
            {[{t:'✓ PCI-DSS Level 1',c:'var(--cyan)',p:{top:'10%',left:'4%'}},{t:'✓ RBI & NPCI Compliant',c:'var(--gold2)',p:{bottom:'18%',right:'4%'}},{t:'✓ Zero Breaches',c:'rgba(255,255,255,.6)',p:{bottom:'36%',left:'2%'}}].map(b=>(
              <div key={b.t} style={{position:'absolute',...b.p,background:'rgba(3,8,15,.88)',backdropFilter:'blur(14px)',border:'1px solid var(--border)',borderRadius:12,padding:'10px 16px',fontSize:12,fontWeight:500,color:b.c,pointerEvents:'none'}}>{b.t}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════
   DEVELOPERS — "For developers. By developers."
════════════════════════════════════════ */
const CODE = `// Initialize SecurePay
const sp = new SecurePay({ apiKey: 'sk_live_••••' })

// Create a payment
const payment = await sp.payments.create({
  amount:   249000,   // ₹2,490.00 in paise
  currency: 'INR',
  method:   'upi',
  upi_id:   'merchant@okaxis',
  metadata: { order_id: 'ORD_9182' }
})

// Listen for confirmation
sp.on('payment.success', (evt) => {
  console.log('Settled in', evt.settlement_ms, 'ms')
  // → Settled in 312 ms
})`

const DEV_FEATURES = [
  { icon: FiLink, t:'Integrations', d:'Plug in with ease. Ready-to-use integrations across payment gateways, UPI, banking systems, and merchant tools.' },
  { icon: FiBookOpen, t:'API Reference', d:'Clear, complete, developer-friendly. Endpoints, request/response formats, auth flows, and best practices.' },
  { icon: FiCode, t:'Dev Studio', d:'Build. Test. Launch. Simulate transactions, test edge cases, and validate integrations before going live.' },
]

export function Developers() {
  const [copied,setCopied]=useState(false)
  const copy=()=>{ navigator.clipboard?.writeText(CODE); setCopied(true); setTimeout(()=>setCopied(false),2000) }

  return (
    <section id="developers" className="sp-developers" style={{padding:'120px 0',background:'var(--bg2)'}}>
      <div className="si">
        <div className="sp-developers-grid" style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:72,alignItems:'center'}}>
          {/* Code block */}
          <div className="reveal" style={{background:'#020810',border:'1px solid var(--border)',borderRadius:20,overflow:'hidden',fontFamily:'monospace'}}>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'14px 20px',borderBottom:'1px solid var(--border)',background:'var(--bg3)'}}>
              <div style={{display:'flex',gap:7}}>
                {['#ef4444','#f59e0b','#22c55e'].map(c=><div key={c} style={{width:12,height:12,borderRadius:'50%',background:c}}/>)}
              </div>
              <span style={{fontSize:12,color:'var(--muted)'}}>payment.js</span>
              <button onClick={copy} style={{background:'none',border:'1px solid var(--border)',color:'var(--muted)',borderRadius:8,padding:'4px 12px',fontSize:11,cursor:'pointer'}}>
                {copied?'Copied ✓':'Copy'}
              </button>
            </div>
            <pre style={{padding:'24px 20px',fontSize:13,lineHeight:1.7,color:'rgba(255,255,255,.75)',overflowX:'auto',margin:0}}>
              <code dangerouslySetInnerHTML={{__html:CODE
                .replace(/\/\/.+/g,m=>`<span style="color:rgba(255,255,255,.3)">${m}</span>`)
                .replace(/('.*?')/g,m=>`<span style="color:#f8cf6e">${m}</span>`)
                .replace(/\b(const|await|new|async)\b/g,m=>`<span style="color:#00f0cc">${m}</span>`)
                .replace(/\b(sp|payment)\b/g,m=>`<span style="color:#c4891f">${m}</span>`)
              }}/>
            </pre>
          </div>

          {/* Content */}
          <div className="reveal">
            <div className="sec-tag">For developers. By developers.</div>
            <h2 className="sec-title">Built for builders<br/>who ship fast</h2>
            <p className="sec-sub" style={{marginBottom:36}}>Our APIs and infrastructure are designed to be flexible, reliable, and easy to integrate — so you can focus on building products, not managing payments.</p>
            {DEV_FEATURES.map(f=>{
              const Icon = f.icon
              return (
              <div key={f.t} style={{display:'flex',gap:16,marginBottom:22,padding:20,background:'var(--bg3)',border:'1px solid var(--border)',borderRadius:14,transition:'border-color .2s'}}
                onMouseEnter={e=>e.currentTarget.style.borderColor='rgba(0,240,204,.2)'}
                onMouseLeave={e=>e.currentTarget.style.borderColor='var(--border)'}
              >
                <div style={{width:40,height:40,borderRadius:11,background:'rgba(0,240,204,.09)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}><Icon aria-hidden="true" style={{width:18,height:18}}/></div>
                <div>
                  <div style={{fontSize:15,fontWeight:600,marginBottom:5}}>{f.t}</div>
                  <div style={{fontSize:13,color:'var(--muted)',lineHeight:1.55,fontWeight:300}}>{f.d}</div>
                </div>
              </div>
            )})}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════
   WHY US — "Secure. Scalable. Production-ready."
════════════════════════════════════════ */
const WHY = [
  {icon:FiZap,t:'Powerful features. Built to scale.',d:'From online checkouts to instant Soundbox confirmations, everything you need to collect payments.'},
  {icon:FiClock,t:'24×7 Support',d:'Payments don\'t sleep. Neither do we. Round-the-clock assistance to keep your business running.'},
  {icon:FiBarChart2,t:'Actionable Insights',d:'Real-time dashboards and detailed reports that turn every transaction into meaningful business intelligence.'},
  {icon:FiTrendingUp,t:'Fast Onboarding',d:'Go live in days, not weeks. A simple, guided process — no technical complexity. KYC in 24–48 hours.'},
  {icon:FiTool,t:'Built-for-Business Products',d:'Reliable QR codes, Soundbox devices, and in-store solutions that perform across every environment.'},
  {icon:FiShield,t:'Enterprise-Grade Reliability',d:'High uptime, rigorous testing, and secure infrastructure built to handle scale without compromise.'},
  {icon:FiTrendingUp,t:'Measurable Results',d:'Clear visibility into transactions, settlements, and performance — so you always know what\'s working.'},
  {icon:FiDollarSign,t:'Pay Per Transaction',d:'No setup fee. No monthly fee. Transparent pricing with no hidden costs. Only pay when you earn.'},
]

export function WhyUs() {
  return (
    <section className="sp-whyus" style={{padding:'120px 0',background:'var(--bg)'}}>
      <div className="si">
        <div style={{textAlign:'center',marginBottom:64}} className="reveal">
          <div className="sec-tag center" style={{justifyContent:'center',display:'inline-flex'}}>Why SecurePay</div>
          <h2 className="sec-title" style={{textAlign:'center'}}>Everything you need.<br/>Nothing you don't.</h2>
          <p className="sec-sub" style={{margin:'0 auto',textAlign:'center'}}>Secure. Scalable. Production-ready from day one.</p>
        </div>
        <div className="reveal sp-whyus-grid" style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:18}}>
          {WHY.map((w,i)=>{
            const Icon = w.icon
            return (
            <div key={i} style={{background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:18,padding:'28px 24px',transition:'all .3s'}}
              onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-5px)';e.currentTarget.style.borderColor='rgba(196,137,31,.22)'}}
              onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.borderColor='var(--border)'}}
            >
              <div style={{marginBottom:14}}><Icon aria-hidden="true" style={{width:28,height:28}}/></div>
              <div style={{fontFamily:'Syne,sans-serif',fontSize:15,fontWeight:700,marginBottom:8}}>{w.t}</div>
              <div style={{fontSize:13,color:'var(--muted)',lineHeight:1.58,fontWeight:300}}>{w.d}</div>
            </div>
          )})}
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════
   CONTACT FORM — "Let's get you to the right place"
════════════════════════════════════════ */
const SERVICES = ['Payment Gateway','QR Code Payments','POS Solutions','Soundbox','Payout System','Auto Collect','BBPS Platform','UPI Switch','Merchant Platform','Developer APIs','Other']
const STATES   = ['Andhra Pradesh','Delhi','Gujarat','Karnataka','Kerala','Maharashtra','Rajasthan','Tamil Nadu','Telangana','Uttar Pradesh','West Bengal','Other']
const CONTACT_BENEFITS = [
  { icon: FiZap, t:'Fast onboarding', d:'Go live in 24–48 hours after KYC verification.' },
  { icon: FiClock, t:'24×7 support', d:'Dedicated support for all onboarding and transaction queries.' },
  { icon: FiDollarSign, t:'Zero setup fee', d:'Pay only per transaction. No hidden costs, ever.' },
]

export function ContactForm() {
  const [form,setForm]=useState({name:'',state:'',city:'',service:'',message:''})
  const [sent,setSent]=useState(false)
  const set=k=>e=>setForm(f=>({...f,[k]:e.target.value}))
  const submit=e=>{ e.preventDefault(); setSent(true) }

  return (
    <section id="contact" className="sp-contact" style={{padding:'120px 0',background:'var(--bg2)'}}>
      <div className="si">
        <div className="sp-contact-grid" style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:80,alignItems:'flex-start'}}>
          <div className="reveal">
            <div className="sec-tag">Get in touch</div>
            <h2 className="sec-title">Let's get you to<br/>the right place</h2>
            <p className="sec-sub" style={{marginBottom:36}}>We just need a few quick details and our team will reach out to help you get started with SecurePay.</p>
            {CONTACT_BENEFITS.map(b=>{
              const Icon = b.icon
              return (
              <div key={b.t} style={{display:'flex',gap:14,marginBottom:20,alignItems:'flex-start'}}>
                <div style={{width:36,height:36,borderRadius:10,background:'rgba(196,137,31,.1)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}><Icon aria-hidden="true" style={{width:16,height:16}}/></div>
                <div><div style={{fontSize:14,fontWeight:600,marginBottom:3}}>{b.t}</div><div style={{fontSize:13,color:'var(--muted)',fontWeight:300}}>{b.d}</div></div>
              </div>
            )})}
          </div>

          <div className="reveal">
            {sent ? (
              <div style={{background:'var(--bg3)',border:'1px solid rgba(0,240,204,.3)',borderRadius:20,padding:48,textAlign:'center'}}>
                <div style={{marginBottom:16,display:'flex',justifyContent:'center'}}><FiCheckCircle aria-hidden="true" style={{width:48,height:48,color:'var(--cyan)'}}/></div>
                <h3 style={{fontFamily:'Syne,sans-serif',fontSize:22,fontWeight:700,marginBottom:12}}>Message received!</h3>
                <p style={{color:'var(--muted)',fontSize:15,fontWeight:300}}>Our team will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={submit} style={{background:'var(--bg3)',border:'1px solid var(--border)',borderRadius:20,padding:36,display:'flex',flexDirection:'column',gap:16}}>
                {[{k:'name',ph:'Full Name',type:'text'},{k:'city',ph:'City',type:'text'}].map(f=>(
                  <input key={f.k} required type={f.type} placeholder={f.ph} value={form[f.k]} onChange={set(f.k)}
                    style={{background:'var(--bg4)',border:'1px solid var(--border)',borderRadius:12,padding:'13px 16px',color:'#fff',fontSize:14,outline:'none',transition:'border-color .2s',fontFamily:'var(--body)'}}
                    onFocus={e=>e.target.style.borderColor='var(--gold)'} onBlur={e=>e.target.style.borderColor='var(--border)'}
                  />
                ))}
                <select value={form.state} onChange={set('state')} required
                  style={{background:'var(--bg4)',border:'1px solid var(--border)',borderRadius:12,padding:'13px 16px',color:form.state?'#fff':'rgba(255,255,255,.4)',fontSize:14,outline:'none',fontFamily:'var(--body)',cursor:'pointer'}}>
                  <option value="">Select State</option>
                  {STATES.map(s=><option key={s} value={s}>{s}</option>)}
                </select>
                <select value={form.service} onChange={set('service')} required
                  style={{background:'var(--bg4)',border:'1px solid var(--border)',borderRadius:12,padding:'13px 16px',color:form.service?'#fff':'rgba(255,255,255,.4)',fontSize:14,outline:'none',fontFamily:'var(--body)',cursor:'pointer'}}>
                  <option value="">Select Service</option>
                  {SERVICES.map(s=><option key={s} value={s}>{s}</option>)}
                </select>
                <textarea value={form.message} onChange={set('message')} placeholder="Message (optional)" rows={4}
                  style={{background:'var(--bg4)',border:'1px solid var(--border)',borderRadius:12,padding:'13px 16px',color:'#fff',fontSize:14,outline:'none',resize:'vertical',fontFamily:'var(--body)',transition:'border-color .2s'}}
                  onFocus={e=>e.target.style.borderColor='var(--gold)'} onBlur={e=>e.target.style.borderColor='var(--border)'}
                />
                <button type="submit" style={{background:'linear-gradient(135deg,var(--gold),var(--gold2))',color:'#1a0a00',border:'none',borderRadius:12,padding:15,fontSize:15,fontWeight:700,cursor:'pointer',fontFamily:'var(--body)',boxShadow:'0 0 32px var(--glow)',transition:'box-shadow .2s'}}>
                  Submit →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════
   FAQ — all real questions from PDF
════════════════════════════════════════ */
const FAQS = [
  {cat:'Onboarding',qs:[
    {q:'What is SecurePay and how does it work?',a:'SecurePay is a unified digital payment solution that allows businesses to accept, process, and manage transactions securely. Our system connects merchants to multiple payment channels, ensuring fast settlements, encrypted data flow, and real-time reporting.'},
    {q:'How long does onboarding take?',a:'Onboarding is usually completed within 24–48 hours after successful document verification. You\'ll need basic KYC: PAN, Aadhaar, bank account details, and business information if applicable.'},
    {q:'Can existing users upgrade their services?',a:'Yes. Businesses can seamlessly upgrade to the latest infrastructure without operational downtime — smooth migration, improved security, and access to new features without disrupting current payment flows.'},
    {q:'Is SecurePay suitable for small businesses and freelancers?',a:'Absolutely. SecurePay is designed for everyone — from individual sellers and freelancers to growing businesses and large enterprises.'},
  ]},
  {cat:'Payments & Usage',qs:[
    {q:'What payment methods does SecurePay support?',a:'UPI, credit and debit cards, wallets, net banking, QR code payments, and in-store payment modes including POS, Soundbox, and static/dynamic QR.'},
    {q:'Can I accept both online and offline payments?',a:'Yes. Online via payment gateway and offline through QR codes, POS solutions, and Soundbox. One platform for all channels.'},
    {q:'Does SecurePay support recurring or automatic payments?',a:'Yes. With Auto Collect and smart payment identifiers, we enable automated and recurring collections — no manual follow-ups needed.'},
    {q:'Can I track payments and settlements in real time?',a:'Absolutely. The dashboard and mobile app provide real-time transaction tracking, settlement reports, and analytics.'},
  ]},
  {cat:'Charges & Pricing',qs:[
    {q:'Is there any setup or monthly fee?',a:'No. You only pay per transaction. There are no setup fees, monthly fees, or hidden costs.'},
    {q:'Are there any hidden fees?',a:'No. We follow a transparent pricing model with no hidden costs. All charges are clearly communicated upfront.'},
    {q:'When will I receive my settlements?',a:'Settlements are processed daily and typically credited within 24 hours. Delays may occur on weekends or bank holidays.'},
  ]},
  {cat:'Security & Compliance',qs:[
    {q:'Is SecurePay safe?',a:'Yes. SecurePay is PCI-DSS compliant and uses industry-standard encryption to protect all transactions and data. We follow strict data protection practices.'},
    {q:'Does SecurePay comply with RBI guidelines?',a:'Yes. SecurePay operates in full alignment with applicable RBI and NPCI guidelines for digital payments in India.'},
    {q:'How does SecurePay protect merchant and customer privacy?',a:'Privacy is core to our architecture. Every transaction is monitored and secured — merchant and customer information remains protected at all times.'},
  ]},
  {cat:'Technology & APIs',qs:[
    {q:'Does SecurePay provide APIs for developers?',a:'Yes. We offer secure, well-documented REST APIs and SDKs for payment processing, payouts, reconciliation, and merchant management.'},
    {q:'Can I test APIs before going live?',a:'Yes. Developers can use our Dev Studio to test integrations and workflows in a full sandbox environment before going live.'},
    {q:'Is SecurePay scalable for high-volume businesses?',a:'Absolutely. The infrastructure is built to handle high transaction volumes with reliability and performance — from startups to enterprises.'},
  ]},
]

export function FaqSection() {
  const [open,setOpen]=useState({})
  const toggle=(ci,qi)=>setOpen(o=>({...o,[`${ci}-${qi}`]:!o[`${ci}-${qi}`]}))

  return (
    <section id="faq" className="sp-faq" style={{padding:'120px 0',background:'var(--bg)'}}>
      <div className="si">
        <div style={{textAlign:'center',marginBottom:64}} className="reveal">
          <div className="sec-tag center" style={{justifyContent:'center',display:'inline-flex'}}>FAQ</div>
          <h2 className="sec-title" style={{textAlign:'center'}}>Frequently asked<br/>questions</h2>
        </div>

        <div className="reveal sp-faq-grid" style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:40}}>
          {FAQS.map((cat,ci)=>(
            <div key={ci}>
              <div style={{fontFamily:'Syne,sans-serif',fontSize:13,fontWeight:700,color:'var(--gold2)',letterSpacing:'.08em',textTransform:'uppercase',marginBottom:16,paddingBottom:12,borderBottom:'1px solid rgba(196,137,31,.2)'}}>{cat.cat}</div>
              {cat.qs.map((fq,qi)=>{
                const key=`${ci}-${qi}`, isOpen=open[key]
                return (
                  <div key={qi} style={{borderBottom:'1px solid var(--border)'}}>
                    <button onClick={()=>toggle(ci,qi)}
                      style={{width:'100%',display:'flex',justifyContent:'space-between',alignItems:'center',padding:'16px 0',background:'none',border:'none',cursor:'pointer',textAlign:'left',gap:12,fontFamily:'var(--body)'}}
                    >
                      <span style={{fontSize:14,fontWeight:500,color:'#fff',lineHeight:1.45}}>{fq.q}</span>
                      <span style={{fontSize:18,color:'var(--gold2)',flexShrink:0,transition:'transform .3s',transform:isOpen?'rotate(45deg)':'rotate(0)'}}>+</span>
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.28,ease:[.23,1,.32,1]}}>
                          <div style={{fontSize:13,color:'var(--muted)',lineHeight:1.65,fontWeight:300,paddingBottom:16}}>{fq.a}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        <div style={{textAlign:'center',marginTop:48}} className="reveal">
          <p style={{color:'var(--muted)',fontSize:15,marginBottom:16}}>Have more questions?</p>
          <a href="#contact" style={{display:'inline-flex',alignItems:'center',gap:9,background:'linear-gradient(135deg,var(--gold),var(--gold2))',color:'#1a0a00',fontWeight:700,fontSize:15,padding:'13px 32px',borderRadius:100,boxShadow:'0 0 32px var(--glow)'}}>Visit Our Support Page →</a>
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════
   FOOTER
════════════════════════════════════════ */
const FCOLS = {
  'Products':['Payment Gateway','QR Payments','POS Solutions','Auto Collect','Payout System','BBPS Platform'],
  'Banking':['UPI Switch','Merchant Platform','Mobile App','Dev Studio'],
  'Company':['About','Blog','Careers','Press','Contact'],
  'Legal':['Privacy Policy','Terms of Service','PCI Compliance','Security'],
}

export function Footer() {
  return (
    <footer className="sp-footer" style={{background:'var(--bg2)',borderTop:'1px solid var(--border)',padding:'72px 60px 40px',position:'relative',zIndex:2}}>
      <div style={{maxWidth:1280,margin:'0 auto'}}>
        <div className="sp-footer-grid" style={{display:'grid',gridTemplateColumns:'2fr 1fr 1fr 1fr 1fr',gap:48,marginBottom:60}}>
          <div>
            <div style={{fontFamily:'Syne,sans-serif',fontSize:21,fontWeight:800,letterSpacing:'-.5px',display:'flex',alignItems:'center',gap:10,marginBottom:16}}>
              <div style={{width:36,height:36,background:'linear-gradient(135deg,#c4891f,#f8cf6e)',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center'}}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 2L17 6V14L10 18L3 14V6L10 2Z" stroke="#1a0a00" strokeWidth="1.8" strokeLinejoin="round"/><path d="M10 8V12M8 10H12" stroke="#1a0a00" strokeWidth="1.8" strokeLinecap="round"/></svg>
              </div>
              SecurePay
            </div>
            <p style={{fontSize:14,color:'var(--muted)',lineHeight:1.7,maxWidth:270,fontWeight:300,marginBottom:24}}>Payments Solution For Everyone. Powering 2,500+ merchants across India with secure, scalable payment infrastructure.</p>
            <div style={{display:'flex',gap:10}}>
              {['𝕏','in','gh'].map(s=>(
                <a key={s} href="#" style={{width:36,height:36,border:'1px solid var(--bord2)',borderRadius:9,display:'flex',alignItems:'center',justifyContent:'center',fontSize:13,color:'var(--muted)',transition:'all .2s'}}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--gold)';e.currentTarget.style.color='var(--gold2)'}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--bord2)';e.currentTarget.style.color='var(--muted)'}}
                >{s}</a>
              ))}
            </div>
          </div>
          {Object.entries(FCOLS).map(([col,links])=>(
            <div key={col}>
              <div style={{fontFamily:'Syne,sans-serif',fontSize:11,fontWeight:700,letterSpacing:'.1em',textTransform:'uppercase',color:'rgba(255,255,255,.35)',marginBottom:18}}>{col}</div>
              <ul style={{listStyle:'none',display:'flex',flexDirection:'column',gap:11}}>
                {links.map(l=><li key={l}><a href="#" style={{fontSize:14,color:'var(--muted)',transition:'color .2s',fontWeight:300}}
                  onMouseEnter={e=>e.currentTarget.style.color='#fff'} onMouseLeave={e=>e.currentTarget.style.color='var(--muted)'}>{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>

        <div style={{borderTop:'1px solid var(--border)',paddingTop:28,display:'flex',justifyContent:'space-between',alignItems:'center',gap:20,flexWrap:'wrap'}}>
          <p style={{fontSize:13,color:'var(--muted2)'}}>© 2025 SecurePay Technologies Pvt. Ltd. All rights reserved. RBI Registered PSP.</p>
          <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
            {['PCI-DSS','ISO 27001','SOC 2','RBI','NPCI'].map(b=>(
              <span key={b} style={{fontSize:11,color:'var(--muted)',border:'1px solid var(--bord2)',padding:'4px 12px',borderRadius:100,letterSpacing:'.05em'}}>{b}</span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes tickScroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @keyframes pulse{0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(0,240,204,.5)}50%{opacity:.7;box-shadow:0 0 0 6px rgba(0,240,204,0)}}
      `}</style>
    </footer>
  )
}
