import { useState, useEffect } from 'react';

const NAV = [
  { label:'Home',          id:'hero' },
  { label:'Skills',        id:'skills' },
  { label:'Resume',        id:'resume-section' },
  { label:'Projects',      id:'projects' },
  { label:'Certifications',id:'certificates' },
  { label:'Achievements',  id:'achievements' },
  { label:'Education',     id:'education' },
  { label:'Contact',       id:'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]     = useState('hero');
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const fn = () => {
      setScrolled(window.scrollY > 20);
      let cur = 'hero';
      NAV.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 90) cur = id;
      });
      setActive(cur);
    };
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = (id) => { document.getElementById(id)?.scrollIntoView({ behavior:'smooth' }); setOpen(false); };

  return (
    <>
      <nav style={{
        position:'fixed', top:0, left:0, right:0, zIndex:1000, height:68,
        padding:'0 3.5rem', display:'flex', alignItems:'center', justifyContent:'space-between',
        background: scrolled ? 'rgba(5,7,13,.95)' : 'rgba(5,7,13,.55)',
        backdropFilter:'blur(32px) saturate(2)',
        borderBottom:'1px solid rgba(255,255,255,.05)',
        boxShadow: scrolled ? '0 8px 48px rgba(0,0,0,.7)' : 'none',
        transition:'background .4s,box-shadow .4s',
      }}>
        <div style={{position:'absolute',bottom:0,left:'8%',right:'8%',height:1,background:'linear-gradient(90deg,transparent,rgba(0,229,255,.2),rgba(124,111,255,.2),transparent)'}}/>

        {/* Logo */}
        <a onClick={() => go('hero')} style={{fontFamily:"'Space Mono',monospace",fontSize:'1.15rem',textDecoration:'none',display:'flex',alignItems:'center',gap:6,flexShrink:0}}>
          <span style={{background:'linear-gradient(135deg,var(--accent),var(--accent2))',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',fontWeight:700}}>SK</span>
          <span style={{color:'rgba(255,255,255,.25)',fontSize:'.9rem'}}>_</span>
          <span style={{width:7,height:7,background:'var(--accent)',borderRadius:'50%',animation:'blink 1.6s ease-in-out infinite',boxShadow:'0 0 10px var(--accent)',display:'inline-block'}}/>
        </a>

        {/* Desktop pill */}
        <div style={{background:'rgba(255,255,255,.035)',border:'1px solid rgba(255,255,255,.08)',borderRadius:14,padding:'5px 6px',display:'flex',gap:2}}>
          {NAV.map(({ label, id }) => (
            <a key={id} onClick={() => go(id)} style={{
              fontFamily:"'Poppins',sans-serif", fontSize:'.77rem', fontWeight:600,
              color: active===id ? '#fff' : 'rgba(255,255,255,.4)',
              textDecoration:'none', padding:'.42rem 1rem', borderRadius:10,
              transition:'color .2s,background .2s', whiteSpace:'nowrap', position:'relative',
              background: active===id ? 'linear-gradient(135deg,rgba(0,229,255,.15),rgba(124,111,255,.15))' : 'transparent',
              boxShadow: active===id ? 'inset 0 0 0 1px rgba(0,229,255,.18)' : 'none',
            }}>
              {label}
              {active===id && <span style={{position:'absolute',bottom:5,left:'50%',transform:'translateX(-50%)',width:16,height:2,background:'linear-gradient(90deg,var(--accent),var(--accent2))',borderRadius:2}}/>}
            </a>
          ))}
        </div>

        {/* Hamburger */}
        <button onClick={() => setOpen(o => !o)} style={{display:'none',flexDirection:'column',gap:5,background:'rgba(255,255,255,.05)',border:'1px solid rgba(255,255,255,.1)',borderRadius:9,padding:'9px 10px'}}>
          {[0,1,2].map(i => <span key={i} style={{display:'block',width:20,height:2,background:'var(--accent)',borderRadius:2,transition:'all .3s',
            transform: open && i===0 ? 'translateY(7px) rotate(45deg)' : open && i===2 ? 'translateY(-7px) rotate(-45deg)' : 'none',
            opacity: open && i===1 ? 0 : 1 }}/>)}
        </button>
      </nav>

      {/* Mobile */}
      {open && (
        <div style={{position:'fixed',inset:'68px 0 0 0',background:'rgba(5,7,13,.98)',backdropFilter:'blur(32px)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'.5rem',zIndex:90}}>
          {NAV.map(({ label, id }) => (
            <a key={id} onClick={() => go(id)} style={{fontFamily:"'Poppins',sans-serif",fontSize:'1.1rem',fontWeight:700,color:'rgba(255,255,255,.6)',textDecoration:'none',padding:'.88rem 3rem',borderRadius:12,width:280,textAlign:'center',transition:'color .2s'}}>{label}</a>
          ))}
        </div>
      )}
    </>
  );
}
