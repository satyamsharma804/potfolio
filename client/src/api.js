import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

export const getProfile        = () => API.get('/profile');
export const getProjects       = () => API.get('/projects');
export const getSkills         = () => API.get('/skills');
export const getEducation      = () => API.get('/education');
export const getAchievements   = () => API.get('/achievements');
export const getCertifications = () => API.get('/certifications');
export const sendContact       = (data) => API.post('/contact', data);
