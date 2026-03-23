import { useEffect, useState } from 'react';

export default function Hero({ profile }) {
  const [text, setText]       = useState('');
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [del, setDel]         = useState(false);

  const roles = profile?.typingRoles || ['Full Stack Developer'];

  useEffect(() => {
    const word = roles[roleIdx];
    const t = setTimeout(() => {
      if (!del) {
        setText(word.slice(0, charIdx + 1));
        if (charIdx + 1 === word.length) setTimeout(() => setDel(true), 1800);
        else setCharIdx(c => c + 1);
      } else {
        setText(word.slice(0, charIdx - 1));
        if (charIdx - 1 < 0) { setDel(false); setRoleIdx(r => (r+1)%roles.length); setCharIdx(0); }
        else setCharIdx(c => c - 1);
      }
    }, del ? 55 : 100);
    return () => clearTimeout(t);
  }, [charIdx, del, roleIdx, roles]);

  const p = profile || {};

  return (
    <>
      {/* ── HERO ── */}
      <section id="hero" style={{minHeight:'100vh',display:'flex',flexDirection:'column',
        alignItems:'center',justifyContent:'center',padding:'8rem 2rem 5rem',
        textAlign:'center',position:'relative',overflow:'hidden'}}>

        {/* Glows */}
        <div style={{position:'absolute',width:750,height:750,top:-250,right:-200,
          background:'radial-gradient(circle,rgba(124,111,255,.11) 0%,transparent 65%)',
          borderRadius:'50%',animation:'float 8s ease-in-out infinite',pointerEvents:'none'}}/>
        <div style={{position:'absolute',width:550,height:550,bottom:-150,left:-120,
          background:'radial-gradient(circle,rgba(0,229,255,.07) 0%,transparent 65%)',
          borderRadius:'50%',animation:'float 10s ease-in-out infinite reverse',pointerEvents:'none'}}/>

        {/* Photo with spinning ring */}
        <div style={{position:'relative',marginBottom:'2rem',animation:'fadeUp .7s .1s both',display:'inline-block'}}>
          <div style={{position:'absolute',inset:-10,borderRadius:'50%',
            background:'conic-gradient(var(--accent),var(--accent2),var(--accent))',
            WebkitMask:'radial-gradient(farthest-side,transparent calc(100% - 2px),#fff calc(100% - 2px))',
            mask:'radial-gradient(farthest-side,transparent calc(100% - 2px),#fff calc(100% - 2px))',
            animation:'spin 6s linear infinite'}}/>
          <div style={{width:140,height:140,borderRadius:'50%',
            background:'linear-gradient(135deg,var(--card),var(--card2))',
            border:'3px solid rgba(0,229,255,.3)',
            boxShadow:'0 0 0 7px rgba(0,229,255,.06),0 0 50px rgba(0,229,255,.18)',
            display:'flex',alignItems:'center',justifyContent:'center',
            fontSize:'3.2rem',position:'relative',zIndex:1}}>👨‍💻</div>
        </div>

        {/* Name */}
        <h1 style={{fontSize:'clamp(3rem,7.5vw,5.5rem)',fontWeight:800,lineHeight:1.04,
          letterSpacing:'-.03em',marginBottom:'.7rem',
          background:'linear-gradient(100deg,#fff 0%,var(--accent) 35%,var(--accent2) 100%)',
          WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',
          animation:'fadeUp .7s .3s both'}}>{p.name || 'Satyam Kumar'}</h1>

        {/* Typing role */}
        <p style={{fontSize:'1.15rem',color:'var(--muted2)',fontWeight:500,marginBottom:'1.3rem',
          display:'flex',alignItems:'center',justifyContent:'center',gap:'1rem',
          animation:'fadeUp .7s .45s both'}}>
          <span style={{width:50,height:1,background:'linear-gradient(90deg,transparent,rgba(255,255,255,.15))',display:'inline-block'}}/>
          <span style={{color:'var(--accent)',fontWeight:700}}>{text}</span>
          <span style={{animation:'blink .75s step-end infinite',color:'var(--accent2)'}}>|</span>
          <span style={{width:50,height:1,background:'linear-gradient(90deg,rgba(255,255,255,.15),transparent)',display:'inline-block'}}/>
        </p>

        {/* Description */}
        <p style={{fontSize:'.95rem',color:'var(--muted2)',lineHeight:1.85,maxWidth:540,
          margin:'0 auto 2rem',animation:'fadeUp .7s .6s both'}}>
          I'm a <strong style={{color:'#eaf0ff'}}>Full Stack Developer</strong> specializing in the{' '}
          <strong style={{color:'#eaf0ff'}}>MERN Stack</strong> — building end-to-end web applications
          from pixel-perfect React UIs to robust Node.js APIs. B.Tech CSE at{' '}
          <strong style={{color:'#eaf0ff'}}>{p.university || 'Lovely Professional University'}</strong>.
        </p>

        {/* Tech pills */}
        <div style={{display:'flex',flexWrap:'wrap',gap:'.5rem',justifyContent:'center',
          marginBottom:'2.5rem',animation:'fadeUp .7s .72s both'}}>
          {(p.pills || ['React','Node.js','MongoDB','JavaScript','C++','MySQL']).map(pill => (
            <span key={pill} style={{fontSize:'.75rem',fontWeight:600,padding:'.38rem 1.05rem',
              borderRadius:100,background:'rgba(124,111,255,.1)',
              border:'1px solid rgba(124,111,255,.22)',color:'#c4bbff'}}>{pill}</span>
          ))}
        </div>

        {/* CTA Buttons */}
        <div style={{display:'flex',gap:'.85rem',justifyContent:'center',flexWrap:'wrap',
          animation:'fadeUp .7s .85s both'}}>
          <a href="#projects" className="btn-primary"
            onClick={e=>{e.preventDefault();document.getElementById('projects')?.scrollIntoView({behavior:'smooth'})}}>
            View My Work
          </a>
          <a href="#resume-section" className="btn-ghost"
            onClick={e=>{e.preventDefault();document.getElementById('resume-section')?.scrollIntoView({behavior:'smooth'})}}>
            Resume
          </a>
          <a href="#contact" className="btn-ghost"
            onClick={e=>{e.preventDefault();document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}}>
            Contact Me
          </a>
        </div>

        {/* Scroll indicator */}
        <div style={{position:'absolute',bottom:'2.5rem',left:'50%',transform:'translateX(-50%)',
          display:'flex',flexDirection:'column',alignItems:'center',gap:'.5rem',
          animation:'fadeUp .7s 1.2s both'}}>
          <span style={{fontFamily:"'Space Mono',monospace",fontSize:'.58rem',color:'var(--muted)',
            letterSpacing:'.15em',textTransform:'uppercase'}}>Scroll</span>
          <div style={{width:1,height:40,background:'linear-gradient(to bottom,rgba(0,229,255,.4),transparent)',
            animation:'scrollLine 1.8s ease-in-out infinite'}}/>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{background:'var(--surface)'}}>
        <div className="sec"><div className="sec-inner">
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'4rem',alignItems:'center'}}>
            <div>
              <div className="abar"/>
              <h2 className="sec-title">About <span className="hl">Me</span></h2>
              <div style={{marginTop:'1.2rem',fontSize:'.95rem',color:'var(--muted2)',lineHeight:1.85}}>
                <p>I'm a <strong style={{color:'#eaf0ff'}}>Full Stack Developer</strong> with hands-on experience building complete web applications — from designing responsive UIs in React to building scalable REST APIs in Node.js and managing databases in MongoDB & MySQL.</p>
                <p style={{marginTop:'1rem'}}>I've independently shipped <strong style={{color:'#eaf0ff'}}>3+ production-grade projects</strong>, solved <strong style={{color:'#eaf0ff'}}>200+ DSA problems</strong> on LeetCode, and completed professional full-stack training.</p>
                <p style={{marginTop:'1rem'}}>My approach: <strong style={{color:'#eaf0ff'}}>understand the problem, build the solution, ship it fast.</strong></p>
              </div>
            </div>
            {/* Stats grid */}
            <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:1,
              background:'var(--border)',border:'1px solid var(--border)',borderRadius:16,overflow:'hidden'}}>
              {(p.stats || [{num:'200+',label:'DSA Problems'},{num:'3',label:'Projects Built'},{num:'7.9',label:'CGPA'},{num:'6',label:'Certifications'}]).map((s,i) => (
                <div key={s.label}
                  onMouseEnter={ev=>ev.currentTarget.style.background='var(--card2)'}
                  onMouseLeave={ev=>ev.currentTarget.style.background='var(--card)'}
                  style={{background:'var(--card)',padding:'1.5rem',textAlign:'center',transition:'background .2s'}}>
                  <div style={{fontSize:'2rem',fontWeight:800,lineHeight:1,
                    background: i%2===1 ? 'linear-gradient(135deg,var(--accent2),var(--accent))' : 'linear-gradient(135deg,var(--accent),var(--accent2))',
                    WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>{s.num}</div>
                  <div style={{fontFamily:"'Space Mono',monospace",fontSize:'.58rem',color:'var(--muted)',
                    textTransform:'uppercase',letterSpacing:'.1em',marginTop:'.4rem'}}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div></div>
      </section>
    </>
  );
}
