// ============================================================
// src/services/api.js
// All API calls to the Node.js backend
// ============================================================

const BASE = 'http://localhost:5000';

const headers = { 'Content-Type': 'application/json' };

const api = {
  // ── DOCTORS ──────────────────────────────────────────────
  getDoctors: () =>
    fetch(`${BASE}/api/home/GetDoctors`).then(r => r.json()),

  addDoctor: (doctorName) =>
    fetch(`${BASE}/api/home/AddDoctor`, {
      method: 'POST', headers,
      body: JSON.stringify({ doctorName })
    }).then(r => r.json()),

  updateDoctorDetails: (doctorId, doctorName) =>
    fetch(`${BASE}/api/home/UpdateDoctorDetails`, {
      method: 'PUT', headers,
      body: JSON.stringify({ doctorId, doctorName })
    }).then(r => r.json()),

  deleteDoctor: (doctorId) =>
    fetch(`${BASE}/api/home/DeleteDoctor/${doctorId}`, {
      method: 'DELETE'
    }).then(r => r.json()),

  // ── SPECIALIZATIONS ──────────────────────────────────────
  getSpecializations: () =>
    fetch(`${BASE}/api/home/GetSpecializations`).then(r => r.json()),

  getDoctorsBySpecialization: (code) =>
    fetch(`${BASE}/api/home/GetDoctorsBySpecialization/${code}`).then(r => r.json()),

  // ── SURGERIES ─────────────────────────────────────────────
  getAllSurgeryTypeForToday: () =>
    fetch(`${BASE}/api/home/GetAllSurgeryTypeForToday`).then(r => r.json()),

  updateSurgery: (surgery) =>
    fetch(`${BASE}/api/home/UpdateSurgery`, {
      method: 'PUT', headers,
      body: JSON.stringify(surgery)
    }).then(r => r.json()),
};

export default api;
