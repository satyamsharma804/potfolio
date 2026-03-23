const Project = require('./models/Project');
const { Skill, Education, Achievement, Certification, Profile } = require('./models/index');

async function seed() {
  // Only seed if DB is empty
  const count = await Profile.countDocuments();
  if (count > 0) return console.log('📦 DB already seeded');

  console.log('🌱 Seeding database...');

  await Profile.create({
    name: 'Satyam Kumar',
    role: 'Full Stack Developer',
    email: 'satyamsharma80490@gmail.com',
    phone: '+91 9006370443',
    linkedin: 'https://www.linkedin.com/in/satyam804',
    github: 'https://github.com/satyam804',
    location: 'Phagwara, Punjab, India',
    university: 'Lovely Professional University',
    cgpa: '7.9',
    about: "I'm a Full Stack Developer with hands-on experience building complete web applications — from designing responsive UIs in React to building scalable REST APIs in Node.js and managing databases in MongoDB & MySQL.",
    pills: ['Java', 'Python', 'React', 'JavaScript', 'Node.js', 'MongoDB', 'C++', 'MySQL'],
    typingRoles: ['Full Stack Developer', 'MERN Stack Engineer', 'React.js Developer', 'Node.js Developer', 'Problem Solver'],
    stats: [
      { num: '200+', label: 'DSA Problems' },
      { num: '3',    label: 'Projects Built' },
      { num: '7.9',  label: 'CGPA' },
      { num: '6',    label: 'Certifications' },
    ],
  });

  await Project.insertMany([
    { emoji:'🗺️', order:1, name:'Swadeshi Travel & Tourism Planner',
      desc:'Full-stack travel planning platform enabling users to create, manage & track tour itineraries. Secure auth, role-based admin access & modular REST APIs — reducing data processing time by 35%.',
      tags:['React','Node.js','MongoDB','Express','REST API'],
      overlayTags:['Full Stack','MERN','Jan 2026'], demo:'#', code:'https://github.com/satyam804' },
    { emoji:'📊', order:2, name:'Daily Habit Tracker',
      desc:'Productivity web app helping users track daily habits, monitor streaks & visualize progress with real-time data storage and interactive Chart.js dashboards — boosting engagement by 40%.',
      tags:['React','Chart.js','Node.js','MongoDB'],
      overlayTags:['Full Stack','Data Viz','Aug 2025'], demo:'#', code:'https://github.com/satyam804' },
    { emoji:'🏥', order:3, name:'NashaMukti — De-Addiction Platform',
      desc:'Centralized nationwide platform for managing beneficiary records, admissions & treatment progress with role-based access & secure PHP + MySQL backend — reducing retrieval time by 30%.',
      tags:['HTML/CSS','Tailwind','PHP','MySQL'],
      overlayTags:['Frontend','PHP','Mar 2025'], demo:'https://nashamukti.ct.ws/', code:'https://github.com/satyam804' },
  ]);

  await Skill.insertMany([
    { order:1, icon:'⌨️', title:'Languages',    bars:[{name:'JavaScript',pct:92},{name:'C++',pct:85},{name:'Python',pct:80},{name:'Java',pct:78}] },
    { order:2, icon:'🎨', title:'Frontend',     bars:[{name:'HTML / CSS',pct:95},{name:'React.js',pct:88},{name:'Tailwind CSS',pct:82},{name:'Chart.js',pct:79}] },
    { order:3, icon:'⚙️', title:'Backend & DB', bars:[{name:'Node.js',pct:88},{name:'Express.js',pct:85},{name:'MongoDB',pct:83},{name:'MySQL / PHP',pct:79}] },
    { order:4, icon:'🤝', title:'Soft Skills', tags:['Problem-Solving','Team Player','Quick Learner','Adaptability','Communication','Initiative'] },
  ]);

  await Education.insertMany([
    { order:1, level:'Current', inst:'Lovely Professional University', deg:'B.Tech — Computer Science & Engineering', loc:'📍 Phagwara, Punjab', period:'Aug 2023 — Present', score:'7.9', scoreLbl:'CGPA' },
    { order:2, level:'Class XII', inst:'Kendriya Vidyalaya Sangathan', deg:'Intermediate — PCM', loc:'📍 Patna, Bihar', period:'Mar 2021 — May 2023', score:'76%', scoreLbl:'Percentage' },
    { order:3, level:'Class X',  inst:'The Bishops Heritage School', deg:'Matriculation', loc:'📍 Patna, Bihar', period:'Mar 2020 — May 2021', score:'91%', scoreLbl:'Percentage' },
  ]);

  await Achievement.insertMany([
    { order:1, icon:'🏆', title:'HackVerse 2024 — Round 2 Qualifier', desc:'Qualified Round 2 at a 24-hour national-level hackathon. Demonstrated rapid problem-solving, teamwork & delivery under pressure.', date:'Mar 2024' },
    { order:2, icon:'💻', title:'LeetCode — 200+ Problems Solved', desc:'Consistently solving DSA across arrays, strings, trees, stacks, queues, linked lists, recursion & dynamic programming.', date:'Nov 2025' },
    { order:3, icon:'🎓', title:'Training — Full Stack at Cipher Schools', desc:'Completed intensive full-stack training building responsive apps with React.js, Node.js & Express.js.', date:'Jun – Jul 2025' },
    { order:4, icon:'🚀', title:'3 Full-Stack Projects Shipped', desc:'Independently designed, developed & deployed 3 complete web applications from idea to live product.', date:'2024 – 2026' },
  ]);

  await Certification.insertMany([
    { order:1, emoji:'🌐', name:'Full Stack Web Development',               org:'Cipher Schools',     date:'Jul 2025', desc:'Building dynamic web apps with React.js, Node.js, Express.js & MongoDB.',           bg:'#0a1628', badge:'#0ea5e9' },
    { order:2, emoji:'🔒', name:'Privacy & Security in Online Social Media', org:'NPTEL',              date:'Sep 2024', desc:'Digital privacy, cybersecurity threats, data protection practices.',                  bg:'#1a0800', badge:'#f97316' },
    { order:3, emoji:'🌐', name:'Bits & Bytes of Computer Networking',       org:'Coursera',           date:'Sep 2024', desc:'TCP/IP, DNS, DHCP, network layers, protocols & troubleshooting.',                    bg:'#000d2e', badge:'#0056d2' },
    { order:4, emoji:'🐍', name:'Python Towards AI/ML',                      org:'CSE Pathshala',      date:'Mar 2024', desc:'Python fundamentals with AI/ML concepts, data handling & machine learning.',          bg:'#100020', badge:'#7c3aed' },
    { order:5, emoji:'🤖', name:'ChatGPT-4 Prompt Engineering & LLM',        org:'Infosys Springboard',date:'Aug 2025', desc:'Mastered prompt engineering for ChatGPT-4, Generative AI & Large Language Models.', bg:'#001530', badge:'#007cc2' },
    { order:6, emoji:'🔧', name:'Git and GitHub',                             org:'CipherSchools',      date:'Jul 2025', desc:'Git version control & GitHub workflows — branching, merging, pull requests.',         bg:'#1a1200', badge:'#f59e0b' },
  ]);

  console.log('✅ Database seeded successfully!');
}

module.exports = seed;
