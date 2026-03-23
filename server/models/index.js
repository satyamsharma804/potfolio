const mongoose = require('mongoose');

// ── Skill ──────────────────────────────────────
const SkillSchema = new mongoose.Schema({
  icon:  String,
  title: String,
  bars:  [{ name: String, pct: Number }],
  tags:  [String],
  order: { type: Number, default: 0 },
});
const Skill = mongoose.model('Skill', SkillSchema);

// ── Education ──────────────────────────────────
const EducationSchema = new mongoose.Schema({
  level:    String,
  inst:     String,
  deg:      String,
  loc:      String,
  period:   String,
  score:    String,
  scoreLbl: String,
  order:    { type: Number, default: 0 },
});
const Education = mongoose.model('Education', EducationSchema);

// ── Achievement ────────────────────────────────
const AchievementSchema = new mongoose.Schema({
  icon:  String,
  title: String,
  desc:  String,
  date:  String,
  order: { type: Number, default: 0 },
});
const Achievement = mongoose.model('Achievement', AchievementSchema);

// ── Certification ──────────────────────────────
const CertificationSchema = new mongoose.Schema({
  emoji: String,
  name:  String,
  org:   String,
  date:  String,
  desc:  String,
  bg:    String,
  badge: String,
  order: { type: Number, default: 0 },
});
const Certification = mongoose.model('Certification', CertificationSchema);

// ── Contact Message ────────────────────────────
const ContactSchema = new mongoose.Schema({
  name:    { type: String, required: true },
  email:   { type: String, required: true },
  message: { type: String, required: true },
}, { timestamps: true });
const ContactMessage = mongoose.model('ContactMessage', ContactSchema);

// ── Profile ────────────────────────────────────
const ProfileSchema = new mongoose.Schema({
  name:       String,
  role:       String,
  email:      String,
  phone:      String,
  linkedin:   String,
  github:     String,
  location:   String,
  university: String,
  cgpa:       String,
  about:      String,
  pills:      [String],
  typingRoles:[String],
  stats:      [{ num: String, label: String }],
});
const Profile = mongoose.model('Profile', ProfileSchema);

module.exports = { Skill, Education, Achievement, Certification, ContactMessage, Profile };
