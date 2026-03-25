import { useState, useEffect } from 'react'

const links = [
  { label:'Products',    href:'#products'   },
  { label:'How it works',href:'#flow'       },
  { label:'Devices',     href:'#devices'    },
  { label:'Developers',  href:'#developers' },
  { label:'FAQ',         href:'#faq'        },
]

export default function Navbar() {
  const [sc, setSc] = useState(false)
  const [open, setOpen] = useState(false)
  const [isCompact, setIsCompact] = useState(false)

  useEffect(() => {
    const fn = () => setSc(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    const onResize = () => setIsCompact(window.innerWidth <= 1024)
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    if (!isCompact && open) setOpen(false)
  }, [isCompact, open])

  const navStyle = {
    ...N.nav,
    ...(sc ? N.sc : {}),
    padding: isCompact ? '0 14px' : '0 60px',
    height: isCompact ? 62 : 70,
  }

  const verySmall = isCompact && typeof window !== 'undefined' && window.innerWidth <= 380
  const logoStyle = {
    ...N.logo,
    fontSize: verySmall ? 17 : N.logo.fontSize,
    gap: verySmall ? 8 : N.logo.gap,
  }

  const markStyle = {
    ...N.mark,
    width: verySmall ? 32 : N.mark.width,
    height: verySmall ? 32 : N.mark.height,
  }

  return (
    <nav style={navStyle}>
      <a href="#" style={logoStyle}>
        <div style={markStyle}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 2L17 6V14L10 18L3 14V6L10 2Z" stroke="#1a0a00" strokeWidth="1.8" strokeLinejoin="round"/>
            <path d="M10 8V12M8 10H12" stroke="#1a0a00" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        </div>
        SecurePay
      </a>

      <ul style={{ ...N.ul, display: isCompact ? 'none' : 'flex' }}>
        {links.map(l => (
          <li key={l.label}><a href={l.href} style={N.link}>{l.label}</a></li>
        ))}
      </ul>

      <div style={{ display:'flex', gap:10, alignItems:'center' }}>
        {!isCompact && <a href="#contact" style={N.ghost}>Talk to sales</a>}
        {!isCompact && <a href="#contact" style={N.gold}>Get started free</a>}
        <button onClick={() => setOpen(o => !o)} style={{ ...N.ham, display: isCompact ? 'flex' : 'none' }} aria-label="Toggle navigation menu" aria-expanded={open}>
          {[0,1,2].map(i => <span key={i} style={N.bar}/>)}
        </button>
      </div>

      {isCompact && open && (
        <div style={{ ...N.mob, top: navStyle.height }}>
          {links.map(l => (
            <a key={l.label} href={l.href} style={N.mobLink} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#contact" style={N.mobGhost} onClick={() => setOpen(false)}>Talk to sales</a>
          <a href="#contact" style={N.mobCta} onClick={() => setOpen(false)}>Get started free →</a>
        </div>
      )}
    </nav>
  )
}

const N = {
  nav:{ position:'fixed',top:0,left:0,right:0,zIndex:100,height:70,display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 60px',borderBottom:'1px solid transparent',transition:'background .4s,border-color .4s' },
  sc:{ background:'rgba(3,8,15,.88)',backdropFilter:'blur(26px)',WebkitBackdropFilter:'blur(26px)',borderColor:'rgba(255,255,255,.06)' },
  logo:{ fontFamily:'Syne,sans-serif',fontSize:19,fontWeight:800,letterSpacing:'-.5px',display:'flex',alignItems:'center',gap:10,color:'#fff',whiteSpace:'nowrap' },
  mark:{ width:36,height:36,background:'linear-gradient(135deg,#c4891f,#f8cf6e)',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 },
  ul:{ display:'flex',gap:4,listStyle:'none' },
  link:{ color:'rgba(255,255,255,.45)',fontSize:14,padding:'8px 14px',borderRadius:8,transition:'color .2s',display:'block' },
  ghost:{ color:'rgba(255,255,255,.5)',border:'1px solid rgba(255,255,255,.14)',borderRadius:100,padding:'9px 20px',fontSize:14,fontWeight:500,cursor:'pointer',transition:'all .2s' },
  gold:{ background:'linear-gradient(135deg,#c4891f,#e5a83a)',color:'#1a0a00',borderRadius:100,padding:'9px 22px',fontSize:14,fontWeight:700,cursor:'pointer',boxShadow:'0 0 28px rgba(196,137,31,.32)',transition:'box-shadow .25s' },
  ham:{ display:'none',flexDirection:'column',gap:5,background:'none',border:'none',cursor:'pointer',padding:6 },
  bar:{ display:'block',width:22,height:2,background:'#fff',borderRadius:2 },
  mob:{ position:'fixed',left:0,right:0,background:'rgba(3,8,15,.97)',backdropFilter:'blur(20px)',padding:'16px 16px 20px',display:'flex',flexDirection:'column',gap:4,borderBottom:'1px solid rgba(255,255,255,.07)' },
  mobLink:{ color:'rgba(255,255,255,.6)',fontSize:15,padding:'12px 0',borderBottom:'1px solid rgba(255,255,255,.06)',display:'block' },
  mobGhost:{ marginTop:10,color:'rgba(255,255,255,.76)',border:'1px solid rgba(255,255,255,.14)',borderRadius:12,padding:12,fontSize:14,fontWeight:500,textAlign:'center',display:'block' },
  mobCta:{ marginTop:10,background:'linear-gradient(135deg,#c4891f,#e5a83a)',color:'#1a0a00',fontWeight:700,fontSize:15,padding:14,borderRadius:12,textAlign:'center',display:'block' },
}
