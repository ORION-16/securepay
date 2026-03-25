import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dot  = useRef()
  const ring = useRef()
  const pos  = useRef({ x: -200, y: -200 })
  const rpos = useRef({ x: -200, y: -200 })

  useEffect(() => {
    const move = e => { pos.current = { x: e.clientX, y: e.clientY } }
    window.addEventListener('mousemove', move)

    const lerp = (a, b, t) => a + (b - a) * t
    let raf
    const tick = () => {
      rpos.current.x = lerp(rpos.current.x, pos.current.x, 0.11)
      rpos.current.y = lerp(rpos.current.y, pos.current.y, 0.11)
      if (dot.current)  dot.current.style.transform  = `translate(${pos.current.x}px,${pos.current.y}px) translate(-50%,-50%)`
      if (ring.current) ring.current.style.transform = `translate(${rpos.current.x}px,${rpos.current.y}px) translate(-50%,-50%)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const over  = () => { dot.current?.classList.add('big');  ring.current?.classList.add('big') }
    const out   = () => { dot.current?.classList.remove('big'); ring.current?.classList.remove('big') }
    document.querySelectorAll('a,button,[data-cur]').forEach(el => { el.addEventListener('mouseenter', over); el.addEventListener('mouseleave', out) })

    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(raf) }
  }, [])

  return (
    <>
      <div ref={dot}  style={S.dot}  />
      <div ref={ring} style={S.ring} />
    </>
  )
}

const S = {
  dot: {
    position:'fixed',top:0,left:0,width:10,height:10,background:'#fff',borderRadius:'50%',
    pointerEvents:'none',zIndex:99999,mixBlendMode:'difference',
    transition:'width .2s,height .2s',willChange:'transform',
  },
  ring: {
    position:'fixed',top:0,left:0,width:40,height:40,border:'1.5px solid rgba(255,255,255,.35)',
    borderRadius:'50%',pointerEvents:'none',zIndex:99998,
    transition:'width .3s,height .3s,border-color .3s',willChange:'transform',
  },
}
