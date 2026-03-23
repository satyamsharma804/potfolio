import axios from 'axios';

// ── Use env variable if set, otherwise try localhost, otherwise fallback mode
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const API = axios.create({
  baseURL: `${BASE}/api`,
  timeout: 4000,   // 4 sec — don't hang forever on Vercel
});

// Safe wrapper — always returns { data: null } on error so App.jsx FALLBACK kicks in
const safe = (fn) => fn().catch(() => ({ data: null }));

export const getProfile        = () => safe(() => API.get('/profile'));
export const getProjects       = () => safe(() => API.get('/projects'));
export const getSkills         = () => safe(() => API.get('/skills'));
export const getEducation      = () => safe(() => API.get('/education'));
export const getAchievements   = () => safe(() => API.get('/achievements'));
export const getCertifications = () => safe(() => API.get('/certifications'));

export const sendContact = (data) =>
  API.post('/contact', data).catch(() => {
    throw new Error('Could not send message');
  });