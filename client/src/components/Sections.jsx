import { useEffect, useRef, useState } from 'react';

/* ════════════════════════════════════════
   SKILLS
════════════════════════════════════════ */
function SkillBar({ name, pct, animate }) {
  return (
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'.5rem'}}>
        <span style={{fontSize:'.85rem',fontWeight:600,color:'#eaf0ff'}}>{name}</span>
        <span style={{fontFamily:"'Space Mono',monospace",fontSize:'.7rem',color:'#00e5ff',fontWeight:700,
          background:'rgba(0,229,255,.12)',border:'1px solid rgba(0,229,255,.3)',
          padding:'.18rem .65rem',borderRadius:5,minWidth:46,textAlign:'center'}}>{pct}%</span>
      </div>
      <div style={{height:9,background:'rgba(255,255,255,.09)',borderRadius:8,overflow:'hidden',
        border:'1px solid rgba(255,255,255,.07)',position:'relative'}}>
        <div style={{
          position:'absolute',left:0,top:0,bottom:0,
          width: animate ? pct+'%' : '0%',
          background:'linear-gradient(90deg,#00e5ff,#7c6fff)',
          borderRadius:8,
          transition:'width 1.5s cubic-bezier(.4,0,.2,1)',
          boxShadow:'0 0 12px rgba(0,229,255,.6)',
        }}/>
      </div>
    </div>
  );
}

function SkillCard({ card }) {
  const ref = useRef(null);
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setAnimate(true); obs.disconnect(); }
    }, { threshold:0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref}
      onMouseMove={e => {
        const r=ref.current.getBoundingClientRect();
        ref.current.style.transform=`perspective(900px) rotateX(${((e.clientY-r.top-r.height/2)/r.height)*6}deg) rotateY(${((e.clientX-r.left-r.width/2)/r.width)*-6}deg) scale(1.02)`;
      }}
      onMouseLeave={() => { ref.current.style.transform='none'; }}
      style={{background:'var(--card)',border:'1px solid var(--border)',borderRadius:18,
        padding:'1.8rem',position:'relative',overflow:'hidden',transition:'border-color .3s'}}>
      <div style={{position:'absolute',top:0,left:0,right:0,height:2,background:'linear-gradient(90deg,#00e5ff,#7c6fff)'}}/>
      <div style={{display:'flex',alignItems:'center',gap:'.75rem',marginBottom:'1.4rem',paddingBottom:'1rem',borderBottom:'1px solid rgba(255,255,255,.06)'}}>
        <div style={{width:38,height:38,background:'rgba(0,229,255,.08)',border:'1px solid rgba(0,229,255,.15)',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.1rem',flexShrink:0}}>{card.icon}</div>
        <span style={{fontWeight:700,fontSize:'.95rem',color:'#eaf0ff'}}>{card.title}</span>
      </div>
      {Array.isArray(card.bars) && card.bars.length > 0 ? (
        <div style={{display:'flex',flexDirection:'column',gap:'1.1rem'}}>
          {card.bars.map(b => <SkillBar key={b.name} name={b.name} pct={b.pct} animate={animate}/>)}
        </div>
      ) : (
        <div style={{display:'flex',flexWrap:'wrap',gap:'.5rem',paddingTop:'.4rem'}}>
          {(Array.isArray(card.tags) ? card.tags : []).map(t => (
            <span key={t} style={{fontFamily:"'Space Mono',monospace",fontSize:'.62rem',padding:'.35rem .85rem',
              background:'rgba(124,111,255,.09)',border:'1px solid rgba(124,111,255,.18)',color:'#b0a5ff',borderRadius:6}}>{t}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export function Skills({ skills = [] }) {
  return (
    <section id="skills" style={{background:'var(--bg)'}}>
      <div className="sec"><div className="sec-inner">
        <div className="sec-hd">
          <div className="abar"/>
          <h2 className="sec-title">Technical <span className="hl">Arsenal</span></h2>
          <p className="sec-sub">Languages, frameworks, tools & soft skills I use to build things.</p>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:'1.4rem'}}>
          {(Array.isArray(skills) ? skills : []).map((c,i) => (
            <SkillCard key={c._id||i} card={c}/>
          ))}
        </div>
      </div></div>
    </section>
  );
}

/* ════════════════════════════════════════
   PROJECTS
════════════════════════════════════════ */
function ProjCard({ p }) {
  const ref = useRef(null);
  return (
    <div ref={ref}
      onMouseMove={e => {
        const r=ref.current.getBoundingClientRect();
        ref.current.style.transform=`perspective(900px) rotateX(${((e.clientY-r.top-r.height/2)/r.height)*5}deg) rotateY(${((e.clientX-r.left-r.width/2)/r.width)*-5}deg) scale(1.02)`;
        ref.current.style.borderColor='rgba(0,229,255,.3)';
        ref.current.style.boxShadow='0 20px 60px rgba(0,0,0,.5)';
      }}
      onMouseLeave={() => { ref.current.style.transform='none'; ref.current.style.borderColor=''; ref.current.style.boxShadow=''; }}
      style={{background:'var(--card)',border:'1px solid var(--border)',borderRadius:18,overflow:'hidden',
        display:'flex',flexDirection:'column',transition:'border-color .35s,box-shadow .35s',position:'relative'}}>
      {/* Preview */}
      <div style={{position:'relative',height:200,overflow:'hidden',background:'linear-gradient(135deg,#0c1628,#111f3a)',flexShrink:0}}>
        <div style={{width:'100%',height:'100%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'4.5rem',position:'relative',overflow:'hidden'}}>
          <div style={{position:'absolute',inset:0,background:'linear-gradient(135deg,rgba(0,229,255,.04),rgba(124,111,255,.06))',animation:'previewPulse 4s ease-in-out infinite'}}/>
          <span style={{position:'relative',zIndex:1}}>{p.emoji}</span>
        </div>
        <div style={{position:'absolute',bottom:'.9rem',left:'.9rem',display:'flex',gap:'.45rem',flexWrap:'wrap',zIndex:2}}>
          {(Array.isArray(p.overlayTags) ? p.overlayTags : []).map(t => (
            <span key={t} style={{fontFamily:"'Space Mono',monospace",fontSize:'.6rem',fontWeight:700,
              padding:'.28rem .75rem',borderRadius:5,background:'rgba(8,14,28,.88)',
              border:'1px solid rgba(255,255,255,.1)',color:'#eaf0ff',backdropFilter:'blur(8px)'}}>{t}</span>
          ))}
        </div>
      </div>
      {/* Body */}
      <div style={{padding:'1.5rem',display:'flex',flexDirection:'column',gap:'.75rem',flex:1}}>
        <div style={{fontSize:'1.08rem',fontWeight:800,color:'#eaf0ff',lineHeight:1.3}}>{p.name}</div>
        <div style={{fontSize:'.83rem',color:'var(--muted2)',lineHeight:1.78,flex:1}}>{p.desc}</div>
        <div style={{display:'flex',flexWrap:'wrap',gap:'.4rem'}}>
          {(Array.isArray(p.tags) ? p.tags : []).map(t => (
            <span key={t} style={{fontFamily:"'Space Mono',monospace",fontSize:'.6rem',padding:'.27rem .68rem',
              background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.09)',color:'var(--muted2)',borderRadius:5}}>{t}</span>
          ))}
        </div>
        <div style={{display:'flex',gap:'.7rem',paddingTop:'.65rem',borderTop:'1px solid var(--border)'}}>
          <a href={p.demo} target="_blank" rel="noreferrer"
            style={{flex:1,padding:'.65rem 1rem',background:'linear-gradient(135deg,var(--accent2),var(--accent))',
              color:'#fff',fontFamily:"'Poppins',sans-serif",fontSize:'.78rem',fontWeight:700,
              textDecoration:'none',borderRadius:8,textAlign:'center',transition:'all .2s',
              boxShadow:'0 2px 12px rgba(124,111,255,.3)'}}>🚀 Live Demo</a>
          <a href={p.code} target="_blank" rel="noreferrer"
            style={{flex:1,padding:'.65rem 1rem',background:'rgba(255,255,255,.04)',color:'#eaf0ff',fontFamily:"'Poppins',sans-serif",fontSize:'.78rem',
              fontWeight:700,textDecoration:'none',borderRadius:8,textAlign:'center',border:'1px solid rgba(255,255,255,.12)',transition:'all .2s',
              display:'flex',alignItems:'center',justifyContent:'center',gap:'.4rem'
            }}>
            {/* GitHub SVG */}
            <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 
              6.53 5.47 7.59.4.07.55-.17.55-.38 
              0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94
              -.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52
              -.01-.53.63-.01 1.08.58 1.23.82.72 1.21
              1.87.87 2.33.66.07-.52.28-.87.51-1.07
              -1.78-.2-3.64-.89-3.64-3.95 
              0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 
              0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 2-.27 
              c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 
              2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 
              1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 
              1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 
              8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
            </svg>
            Source Code
          </a>
        </div>
      </div>
    </div>
  );
}

export function Projects({ projects = [] }) {
  return (
    <section id="projects" style={{background:'var(--surface)'}}>
      <div className="sec"><div className="sec-inner">
        <div className="sec-hd">
          <div className="abar"/>
          <h2 className="sec-title">Featured <span className="hl">Projects</span></h2>
          <p className="sec-sub">Full-stack applications built from scratch — real problems, real solutions.</p>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(340px,1fr))',gap:'1.8rem'}}>
          {(Array.isArray(projects) ? projects : []).map((p,i) => (
            <ProjCard key={p._id||i} p={p}/>
          ))}
        </div>
      </div></div>
    </section>
  );
}

/* ════════════════════════════════════════
   EDUCATION
════════════════════════════════════════ */
export function Education({ education = [] }) {
  return (
    <section id="education" style={{background:'var(--bg)'}}>
      <div className="sec"><div className="sec-inner">
        <div className="sec-hd">
          <div className="abar"/>
          <h2 className="sec-title">Academic <span className="hl">Background</span></h2>
          <p className="sec-sub">My educational journey across institutions.</p>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:'1.1rem'}}>
          {(Array.isArray(education) ? education : []).map((e,i) => (
            <div key={e._id||i}
              onMouseEnter={ev => { ev.currentTarget.style.transform='translateX(6px)'; ev.currentTarget.style.borderColor='rgba(0,229,255,.25)'; }}
              onMouseLeave={ev => { ev.currentTarget.style.transform=''; ev.currentTarget.style.borderColor=''; }}
              style={{background:'var(--card)',border:'1px solid var(--border)',borderRadius:18,
                padding:'1.8rem 2rem',display:'flex',justifyContent:'space-between',
                alignItems:'center',gap:'2rem',position:'relative',overflow:'hidden',
                transition:'all .3s'}}>
              <div style={{position:'absolute',left:0,top:0,bottom:0,width:3,
                background:'linear-gradient(to bottom,var(--accent),var(--accent2))',borderRadius:'0 2px 2px 0'}}/>
              <div style={{paddingLeft:'.5rem'}}>
                <span style={{fontFamily:"'Space Mono',monospace",fontSize:'.58rem',color:'var(--accent)',
                  background:'rgba(0,229,255,.07)',border:'1px solid rgba(0,229,255,.15)',
                  padding:'.22rem .72rem',borderRadius:5,marginBottom:'.6rem',
                  letterSpacing:'.08em',textTransform:'uppercase',display:'inline-block'}}>{e.level}</span>
                <div style={{fontSize:'1.05rem',fontWeight:800,marginBottom:'.28rem',marginTop:'.4rem'}}>{e.inst}</div>
                <div style={{fontSize:'.87rem',color:'var(--muted2)',marginBottom:'.3rem'}}>{e.deg}</div>
                <div style={{fontSize:'.78rem',color:'var(--muted)'}}>{e.loc}</div>
              </div>
              <div style={{textAlign:'right',flexShrink:0}}>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:'.63rem',color:'var(--accent)',marginBottom:'.45rem'}}>{e.period}</div>
                <div style={{fontSize:'2rem',fontWeight:800,lineHeight:1,
                  background:'linear-gradient(135deg,var(--accent),var(--accent2))',
                  WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>{e.score}</div>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:'.56rem',color:'var(--muted)',
                  textTransform:'uppercase',letterSpacing:'.08em'}}>{e.scoreLbl}</div>
              </div>
            </div>
          ))}
        </div>
      </div></div>
    </section>
  );
}

/* ════════════════════════════════════════
   ACHIEVEMENTS
════════════════════════════════════════ */
export function Achievements({ achievements = [] }) {
  return (
    <section id="achievements" style={{background:'var(--surface)'}}>
      <div className="sec"><div className="sec-inner">
        <div className="sec-hd">
          <div className="abar"/>
          <h2 className="sec-title">Achievements & <span className="hl">Recognition</span></h2>
          <p className="sec-sub">Milestones, hackathons, training & standout moments.</p>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:'1.4rem'}}>
          {(Array.isArray(achievements) ? achievements : []).map((a,i) => (
            <div key={a._id||i}
              onMouseEnter={ev => { ev.currentTarget.style.transform='translateY(-5px)'; ev.currentTarget.style.borderColor='rgba(0,229,255,.25)'; ev.currentTarget.style.boxShadow='0 20px 40px rgba(0,0,0,.4)'; }}
              onMouseLeave={ev => { ev.currentTarget.style.transform=''; ev.currentTarget.style.borderColor=''; ev.currentTarget.style.boxShadow=''; }}
              style={{background:'var(--card)',border:'1px solid var(--border)',borderRadius:18,
                padding:'1.8rem',display:'flex',gap:'1.1rem',alignItems:'flex-start',
                transition:'all .3s',position:'relative',overflow:'hidden'}}>
              <div style={{position:'absolute',top:0,left:0,right:0,height:2,
                background:'linear-gradient(90deg,var(--accent),var(--accent2))'}}/>
              <div style={{width:48,height:48,flexShrink:0,
                background: i%2===1 ? 'rgba(124,111,255,.08)':'rgba(0,229,255,.07)',
                border: i%2===1 ? '1px solid rgba(124,111,255,.18)':'1px solid rgba(0,229,255,.13)',
                borderRadius:13,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.35rem'}}>{a.icon}</div>
              <div>
                <div style={{fontSize:'.93rem',fontWeight:800,lineHeight:1.3,marginBottom:'.42rem'}}>{a.title}</div>
                <div style={{fontSize:'.8rem',color:'var(--muted2)',lineHeight:1.68}}>{a.desc}</div>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:'.6rem',color:'var(--accent)',
                  marginTop:'.55rem',display:'inline-block'}}>{a.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div></div>
    </section>
  );
}

/* ════════════════════════════════════════
   CERTIFICATIONS
════════════════════════════════════════ */
export function Certifications({ certifications = [] }) {
  return (
    <section id="certificates" style={{background:'var(--bg)'}}>
      <div className="sec"><div className="sec-inner">
        <div className="sec-hd">
          <div className="abar"/>
          <h2 className="sec-title">Certifications & <span className="hl">Learning</span></h2>
          <p className="sec-sub">Professional credentials validating my technical expertise.</p>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(278px,1fr))',gap:'1.6rem'}}>
          {(Array.isArray(certifications) ? certifications : []).map((c,i) => (
            <div key={c._id||i}
              onMouseEnter={ev => { ev.currentTarget.style.transform='translateY(-6px)'; ev.currentTarget.style.borderColor='rgba(124,111,255,.3)'; ev.currentTarget.style.boxShadow='0 20px 50px rgba(0,0,0,.5)'; }}
              onMouseLeave={ev => { ev.currentTarget.style.transform=''; ev.currentTarget.style.borderColor=''; ev.currentTarget.style.boxShadow=''; }}
              style={{background:'var(--card)',border:'1px solid var(--border)',borderRadius:18,
                overflow:'hidden',transition:'all .35s',display:'flex',flexDirection:'column'}}>
              {/* Preview */}
              <div style={{position:'relative',height:175,overflow:'hidden',flexShrink:0,
                background:`linear-gradient(135deg,${c.bg||'#0c1628'},#101e38)`,
                display:'flex',flexDirection:'column',alignItems:'center',
                justifyContent:'center',gap:'.45rem',padding:'1.2rem'}}>
                <div style={{fontSize:'2.4rem',marginBottom:'.2rem'}}>{c.emoji}</div>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:'.6rem',color:'rgba(255,255,255,.4)'}}>Satyam Kumar</div>
                <div style={{fontSize:'.8rem',fontWeight:700,color:'#eaf0ff',textAlign:'center',lineHeight:1.35,maxWidth:200}}>{c.name}</div>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:'.6rem',color:'var(--accent2)'}}>{c.org}</div>
                <div style={{position:'absolute',top:'.75rem',left:'.75rem',fontFamily:"'Poppins',sans-serif",
                  fontSize:'.6rem',fontWeight:700,color:'#fff',padding:'.22rem .72rem',
                  borderRadius:5,background:c.badge||'#7c6fff'}}>{c.org}</div>
              </div>
              {/* Info */}
              <div style={{padding:'1.3rem 1.5rem',display:'flex',flexDirection:'column',gap:'.5rem',flex:1}}>
                <div style={{fontSize:'.92rem',fontWeight:700,lineHeight:1.35,color:'#eaf0ff'}}>{c.name}</div>
                <div style={{fontSize:'.78rem',color:'var(--muted2)',lineHeight:1.72,flex:1}}>{c.desc}</div>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',
                  paddingTop:'.65rem',borderTop:'1px solid var(--border)'}}>
                  <span style={{fontFamily:"'Space Mono',monospace",fontSize:'.62rem',color:'var(--accent2)'}}>{c.org}</span>
                  <span style={{fontFamily:"'Space Mono',monospace",fontSize:'.62rem',color:'var(--accent)'}}>{c.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div></div>
    </section>
  );
}