export default function Resume({ profile = {}, projects = [], education = [], certifications = [] }) {
  const safeProjects       = Array.isArray(projects)       ? projects       : [];
  const safeEducation      = Array.isArray(education)      ? education      : [];
  const safeCertifications = Array.isArray(certifications) ? certifications : [];

  const p = profile || {};

  return (
    <section id="resume-section" style={{ background: 'var(--bg)', padding: '6rem 0' }}>
      <div className="sec"><div className="sec-inner">

        {/* ── Section Header ── */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{
            fontSize: 'clamp(2.2rem,5vw,3.8rem)',
            fontWeight: 800,
            letterSpacing: '-.03em',
            color: '#eaf0ff',
            lineHeight: 1.1,
          }}>
            My{' '}
            <span style={{
              background: 'linear-gradient(110deg,var(--accent),var(--accent2))',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>Resume</span>.
          </h2>
          <p style={{
            marginTop: '.9rem', fontSize: '.95rem', color: 'var(--muted2)',
            maxWidth: 480, margin: '.9rem auto 0', lineHeight: 1.7,
          }}>
            A quick snapshot of my education, skills, and projects. Download for the full details.
          </p>
        </div>

        {/* ── Main 2-col Layout ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.4fr',
          gap: '3rem',
          alignItems: 'center',
          maxWidth: 1000,
          margin: '0 auto',
        }}>

          {/* ══ LEFT — Profile Card ══ */}
          <div style={{
            background: 'linear-gradient(160deg,#0d1b35,#0a1220)',
            border: '1px solid rgba(0,229,255,.12)',
            borderRadius: 24,
            padding: '2.8rem 2.2rem',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 30px 80px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.05)',
          }}>
            {/* Glows */}
            <div style={{ position:'absolute',top:-60,right:-60,width:200,height:200,background:'radial-gradient(circle,rgba(0,229,255,.08),transparent 70%)',borderRadius:'50%',pointerEvents:'none' }}/>
            <div style={{ position:'absolute',bottom:-40,left:-40,width:160,height:160,background:'radial-gradient(circle,rgba(124,111,255,.07),transparent 70%)',borderRadius:'50%',pointerEvents:'none' }}/>

            {/* Resume icon */}
            <div style={{
              width: 72, height: 72,
              background: 'linear-gradient(135deg,rgba(0,229,255,.12),rgba(124,111,255,.1))',
              border: '1px solid rgba(0,229,255,.2)',
              borderRadius: 20,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '2rem', marginBottom: '1.8rem', position: 'relative',
            }}>
              📄
              <span style={{
                position: 'absolute', bottom: 6, right: 6,
                width: 10, height: 10,
                background: 'var(--accent)', borderRadius: '50%',
                boxShadow: '0 0 8px var(--accent)',
              }}/>
            </div>

            {/* Name + Role */}
            <div style={{ fontSize: '1.55rem', fontWeight: 800, color: '#eaf0ff', letterSpacing: '-.02em', marginBottom: '.3rem' }}>
              {p.name || 'Satyam Kumar'}
            </div>
            <div style={{ fontSize: '.83rem', color: 'var(--muted2)', marginBottom: '1.8rem' }}>
              {p.role || 'Full Stack Developer (Student)'}
            </div>

            {/* Divider */}
            <div style={{ height: 1, background: 'linear-gradient(90deg,rgba(0,229,255,.2),rgba(124,111,255,.15),transparent)', marginBottom: '1.8rem' }}/>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1rem', textAlign: 'center' }}>
              {[
                { num: `${safeProjects.length > 0 ? safeProjects.length : 3}+`, label: 'PROJECTS' },
                { num: '200+', label: 'PROBLEMS' },
                { num: p.cgpa || '7.9',  label: 'CGPA' },
              ].map((s, i) => (
                <div key={s.label}>
                  <div style={{
                    fontSize: '1.5rem', fontWeight: 800, lineHeight: 1,
                    background: i === 0
                      ? 'linear-gradient(135deg,#00e5ff,#7c6fff)'
                      : i === 1
                        ? 'linear-gradient(135deg,#7c6fff,#00e5ff)'
                        : 'linear-gradient(135deg,#00e5ff,#7c6fff)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                  }}>{s.num}</div>
                  <div style={{
                    fontFamily: "'Space Mono',monospace", fontSize: '.52rem',
                    color: 'var(--muted)', textTransform: 'uppercase',
                    letterSpacing: '.12em', marginTop: '.35rem',
                  }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ══ RIGHT — Info Cards + Buttons ══ */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>

            {/* 2x2 Info Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {[
                { icon: '💼', text: '</>', label: 'EXPERIENCE',     value: 'Training & Projects',                                            bg: 'rgba(0,229,255,.05)',    border: 'rgba(0,229,255,.13)',    iconBg: 'rgba(0,229,255,.08)',    isMono: false },
                { icon: '🎓', text: '',   label: 'EDUCATION',       value: safeEducation[0]?.deg?.split('—')[0]?.trim() || 'B.Tech CSE',     bg: 'rgba(124,111,255,.05)',  border: 'rgba(124,111,255,.15)',  iconBg: 'rgba(124,111,255,.08)', isMono: false },
                { icon: '',   text: '</>', label: 'FOCUS',           value: 'Full Stack (MERN)',                                              bg: 'rgba(0,200,100,.04)',    border: 'rgba(0,200,100,.13)',    iconBg: 'rgba(0,200,100,.08)',    iconColor: '#00c864', isMono: true },
                { icon: '🏆', text: '',   label: 'PROBLEMS SOLVED', value: '200+ on LeetCode',                                              bg: 'rgba(245,158,11,.04)',   border: 'rgba(245,158,11,.15)',   iconBg: 'rgba(245,158,11,.09)',   iconColor: '#f59e0b', isMono: false },
              ].map((card) => (
                <div key={card.label}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,.35)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
                  style={{
                    background: `linear-gradient(135deg,${card.bg},transparent)`,
                    border: `1px solid ${card.border}`,
                    borderRadius: 16, padding: '1.3rem 1.4rem',
                    transition: 'all .25s', cursor: 'default',
                  }}>
                  {/* Icon box */}
                  <div style={{
                    width: 34, height: 34,
                    background: card.iconBg, borderRadius: 10,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: card.isMono ? '.7rem' : '1rem',
                    fontFamily: card.isMono ? "'Space Mono',monospace" : 'inherit',
                    fontWeight: 700,
                    color: card.iconColor || 'var(--accent)',
                    marginBottom: '.9rem',
                  }}>
                    {card.isMono ? card.text : card.icon}
                  </div>
                  <div style={{
                    fontFamily: "'Space Mono',monospace", fontSize: '.54rem',
                    color: 'var(--muted)', textTransform: 'uppercase',
                    letterSpacing: '.12em', marginBottom: '.35rem',
                  }}>{card.label}</div>
                  <div style={{ fontSize: '.9rem', fontWeight: 700, color: '#eaf0ff', lineHeight: 1.3 }}>
                    {card.value}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '.4rem' }}>
              <a
                href="https://drive.google.com/uc?export=download&id=1K7odrYgZtWPYmKriXVzzZYs0_Ok2y6Cj&confirm=t"
                download="Satyam_Kumar_Resume.pdf"
                target="_blank" rel="noreferrer"
                onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 14px 36px rgba(124,111,255,.55)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='0 4px 20px rgba(124,111,255,.35)'; }}
                style={{
                  flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.55rem',
                  padding: '1rem 1.5rem',
                  background: 'linear-gradient(135deg,var(--accent2),#5b52ff)',
                  color: '#fff', fontFamily: "'Poppins',sans-serif",
                  fontSize: '.88rem', fontWeight: 700,
                  textDecoration: 'none', borderRadius: 12,
                  boxShadow: '0 4px 20px rgba(124,111,255,.35)',
                  transition: 'all .25s',
                }}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                Download CV
              </a>

              <a
                href="https://drive.google.com/file/d/1K7odrYgZtWPYmKriXVzzZYs0_Ok2y6Cj/view?usp=drive_link"
                target="_blank" rel="noreferrer"
                onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.background='rgba(255,255,255,.07)'; e.currentTarget.style.borderColor='rgba(255,255,255,.28)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform=''; e.currentTarget.style.background='rgba(255,255,255,.04)'; e.currentTarget.style.borderColor='rgba(255,255,255,.12)'; }}
                style={{
                  flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.55rem',
                  padding: '1rem 1.5rem',
                  background: 'rgba(255,255,255,.04)',
                  color: '#eaf0ff', fontFamily: "'Poppins',sans-serif",
                  fontSize: '.88rem', fontWeight: 700,
                  textDecoration: 'none', borderRadius: 12,
                  border: '1px solid rgba(255,255,255,.12)',
                  transition: 'all .25s',
                }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                  <polyline points="15 3 21 3 21 9"/>
                  <line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
                View Online
              </a>
            </div>

            {/* Last updated note */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '.45rem',
              fontFamily: "'Space Mono',monospace",
              fontSize: '.58rem', color: 'var(--muted)',
            }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: .45, flexShrink: 0 }}>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8" fill="none" stroke="white" strokeWidth="2"/>
              </svg>
              Last updated: March 2026 · PDF format
            </div>
          </div>
        </div>

      </div></div>
    </section>
  );
}