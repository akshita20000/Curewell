// src/components/UpdateDoctor.jsx
import { useState } from 'react';
import api from '../services/api';
import { Alert, FieldError, BackBtn } from './UI';

function UpdateDoctor({ setPage, ctx }) {
  const doctor = ctx?.editDoctor || {};
  const [doctorName, setDoctorName] = useState(doctor.doctorName || '');
  const [touched,    setTouched]    = useState(false);
  const [errorMsg,   setErrorMsg]   = useState(null);

  const editDoctorDetails = async () => {
    setTouched(true);
    if (!doctorName.trim()) return;
    try {
      const status = await api.updateDoctorDetails(doctor.doctorId, doctorName.trim());
      if (status === true) { alert("Doctor's name updated successfully!"); console.log('Updated doctor details successfully.'); setPage('view-doctors'); }
      else { alert("Doctor's name not updated"); setPage('view-doctors'); }
    } catch (err) { setErrorMsg(err.message); alert('Some error occurred'); setPage('view-doctors'); }
  };

  return (
    <div className="page">
      <BackBtn onClick={() => setPage('view-doctors')} />
      <div className="page-header"><h1 className="page-title">Update Doctor</h1></div>
      <div className="form-card">
        <p className="form-hint">All fields are mandatory</p>
        {errorMsg && <Alert msg={errorMsg} />}
        <div className="field">
          <label className="field-label">Doctor ID</label>
          <input className="field-input" value={doctor.doctorId || ''} readOnly />
        </div>
        <div className="field">
          <label className="field-label">Doctor Name</label>
          <input className="field-input" type="text" value={doctorName}
            onChange={e => setDoctorName(e.target.value)}
            onBlur={() => setTouched(true)}
            placeholder="Enter full name" />
          {touched && !doctorName.trim() && <FieldError msg="Name is required" />}
        </div>
        <div className="form-actions">
          <button className="btn btn-primary btn-lg" onClick={editDoctorDetails}>Update</button>
          <button className="btn btn-outline btn-lg" onClick={() => setPage('view-doctors')}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default UpdateDoctor;
