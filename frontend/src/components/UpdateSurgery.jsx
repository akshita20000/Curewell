// src/components/UpdateSurgery.jsx
import { useState } from 'react';
import api from '../services/api';
import { Alert, FieldError, BackBtn } from './UI';

function UpdateSurgery({ setPage, ctx }) {
  const surgery = ctx?.editSurgery || {};
  const [startTime, setStartTime] = useState(surgery.startTime != null ? String(surgery.startTime) : '');
  const [endTime,   setEndTime]   = useState(surgery.endTime   != null ? String(surgery.endTime)   : '');
  const [touched,   setTouched]   = useState({ start: false, end: false });
  const [errorMsg,  setErrorMsg]  = useState(null);

  const startErr = touched.start && !startTime ? 'Start Time is required.' : null;
  const endErr   = touched.end   && !endTime   ? 'End Time is required.'   : null;
  const orderErr = (!startErr && !endErr && touched.start && touched.end && startTime && endTime && parseFloat(startTime) >= parseFloat(endTime))
                   ? 'Start time must be less than end time.' : null;

  const editSurgery = async () => {
    setTouched({ start: true, end: true });
    if (!startTime || !endTime || parseFloat(startTime) >= parseFloat(endTime)) return;
    try {
      const status = await api.updateSurgery({ ...surgery, startTime: parseFloat(startTime), endTime: parseFloat(endTime) });
      if (status === true) { alert('Surgery details updated successfully!'); console.log('Updated surgery details successfully.'); setPage('view-surgeries'); }
      else { alert('Surgery details not updated'); setPage('view-surgeries'); }
    } catch (err) { setErrorMsg(err.message); alert('Some error occurred'); setPage('view-surgeries'); }
  };

  const dateDisplay = surgery.surgeryDate ? new Date(surgery.surgeryDate).toISOString().split('T')[0] : '';
  const RO = ({ label, value }) => (
    <div className="field">
      <label className="field-label">{label}</label>
      <input className="field-input" value={value ?? ''} readOnly />
    </div>
  );

  return (
    <div className="page">
      <BackBtn onClick={() => setPage('view-surgeries')} />
      <div className="page-header"><h1 className="page-title">Update Surgery</h1></div>
      <div className="form-card">
        {errorMsg && <Alert msg={errorMsg} />}
        <RO label="Surgery ID"       value={surgery.surgeryId} />
        <RO label="Doctor ID"        value={surgery.doctorId} />
        <RO label="Surgery Date"     value={dateDisplay} />
        <RO label="Surgery Category" value={surgery.surgeryCategory} />
        <div className="field">
          <label className="field-label">Start Time (24-hr, e.g. 9.00)</label>
          <input className="field-input" type="number" step="0.01" value={startTime}
            onChange={e => setStartTime(e.target.value)} onBlur={() => setTouched(t => ({ ...t, start: true }))} placeholder="e.g. 9.00" />
          {startErr && <FieldError msg={startErr} />}
        </div>
        <div className="field">
          <label className="field-label">End Time (24-hr, e.g. 14.00)</label>
          <input className="field-input" type="number" step="0.01" value={endTime}
            onChange={e => setEndTime(e.target.value)} onBlur={() => setTouched(t => ({ ...t, end: true }))} placeholder="e.g. 14.00" />
          {endErr && <FieldError msg={endErr} />}
          {!endErr && orderErr && <FieldError msg={orderErr} />}
        </div>
        <div className="form-actions">
          <button className="btn btn-primary btn-lg" onClick={editSurgery}>Update</button>
          <button className="btn btn-outline btn-lg" onClick={() => setPage('view-surgeries')}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default UpdateSurgery;
