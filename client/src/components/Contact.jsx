import { useState } from 'react';
import { sendContact } from '../api';

export default function Contact({ profile = {} }) {
  const [form, setForm]     = useState({ name:'', email:'', subject:'', message:'' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await sendContact(form);
      setStatus('success');
      setForm({ name:'', email:'', subject:'', message:'' });
    } catch {
      setStatus('error');
    }
  };

  const links = [
    { icon:'✉',  label:'Email',    val:'satyamsharma80490@gmail.com', href:'mailto:satyamsharma80490@gmail.com' },
    { icon:'in', label:'LinkedIn', val:'linkedin.com/in/satyam804',    href:'https://www.linkedin.com/in/satyam804' },
    { icon:'⌥',  label:'GitHub',   val:'github.com/satyam804',         href:'https://github.com/satyam804' },
    { icon:'☎',  label:'Phone',    val:'+91 9006370443',               href:'tel:+919006370443' },
  ];

  const inputStyle = {
    width:'100%',padding:'.85rem 1.1rem',
    background:'rgba(255,255,255,.05)',
    border:'1px solid rgba(255,255,255,.1)',
    borderRadius:10,color:'#eaf0ff',
    fontFamily:"'Plus Jakarta Sans',sans-serif",
    fontSize:'.88rem',outline:'none',
    transition:'border-color .2s,box-shadow .2s',
  };
  const focusIn  = e => { e.target.style.borderColor='rgba(124,111,255,.6)'; e.target.style.boxShadow='0 0 0 3px rgba(124,111,255,.12)'; };
  const focusOut = e => { e.target.style.borderColor='rgba(255,255,255,.1)'; e.target.style.boxShadow='none'; };
  const labelStyle = { fontFamily:"'Space Mono',monospace",fontSize:'.62rem',color:'var(--muted2)',textTransform:'uppercase',letterSpacing:'.12em',fontWeight:700,display:'block',marginBottom:'.5rem' };

  return (
    <section id="contact" style={{background:'var(--bg)'}}>
      <div className="sec"><div className="sec-inner">
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'4rem',alignItems:'start'}}>

          {/* Left — info */}
          <div>
            <div className="abar"/>
            <h2 style={{fontSize:'clamp(1.9rem,3.2vw,2.7rem)',fontWeight:800,letterSpacing:'-.02em',marginBottom:'.9rem'}}>
              Let's <span className="hl">Connect</span>
            </h2>
            <p style={{fontSize:'.9rem',color:'var(--muted2)',lineHeight:1.82,marginBottom:'2rem'}}>
              I'm actively looking for internship & full-time opportunities. If you have a role, a project, or just want to talk tech — I'd love to hear from you.
            </p>
            <div style={{display:'flex',flexDirection:'column',gap:'.8rem'}}>
              {links.map(l => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
                  onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(0,229,255,.3)';e.currentTarget.style.transform='translateX(5px)';e.currentTarget.style.background='rgba(0,229,255,.04)';}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor='';e.currentTarget.style.transform='';e.currentTarget.style.background='var(--card)';}}
                  style={{display:'flex',alignItems:'center',gap:'1rem',background:'var(--card)',
                    border:'1px solid var(--border)',borderRadius:14,padding:'1.1rem 1.5rem',
                    textDecoration:'none',transition:'all .25s'}}>
                  <div style={{width:40,height:40,background:'rgba(0,229,255,.08)',
                    border:'1px solid rgba(0,229,255,.13)',borderRadius:10,
                    display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1rem',flexShrink:0}}>{l.icon}</div>
                  <div>
                    <div style={{fontFamily:"'Space Mono',monospace",fontSize:'.56rem',color:'var(--muted)',textTransform:'uppercase',letterSpacing:'.1em'}}>{l.label}</div>
                    <div style={{fontSize:'.83rem',fontWeight:700,color:'#eaf0ff',marginTop:'.1rem'}}>{l.val}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div style={{background:'var(--card)',border:'1px solid var(--border)',borderRadius:20,
            padding:'2rem',position:'relative',overflow:'hidden'}}>
            <div style={{position:'absolute',top:0,left:0,right:0,height:3,
              background:'linear-gradient(90deg,var(--accent2),var(--accent))'}}/>

            <div style={{display:'inline-flex',alignItems:'center',gap:'.55rem',
              background:'rgba(34,197,94,.07)',border:'1px solid rgba(34,197,94,.2)',
              borderRadius:100,padding:'.38rem 1rem',fontFamily:"'Space Mono',monospace",
              fontSize:'.62rem',color:'var(--green)',marginBottom:'1.5rem'}}>
              <span style={{width:6,height:6,background:'var(--green)',borderRadius:'50%',
                animation:'blink 1.5s infinite',boxShadow:'0 0 7px var(--green)',display:'inline-block'}}/>
              Available for Opportunities
            </div>

            <form onSubmit={handleSubmit} style={{display:'flex',flexDirection:'column',gap:'1.2rem'}}>
              {/* Name + Email */}
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem'}}>
                <div>
                  <label style={labelStyle}>Name</label>
                  <input required style={inputStyle} placeholder="Enter Name"
                    value={form.name} onChange={e=>setForm({...form,name:e.target.value})}
                    onFocus={focusIn} onBlur={focusOut}/>
                </div>
                <div>
                  <label style={labelStyle}>Email</label>
                  <input required type="email" style={inputStyle} placeholder="xyz@example.com"
                    value={form.email} onChange={e=>setForm({...form,email:e.target.value})}
                    onFocus={focusIn} onBlur={focusOut}/>
                </div>
              </div>
              {/* Subject */}
              <div>
                <label style={labelStyle}>Subject</label>
                <input required style={inputStyle} placeholder="Job Opportunity at Tech Company"
                  value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}
                  onFocus={focusIn} onBlur={focusOut}/>
              </div>
              {/* Message */}
              <div>
                <label style={labelStyle}>Message</label>
                <textarea required rows={5} style={{...inputStyle,resize:'none',lineHeight:1.6}}
                  placeholder="Tell me about your project or opportunity..."
                  value={form.message} onChange={e=>setForm({...form,message:e.target.value})}
                  onFocus={focusIn} onBlur={focusOut}/>
              </div>

              {/* Status */}
              {status==='success' && (
                <div style={{padding:'.7rem',background:'rgba(34,197,94,.08)',border:'1px solid rgba(34,197,94,.2)',
                  borderRadius:8,color:'var(--green)',fontSize:'.85rem',fontWeight:600,textAlign:'center'}}>
                  ✅ Message sent! I'll reply within 24 hours.
                </div>
              )}
              {status==='error' && (
                <div style={{padding:'.7rem',background:'rgba(255,95,135,.08)',border:'1px solid rgba(255,95,135,.2)',
                  borderRadius:8,color:'#ff5f87',fontSize:'.85rem',fontWeight:600,textAlign:'center'}}>
                  ❌ Could not send. Email me at satyamsharma80490@gmail.com
                </div>
              )}

              {/* Submit */}
              <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end',gap:'.4rem'}}>
                <button type="submit" disabled={status==='sending'}
                  style={{padding:'.85rem 2rem',background:'linear-gradient(135deg,var(--accent2),#5b52ff)',
                    color:'#fff',fontFamily:"'Poppins',sans-serif",fontSize:'.9rem',fontWeight:700,
                    border:'none',borderRadius:10,transition:'all .25s',
                    boxShadow:'0 4px 20px rgba(124,111,255,.4)',
                    display:'flex',alignItems:'center',gap:'.5rem',
                    opacity:status==='sending' ? .6 : 1}}>
                  {status==='sending' ? 'Sending...' : 'Send Message'}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
                <span style={{fontFamily:"'Space Mono',monospace",fontSize:'.6rem',color:'var(--muted)'}}>Usually replies within 24 hours</span>
              </div>
            </form>
          </div>

        </div>
      </div></div>
    </section>
  );
}
