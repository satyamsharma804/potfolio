// Run this to reset and reseed: node reseed.js
require('dotenv').config();
const mongoose = require('mongoose');
const { Skill } = require('./models/index');

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log('Connected. Updating skill percentages...');
  
  await Skill.findOneAndUpdate(
    { title: 'Languages' },
    { bars: [{name:'JavaScript',pct:92},{name:'C++',pct:85},{name:'Python',pct:80},{name:'Java',pct:78}] }
  );
  await Skill.findOneAndUpdate(
    { title: 'Frontend' },
    { bars: [{name:'HTML / CSS',pct:95},{name:'React.js',pct:88},{name:'Tailwind CSS',pct:82},{name:'Chart.js',pct:79}] }
  );
  await Skill.findOneAndUpdate(
    { title: 'Backend & DB' },
    { bars: [{name:'Node.js',pct:88},{name:'Express.js',pct:85},{name:'MongoDB',pct:83},{name:'MySQL / PHP',pct:79}] }
  );

  console.log('✅ Skill percentages updated!');
  mongoose.disconnect();
}).catch(console.error);
