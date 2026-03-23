const express = require('express');
const { Profile } = require('../models/index');
const r = express.Router();
r.get('/', async (req,res) => { try { res.json(await Profile.findOne()); } catch(e){res.status(500).json({error:e.message})} });
module.exports = r;
