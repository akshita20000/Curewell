// src/components/ViewDoctors.jsx
import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import { Alert, Loading, EmptyState } from './UI';

function ViewDoctors({ setPage, setCtx }) {
  const [doctors,  setDoctors]  = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const getDoctor = useCallback(async () => {
    try {
      const data = await api.getDoctors();
      if (data) { setDoctors(data); console.log('Doctors Fetched Successfully'); }
      else setDoctors(null);
    } catch (err) { setDoctors(null); setErrorMsg(err.message || 'Some error occurred'); }
  }, []);

  useEffect(() => { getDoctor(); }, [getDoctor]);

  const removeDoctor = async (doctorId, doctorName) => {
    if (!window.confirm(`Delete Dr. ${doctorName}?`)) return;
    try {
      const status = await api.deleteDoctor(doctorId);
      if (status === true) { alert('Doctor detailed deleted successfully!'); getDoctor(); }
      else alert("Doctor's name not deleted");
    } catch { setErrorMsg('Some error occured'); }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">View Doctor</h1>
      </div>
      <Alert msg={errorMsg} />
      {!doctors && !errorMsg && <Loading text="Loading doctors…" />}
      {doctors && doctors.length === 0 && <EmptyState icon="🩺" text="No doctors found." />}
      {doctors && doctors.length > 0 && (
        <div className="card">
          <table>
            <thead><tr><th>Doctor ID</th><th>Doctor Name</th><th>Action</th></tr></thead>
            <tbody>
              {doctors.map((d, i) => (
                <tr key={d.doctorId} className="fade-row" style={{ animationDelay: `${i * 20}ms` }}>
                  <td><span className="td-id">{d.doctorId}</span></td>
                  <td className="td-name">{d.doctorName}</td>
                  <td>
                    <div className="actions">
                      <button className="btn btn-outline btn-sm" onClick={() => { setCtx({ editDoctor: d }); setPage('update-doctor'); }}>
                        Edit Doctor Details
                      </button>
                      <button className="btn btn-ghost-red btn-sm" onClick={() => removeDoctor(d.doctorId, d.doctorName)}>
                        Remove
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ViewDoctors;
