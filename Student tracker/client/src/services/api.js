import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// ── Request Interceptor: attach JWT ──
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response Interceptor: handle errors ──
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      if (window.location.pathname !== '/login' && window.location.pathname !== '/register' && window.location.pathname !== '/') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ── Auth ──
export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getMe: () => API.get('/auth/me'),
};

// ── Skills ──
export const skillsAPI = {
  getSkills: () => API.get('/skills'),
  addSkill: (data) => API.post('/skills', data),
  updateSkill: (id, data) => API.put(`/skills/${id}`, data),
  deleteSkill: (id) => API.delete(`/skills/${id}`),
};

// ── Certificates ──
export const certificatesAPI = {
  getCertificates: () => API.get('/certificates'),
  addCertificate: (data) => API.post('/certificates', data),
  updateCertificate: (id, data) => API.put(`/certificates/${id}`, data),
  deleteCertificate: (id) => API.delete(`/certificates/${id}`),
};

// ── Projects ──
export const projectsAPI = {
  getProjects: () => API.get('/projects'),
  addProject: (data) => API.post('/projects', data),
  updateProject: (id, data) => API.put(`/projects/${id}`, data),
  deleteProject: (id) => API.delete(`/projects/${id}`),
};

// ── Study Logs ──
export const studyLogsAPI = {
  getStudyLogs: () => API.get('/studylogs'),
  addStudyLog: (data) => API.post('/studylogs', data),
  deleteStudyLog: (id) => API.delete(`/studylogs/${id}`),
};

// ── Applications ──
export const applicationsAPI = {
  getApplications: () => API.get('/applications'),
  addApplication: (data) => API.post('/applications', data),
  updateApplication: (id, data) => API.put(`/applications/${id}`, data),
  deleteApplication: (id) => API.delete(`/applications/${id}`),
};

// ── Analytics ──
export const analyticsAPI = {
  getSummary: () => API.get('/analytics/summary'),
};

export default API;
