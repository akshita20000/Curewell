// src/components/DoctorsBySpec.jsx
import { useState, useEffect } from 'react';
import api from '../services/api';
import { Alert, SpecBadge, Loading, EmptyState, BackBtn, fmtDate } from './UI';

function DoctorsBySpec({ setPage, ctx }) {
  const code = ctx?.filterSpec;
  const [list, setList]         = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    if (!code) return;
    api.getDoctorsBySpecialization(code)
      .then(data => setList(data ?? null))
      .catch(err  => setErrorMsg(err.message));
  }, [code]);

  return (
    <div className="page">
      <BackBtn onClick={() => setPage('view-specializations')} />
      <div className="page-header">
        <h1 className="page-title">Doctors — <SpecBadge code={code} /></h1>
      </div>
      <Alert msg={errorMsg} />
      {!list && !errorMsg && <Loading />}
      {list && list.length === 0 && <EmptyState icon="👨‍⚕️" text="No doctors for this specialization." />}
      {list && list.length > 0 && (
        <div className="card">
          <table>
            <thead><tr><th>Doctor ID</th><th>Specialization</th><th>Date Added</th></tr></thead>
            <tbody>
              {list.map((d, i) => (
                <tr key={i} className="fade-row" style={{ animationDelay: `${i * 20}ms` }}>
                  <td><span className="td-id">{d.doctorId}</span></td>
                  <td><SpecBadge code={d.specializationCode} /></td>
                  <td style={{ color: '#666' }}>{fmtDate(d.specializationDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default DoctorsBySpec;
