export default function Resume({ profile={}, projects=[], education=[], certifications=[] }) {
  // Safe array helpers
  const safeEducation      = Array.isArray(education)      ? education      : [];
  const safeProjects       = Array.isArray(projects)       ? projects       : [];
  const safeCertifications = Array.isArray(certifications) ? certifications : [];

  return (
    <section id="resume-section" style={{background:'var(--surface)'}}>
      <div className="sec"><div className="sec-inner">
        <div className="sec-hd">
          <div className="abar"/>
          <h2 className="sec-title">My <span className="hl">Resume</span></h2>
          <p className="sec-sub">Full resume — all experience, skills & education in one place.</p>
        </div>

        <div style={{background:'var(--card)',border:'1px solid var(--border)',borderRadius:22,overflow:'hidden',position:'relative'}}>
          {/* Top gradient bar */}
          <div style={{position:'absolute',top:0,left:0,right:0,height:4,background:'linear-gradient(90deg,var(--accent),var(--accent2))'}}/>

          {/* Header */}
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:'2rem',
            padding:'2.5rem 2.5rem 2rem',
            background:'linear-gradient(135deg,rgba(0,229,255,.03),rgba(124,111,255,.04))',
            flexWrap:'wrap'}}>
            <div>
              <div style={{fontSize:'2.1rem',fontWeight:800,letterSpacing:'-.02em',
                background:'linear-gradient(110deg,var(--accent),var(--accent2))',
                WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',marginBottom:'.4rem'}}>
                {profile.name || 'Satyam Kumar'}
              </div>
              <div style={{fontSize:'.88rem',color:'var(--muted2)',marginBottom:'.9rem'}}>
                Full Stack Developer · B.Tech Computer Science & Engineering
              </div>
              <div style={{display:'flex',flexWrap:'wrap',gap:'.45rem'}}>
                {[
                  `📧 ${profile.email||'satyamsharma80490@gmail.com'}`,
                  `📞 ${profile.phone||'+91 9006370443'}`,
                  '🔗 linkedin.com/in/satyam804',
                  '⌥ github.com/satyam804',
                  `📍 ${profile.location||'Phagwara, Punjab, India'}`,
                ].map(c => (
                  <span key={c} style={{fontFamily:"'Space Mono',monospace",fontSize:'.6rem',color:'var(--muted)',
                    background:'rgba(255,255,255,.04)',padding:'.25rem .72rem',borderRadius:5,
                    border:'1px solid rgba(255,255,255,.06)',display:'inline-flex',alignItems:'center',gap:'.3rem'}}>{c}</span>
                ))}
              </div>
            </div>
            <a href="https://drive.google.com/file/d/1K7odrYgZtWPYmKriXVzzZYs0_Ok2y6Cj/view?usp=drive_link"
              target="_blank" rel="noreferrer"
              style={{flexShrink:0,padding:'.75rem 1.6rem',
                background:'linear-gradient(135deg,var(--accent2),var(--accent))',
                color:'#fff',fontFamily:"'Poppins',sans-serif",fontSize:'.78rem',fontWeight:700,
                textDecoration:'none',borderRadius:10,whiteSpace:'nowrap',
                boxShadow:'0 4px 18px rgba(124,111,255,.35)',transition:'all .25s',
                alignSelf:'flex-start'}}>👁️ View Resume</a>
          </div>

          {/* Divider */}
          <div style={{height:1,background:'linear-gradient(90deg,transparent,var(--border),transparent)',margin:'0 2.5rem'}}/>

          {/* Career Objective */}
          <ResSection label="Career Objective">
            <p style={{fontSize:'.87rem',color:'var(--muted2)',lineHeight:1.85}}>
              Results-driven Full Stack Developer seeking internship / full-time opportunities. Experienced in building end-to-end web applications using the MERN stack — from designing responsive React UIs to developing RESTful Node.js APIs and managing MongoDB & MySQL databases.
            </p>
          </ResSection>

          <div style={{height:1,background:'linear-gradient(90deg,transparent,var(--border),transparent)',margin:'0 2.5rem'}}/>

          {/* Education */}
          <ResSection label="Education">
            <div style={{display:'flex',flexDirection:'column',gap:'.9rem'}}>
              {safeEducation.map((e,i) => (
                <div key={e._id||i} style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',
                  gap:'2rem',padding:'.95rem 1.1rem',background:'rgba(255,255,255,.02)',
                  border:'1px solid rgba(255,255,255,.05)',borderRadius:11}}>
                  <div>
                    <div style={{fontSize:'.93rem',fontWeight:700,marginBottom:'.22rem'}}>{e.inst}</div>
                    <div style={{fontSize:'.81rem',color:'var(--muted2)'}}>{e.deg}</div>
                  </div>
                  <div style={{textAlign:'right',flexShrink:0}}>
                    <div style={{fontSize:'1rem',fontWeight:800,color:'var(--accent)',marginBottom:'.22rem'}}>{e.score}</div>
                    <div style={{fontFamily:"'Space Mono',monospace",fontSize:'.58rem',color:'var(--muted)'}}>{e.period}</div>
                  </div>
                </div>
              ))}
            </div>
          </ResSection>

          <div style={{height:1,background:'linear-gradient(90deg,transparent,var(--border),transparent)',margin:'0 2.5rem'}}/>

          {/* Skills */}
          <ResSection label="Skills">
            <div style={{display:'flex',flexDirection:'column',gap:'.82rem'}}>
              {[
                {cat:'Languages',   items:['C++','JavaScript','Python','Java']},
                {cat:'Frontend',    items:['React.js','HTML/CSS','Tailwind CSS','Chart.js']},
                {cat:'Backend & DB',items:['Node.js','Express.js','MongoDB','MySQL','PHP']},
                {cat:'Tools',       items:['Git','GitHub','Postman','VS Code']},
              ].map(g => (
                <div key={g.cat} style={{display:'flex',alignItems:'center',gap:'1rem',flexWrap:'wrap'}}>
                  <span style={{fontFamily:"'Space Mono',monospace",fontSize:'.62rem',color:'var(--muted)',
                    textTransform:'uppercase',letterSpacing:'.1em',minWidth:100,flexShrink:0}}>{g.cat}</span>
                  <div style={{display:'flex',flexWrap:'wrap',gap:'.4rem'}}>
                    {g.items.map(t => (
                      <span key={t} style={{fontSize:'.76rem',fontWeight:600,padding:'.28rem .75rem',
                        background:'rgba(124,111,255,.07)',border:'1px solid rgba(124,111,255,.15)',
                        color:'var(--accent2)',borderRadius:5}}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ResSection>

          <div style={{height:1,background:'linear-gradient(90deg,transparent,var(--border),transparent)',margin:'0 2.5rem'}}/>

          {/* Projects */}
          <ResSection label="Projects">
            <div style={{display:'flex',flexDirection:'column',gap:'1.2rem'}}>
              {safeProjects.map((p,i) => (
                <div key={p._id||i} style={{padding:'1.2rem 1.3rem',background:'rgba(255,255,255,.02)',
                  border:'1px solid rgba(255,255,255,.05)',borderRadius:11,
                  borderLeft:'3px solid var(--accent2)'}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',
                    gap:'1rem',marginBottom:'.72rem',flexWrap:'wrap'}}>
                    <span style={{fontSize:'.93rem',fontWeight:700}}>{p.name}</span>
                    <span style={{fontFamily:"'Space Mono',monospace",fontSize:'.6rem',color:'var(--accent2)'}}>
                      {Array.isArray(p.overlayTags) && p.overlayTags.length > 0
                        ? p.overlayTags[p.overlayTags.length - 1]
                        : ''}
                    </span>
                  </div>
                  <p style={{fontSize:'.82rem',color:'var(--muted2)',lineHeight:1.72}}>{p.desc}</p>
                </div>
              ))}
            </div>
          </ResSection>

          <div style={{height:1,background:'linear-gradient(90deg,transparent,var(--border),transparent)',margin:'0 2.5rem'}}/>

          {/* Certifications */}
          <ResSection label="Certifications">
            <div style={{display:'flex',flexDirection:'column',gap:'.72rem'}}>
              {safeCertifications.slice(0,4).map((c,i) => (
                <div key={c._id||i} style={{display:'flex',alignItems:'flex-start',gap:'.8rem',fontSize:'.84rem',color:'var(--muted2)'}}>
                  <span style={{width:7,height:7,background:'var(--accent)',borderRadius:'50%',
                    flexShrink:0,marginTop:'.42rem',boxShadow:'0 0 7px var(--accent)',display:'inline-block'}}/>
                  <div>
                    <strong style={{color:'#eaf0ff'}}>{c.name}</strong>
                    <span style={{color:'var(--muted)'}}> — {c.org}</span>
                    <span style={{fontFamily:"'Space Mono',monospace",fontSize:'.6rem',color:'var(--accent)',marginLeft:'.4rem'}}>{c.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </ResSection>
        </div>
      </div></div>
    </section>
  );
}

function ResSection({ label, children }) {
  return (
    <div style={{padding:'1.8rem 2.5rem'}}>
      <div style={{fontFamily:"'Space Mono',monospace",fontSize:'.66rem',color:'var(--accent)',
        textTransform:'uppercase',letterSpacing:'.18em',marginBottom:'1.2rem',
        display:'flex',alignItems:'center',gap:'.7rem'}}>
        {label}
        <span style={{flex:1,height:1,background:'linear-gradient(90deg,rgba(0,229,255,.2),transparent)',display:'block'}}/>
      </div>
      {children}
    </div>
  );
}