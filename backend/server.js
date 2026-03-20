// ============================================================
// CureWell Backend — server.js
// Node.js + Express  |  JSON file as database
// ============================================================

const express = require('express');
const cors    = require('cors');
const fs      = require('fs');
const path    = require('path');

const app  = express();
const PORT = 5000;
const DB_PATH = path.join(__dirname, '../data/db.json');

// ── MIDDLEWARE ───────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── DB HELPERS ───────────────────────────────────────────────
function readDB() {
  const raw = fs.readFileSync(DB_PATH, 'utf-8');
  const db  = JSON.parse(raw);

  // Replace "TODAY" placeholder with actual today's date
  const today = new Date().toISOString().split('T')[0];
  db.surgeries = db.surgeries.map(s => ({
    ...s,
    surgeryDate: s.surgeryDate === 'TODAY' ? today : s.surgeryDate
  }));
  return db;
}

function writeDB(db) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
}

// ── ROUTES: DOCTORS ──────────────────────────────────────────

// GET all doctors
app.get('/api/home/GetDoctors', (req, res) => {
  try {
    const db = readDB();
    res.json(db.doctors);
  } catch (err) {
    res.json(null);
  }
});

// POST add doctor
app.post('/api/home/AddDoctor', (req, res) => {
  try {
    const { doctorName } = req.body;
    if (!doctorName || !doctorName.trim()) return res.json(false);

    const db = readDB();
    const newDoctor = {
      doctorId:   db._nextDoctorId,
      doctorName: doctorName.trim()
    };
    db.doctors.push(newDoctor);
    db._nextDoctorId += 1;
    writeDB(db);
    res.json(true);
  } catch (err) {
    res.json(false);
  }
});

// PUT update doctor
app.put('/api/home/UpdateDoctorDetails', (req, res) => {
  try {
    const { doctorId, doctorName } = req.body;
    const db = readDB();
    const doc = db.doctors.find(d => d.doctorId === doctorId);
    if (!doc) return res.json(false);
    doc.doctorName = doctorName.trim();
    writeDB(db);
    res.json(true);
  } catch (err) {
    res.json(false);
  }
});

// DELETE doctor
app.delete('/api/home/DeleteDoctor/:doctorId', (req, res) => {
  try {
    const id = parseInt(req.params.doctorId);
    const db = readDB();
    const idx = db.doctors.findIndex(d => d.doctorId === id);
    if (idx === -1) return res.json(false);
    db.doctors.splice(idx, 1);
    writeDB(db);
    res.json(true);
  } catch (err) {
    res.json(false);
  }
});

// ── ROUTES: SPECIALIZATIONS ──────────────────────────────────

// GET all specializations
app.get('/api/home/GetSpecializations', (req, res) => {
  try {
    const db = readDB();
    res.json(db.specializations);
  } catch (err) {
    res.json(null);
  }
});

// GET doctors by specialization code
app.get('/api/home/GetDoctorsBySpecialization/:code', (req, res) => {
  try {
    const code = req.params.code.toUpperCase();
    const db   = readDB();
    const results = db.doctorSpecializations.filter(
      ds => ds.specializationCode === code
    );
    res.json(results);
  } catch (err) {
    res.json(null);
  }
});

// ── ROUTES: SURGERIES ────────────────────────────────────────

// GET all surgeries for today
app.get('/api/home/GetAllSurgeryTypeForToday', (req, res) => {
  try {
    const db    = readDB();
    const today = new Date().toISOString().split('T')[0];
    const list  = db.surgeries.filter(s => s.surgeryDate === today);
    res.json(list);
  } catch (err) {
    res.json(null);
  }
});

// PUT update surgery times
app.put('/api/home/UpdateSurgery', (req, res) => {
  try {
    const { surgeryId, startTime, endTime } = req.body;
    const db  = readDB();
    const surg = db.surgeries.find(s => s.surgeryId === surgeryId);
    if (!surg) return res.json(false);
    surg.startTime = parseFloat(startTime);
    surg.endTime   = parseFloat(endTime);
    writeDB(db);
    res.json(true);
  } catch (err) {
    res.json(false);
  }
});

// ── START ────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✅ CureWell API running at http://localhost:${PORT}`);
  console.log(`   Endpoints ready:`);
  console.log(`   GET  /api/home/GetDoctors`);
  console.log(`   POST /api/home/AddDoctor`);
  console.log(`   PUT  /api/home/UpdateDoctorDetails`);
  console.log(`   DEL  /api/home/DeleteDoctor/:id`);
  console.log(`   GET  /api/home/GetSpecializations`);
  console.log(`   GET  /api/home/GetDoctorsBySpecialization/:code`);
  console.log(`   GET  /api/home/GetAllSurgeryTypeForToday`);
  console.log(`   PUT  /api/home/UpdateSurgery\n`);
});
