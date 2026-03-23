const express = require('express');
const { Achievement } = require('../models/index');
const r = express.Router();
r.get('/', async (req,res) => { try { res.json(await Achievement.find().sort({order:1})); } catch(e){res.status(500).json({error:e.message})} });
module.exports = r;
