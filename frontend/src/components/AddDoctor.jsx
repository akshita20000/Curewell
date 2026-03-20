// src/components/AddDoctor.jsx
import { useState } from 'react';
import api from '../services/api';
import { Alert, FieldError } from './UI';

function AddDoctor({ setPage }) {
  const [doctorName, setDoctorName] = useState('');
  const [touched,    setTouched]    = useState(false);
  const [flash,      setFlash]      = useState(null);

  const addDoctor = async () => {
    setTouched(true);
    if (!doctorName.trim()) return;
    try {
      const status = await api.addDoctor(doctorName.trim());
      if (status === true) {
        setFlash({ ok: true, msg: 'Doctor successfully added' });
        setDoctorName(''); setTouched(false);
        console.log('Add doctor completed');
      } else setFlash({ ok: false, msg: 'Some error occured' });
    } catch (err) { setFlash({ ok: false, msg: err.message || 'Some error occured' }); }
  };

  return (
    <div className="page">
      <div className="page-header"><h1 className="page-title">Add a new Doctor</h1></div>
      <div className="form-card">
        {flash && <Alert ok={flash.ok} msg={flash.msg} />}
        <div className="field">
          <label className="field-label">Doctor Name</label>
          <input className="field-input" type="text" value={doctorName}
            onChange={e => setDoctorName(e.target.value)}
            onBlur={() => setTouched(true)}
            placeholder="Enter full name" />
          {touched && !doctorName.trim() && <FieldError msg="Name is required" />}
        </div>
        <div className="form-actions">
          <button className="btn btn-primary btn-lg" onClick={addDoctor}>Add Doctor</button>
          <button className="btn btn-outline btn-lg" onClick={() => setPage('view-doctors')}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default AddDoctor;
