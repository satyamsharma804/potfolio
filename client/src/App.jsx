import { useEffect, useState } from 'react';
import Cursor   from './components/Cursor';
import Navbar   from './components/Navbar';
import Hero     from './components/Hero';
import Contact  from './components/Contact';
import Resume   from './components/Resume';
import Footer   from './components/Footer';
import { Skills, Projects, Education, Achievements, Certifications } from './components/Sections';
import { getProfile, getProjects, getSkills, getEducation, getAchievements, getCertifications } from './api';

// ── STATIC FALLBACK DATA — always shown on Vercel when backend is offline ─────
const FALLBACK = {
  profile: {
    name:'Satyam Kumar', role:'Full Stack Developer',
    email:'satyamsharma80490@gmail.com', phone:'+91 9006370443',
    linkedin:'https://www.linkedin.com/in/satyam804',
    github:'https://github.com/satyam804',
    location:'Phagwara, Punjab, India',
    university:'Lovely Professional University', cgpa:'7.9',
    about:"I'm a Full Stack Developer with hands-on experience building complete web applications — from designing responsive UIs in React to building scalable REST APIs in Node.js and managing databases in MongoDB & MySQL.",
    pills:['Java','Python','React','JavaScript','Node.js','MongoDB','C++','MySQL'],
    typingRoles:['Full Stack Developer','MERN Stack Engineer','React.js Developer','Node.js Developer','Problem Solver'],
    stats:[{num:'200+',label:'DSA Problems'},{num:'5+',label:'Projects Built'},{num:'7.9',label:'CGPA'},{num:'15+',label:'Certifications'}],
  },
  skills:[
    { _id:'s1', order:1, icon:'⌨️', title:'Languages',    bars:[{name:'JavaScript',pct:92},{name:'C++',pct:85},{name:'Python',pct:80},{name:'Java',pct:78}] },
    { _id:'s2', order:2, icon:'🎨', title:'Frontend',     bars:[{name:'HTML / CSS',pct:95},{name:'React.js',pct:88},{name:'Tailwind CSS',pct:82},{name:'Chart.js',pct:79}] },
    { _id:'s3', order:3, icon:'⚙️', title:'Backend & DB', bars:[{name:'Node.js',pct:88},{name:'Express.js',pct:85},{name:'MongoDB',pct:83},{name:'MySQL / PHP',pct:79}] },
    { _id:'s4', order:4, icon:'🤝', title:'Soft Skills',  tags:['Problem-Solving','Team Player','Quick Learner','Adaptability','Communication','Initiative'] },
  ],
  projects:[
    { _id:'p1', emoji:'🗺️', name:'Swadeshi Travel & Tourism Planner',
      desc:'Full-stack travel planning platform enabling users to create, manage & track tour itineraries. Secure auth, role-based admin access & modular REST APIs — reducing data processing time by 35%.',
      tags:['React','Node.js','MongoDB','Express','REST API'], overlayTags:['Full Stack','MERN','Jan 2026'],
      demo:'https://github.com/satyamsharma804/Swadeshi-for-Atmanirbhar-Bharat---Travel-Tourism', code:'https://github.com/satyamsharma804/Swadeshi-for-Atmanirbhar-Bharat---Travel-Tourism' },
    { _id:'p2', emoji:'📊', name:'Daily Habit Tracker',
      desc:'Productivity web app helping users track daily habits, monitor streaks & visualize progress with real-time data storage and interactive Chart.js dashboards — boosting engagement by 40%.',
      tags:['React','Chart.js','Node.js','MongoDB'], overlayTags:['Full Stack','Data Viz','Aug 2025'],
      demo:'https://github.com/satyamsharma804/Daily-HabitTracker', code:'https://github.com/satyamsharma804/Daily-HabitTracker' },
    { _id:'p3', emoji:'🏥', name:'NashaMukti — De-Addiction Platform',
      desc:'Centralized nationwide platform for managing beneficiary records, admissions & treatment progress with role-based access & secure PHP + MySQL backend — reducing retrieval time by 30%.',
      tags:['HTML/CSS','Tailwind','PHP','MySQL'], overlayTags:['Frontend','PHP','Mar 2025'],
      demo:'https://nashamukti.ct.ws/', code:'https://github.com/satyamsharma804/NashaMukti' },
  ],
  education:[
    { _id:'e1', level:'Current',   inst:'Lovely Professional University', deg:'B.Tech — Computer Science & Engineering', loc:'📍 Phagwara, Punjab', period:'Aug 2023 — Present',  score:'7.9', scoreLbl:'CGPA' },
    { _id:'e2', level:'Class XII', inst:'Kendriya Vidyalaya Sangathan',   deg:'Intermediate — PCM',                      loc:'📍 Patna, Bihar',    period:'Mar 2021 — May 2023', score:'76%', scoreLbl:'Percentage' },
    { _id:'e3', level:'Class X',   inst:'The Bishops Heritage School',    deg:'Matriculation',                           loc:'📍 Patna, Bihar',    period:'Mar 2020 — May 2021', score:'91%', scoreLbl:'Percentage' },
  ],
  achievements:[
    { _id:'a1', icon:'🏆', title:'HackVerse 2024 — Round 2 Qualifier',      desc:'Qualified Round 2 at a 24-hour national-level hackathon. Rapid problem-solving, teamwork & delivery under pressure.', date:'Mar 2024' },
    { _id:'a2', icon:'💻', title:'LeetCode — 200+ Problems Solved',          desc:'Consistently solving DSA across arrays, strings, trees, stacks, queues, linked lists, recursion & dynamic programming.', date:'Nov 2025' },
    { _id:'a3', icon:'🎓', title:'Training — Full Stack at Cipher Schools',  desc:'Completed intensive full-stack training building responsive apps with React.js, Node.js & Express.js.', date:'Jun – Jul 2025' },
    { _id:'a4', icon:'🚀', title:'5+ Full-Stack Projects Shipped',            desc:'Independently designed, developed & deployed 3 complete web applications from idea to live product.', date:'2024 – 2026' },
  ],
  certifications:[
    { _id:'c1', emoji:'🌐', name:'Full Stack Web Development',                org:'Cipher Schools',      date:'Jul 2025', desc:'Building dynamic web apps with React.js, Node.js, Express.js & MongoDB.', bg:'#0a1628', badge:'#0ea5e9' },
    { _id:'c2', emoji:'🔒', name:'Privacy & Security in Online Social Media', org:'NPTEL',               date:'Sep 2024', desc:'Digital privacy, cybersecurity threats, data protection practices.',         bg:'#1a0800', badge:'#f97316' },
    { _id:'c3', emoji:'🌐', name:'Bits & Bytes of Computer Networking',       org:'Coursera',            date:'Sep 2024', desc:'TCP/IP, DNS, DHCP, network layers, protocols & troubleshooting.',           bg:'#000d2e', badge:'#0056d2' },
    { _id:'c4', emoji:'🐍', name:'Python Towards AI/ML',                      org:'CSE Pathshala',       date:'Mar 2024', desc:'Python fundamentals with AI/ML concepts, data handling & machine learning.', bg:'#100020', badge:'#7c3aed' },
    { _id:'c5', emoji:'🤖', name:'ChatGPT-4 Prompt Engineering & LLM',        org:'Infosys Springboard', date:'Aug 2025', desc:'Mastered prompt engineering for ChatGPT-4, Generative AI & LLMs.',          bg:'#001530', badge:'#007cc2' },
    { _id:'c6', emoji:'🔧', name:'Git and GitHub',                             org:'CipherSchools',       date:'Jul 2025', desc:'Git version control & GitHub workflows — branching, merging, pull requests.', bg:'#1a1200', badge:'#f59e0b' },
  ],
};

export default function App() {
  // ✅ Start with FALLBACK — page loads instantly with data on Vercel
  const [data, setData]       = useState(FALLBACK);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [profile, projects, skills, education, achievements, certifications] = await Promise.all([
          getProfile(), getProjects(), getSkills(), getEducation(), getAchievements(), getCertifications()
        ]);

        // ✅ Only replace fallback if backend returned VALID arrays with real data
        const hasLiveData =
          profile?.data &&
          Array.isArray(projects?.data)       && projects.data.length       > 0 &&
          Array.isArray(skills?.data)         && skills.data.length         > 0 &&
          Array.isArray(education?.data)      && education.data.length      > 0 &&
          Array.isArray(achievements?.data)   && achievements.data.length   > 0 &&
          Array.isArray(certifications?.data) && certifications.data.length > 0;

        if (hasLiveData) {
          setData({
            profile:        profile.data,
            projects:       projects.data,
            skills:         skills.data,
            education:      education.data,
            achievements:   achievements.data,
            certifications: certifications.data,
          });
          console.log('✅ Loaded from MongoDB');
        } else {
          // ✅ Backend returned null/empty — keep FALLBACK (Vercel safe)
          console.log('⚠️ Backend offline or empty — using static fallback data');
        }
      } catch (err) {
        // ✅ Any network error — keep FALLBACK silently
        console.log('⚠️ Backend unreachable — using static fallback data');
      }
    };
    fetchAll();
  }, []);

  useEffect(() => {
    const fn = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      <Cursor />
      <Navbar />

      {/* Scroll to top */}
      <button
        onClick={() => window.scrollTo({ top:0, behavior:'smooth' })}
        style={{
          position:'fixed', bottom:'2rem', right:'2rem',
          width:44, height:44,
          background:'linear-gradient(135deg,var(--accent2),var(--accent))',
          border:'none', borderRadius:12, zIndex:500,
          color:'#fff', fontSize:'1.1rem',
          opacity: showTop ? 1 : 0,
          transform: showTop ? 'translateY(0)' : 'translateY(20px)',
          transition:'opacity .3s,transform .3s',
          boxShadow:'0 4px 20px rgba(124,111,255,.35)',
        }}>↑</button>

      <Hero           profile={data.profile} />
      <Resume
        profile={data.profile}
        projects={data.projects}
        education={data.education}
        certifications={data.certifications}
      />
      <Skills         skills={data.skills} />
      <Projects       projects={data.projects} />
      <Certifications certifications={data.certifications} />
      <Achievements   achievements={data.achievements} />
      <Education      education={data.education} />
      <Contact  profile={data.profile} />
      <Footer />
    </>
  );
}