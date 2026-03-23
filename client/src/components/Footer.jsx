const NAV = ['Home','Skills','Projects','Education','Achievements','Certifications','Resume','Contact'];
const IDS = ['hero','skills','projects','education','achievements','certificates','resume-section','contact'];

export default function Footer() {
  return (
    <footer style={{textAlign:'center',padding:'3rem 2rem 2.5rem',position:'relative',zIndex:1,background:'var(--bg)'}}>
      <div style={{width:'100%',height:1,background:'linear-gradient(90deg,transparent,rgba(0,229,255,.2),rgba(124,111,255,.2),transparent)',marginBottom:'2.5rem'}}/>
      <div style={{fontFamily:"'Space Mono',monospace",fontSize:'1.2rem',fontWeight:700,
        background:'linear-gradient(135deg,var(--accent),var(--accent2))',
        WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',
        backgroundClip:'text',marginBottom:'.8rem'}}>SK_</div>
      <div style={{display:'flex',justifyContent:'center',gap:'2rem',marginBottom:'1.6rem',flexWrap:'wrap'}}>
        {NAV.map((l,i) => (
          <a key={l} onClick={() => document.getElementById(IDS[i])?.scrollIntoView({behavior:'smooth'})}
            style={{fontFamily:"'Poppins',sans-serif",fontSize:'.78rem',color:'var(--muted)',
              textDecoration:'none',fontWeight:500,transition:'color .2s'}}>{l}</a>
        ))}
      </div>
      <div style={{fontFamily:"'Space Mono',monospace",fontSize:'.6rem',color:'var(--muted)'}}>
        Designed & built by <em style={{color:'var(--accent)',fontStyle:'normal'}}>Satyam Kumar</em> · B.Tech CSE · LPU · 2027
      </div>
    </footer>
  );
}
