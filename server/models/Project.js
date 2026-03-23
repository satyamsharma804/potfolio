// models/Project.js
const mongoose = require('mongoose');
const ProjectSchema = new mongoose.Schema({
  emoji:       { type: String, required: true },
  name:        { type: String, required: true },
  desc:        { type: String, required: true },
  tags:        [String],
  overlayTags: [String],
  demo:        { type: String, default: '#' },
  code:        { type: String, default: '#' },
  order:       { type: Number, default: 0 },
}, { timestamps: true });
module.exports = mongoose.model('Project', ProjectSchema);
