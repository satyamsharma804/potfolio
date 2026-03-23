// routes/skills.js
const express = require('express');
const { Skill } = require('../models/index');
const r = express.Router();
r.get('/', async (req,res) => { try { res.json(await Skill.find().sort({order:1})); } catch(e){res.status(500).json({error:e.message})} });
module.exports = r;
