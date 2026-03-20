// src/components/ViewSurgeries.jsx
import { useState, useEffect } from 'react';
import api from '../services/api';
import { Alert, SpecBadge, Loading, EmptyState, fmtTime, fmtDate } from './UI';

function ViewSurgeries({ setPage, setCtx }) {
  const [list, setList]         = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    api.getAllSurgeryTypeForToday()
      .then(data => { if (data) { setList(data); console.log("Today's Surgery Fetched Successfully"); } else setList(null); })
      .catch(err => { setList(null); setErrorMsg(err.message); });
  }, []);

  return (
    <div className="page">
      <div className="page-header"><h1 className="page-title">View Today's Surgery</h1></div>
      <Alert msg={errorMsg} />
      {!list && !errorMsg && <Loading text="Loading surgeries…" />}
      {list && list.length === 0 && <EmptyState icon="🏥" text="No surgeries scheduled for today." />}
      {list && list.length > 0 && (
        <div className="card">
          <table>
            <thead>
              <tr>
                <th>Surgery ID</th><th>Doctor ID</th><th>Surgery Date</th>
                <th>Start Time</th><th>End Time</th><th>Surgery Category</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {list.map((s, i) => (
                <tr key={s.surgeryId} className="fade-row" style={{ animationDelay: `${i * 20}ms` }}>
                  <td><span className="td-id">{s.surgeryId}</span></td>
                  <td>{s.doctorId}</td>
                  <td style={{ color: '#666' }}>{fmtDate(s.surgeryDate)}</td>
                  <td className="td-name">{fmtTime(s.startTime)}</td>
                  <td className="td-name">{fmtTime(s.endTime)}</td>
                  <td><SpecBadge code={s.surgeryCategory} /></td>
                  <td>
                    <button className="btn btn-outline btn-sm" onClick={() => { setCtx({ editSurgery: s }); setPage('update-surgery'); }}>
                      Edit Surgery Time
                    </button>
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

export default ViewSurgeries;
