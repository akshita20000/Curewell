// src/components/ViewSpecializations.jsx
import { useState, useEffect } from 'react';
import api from '../services/api';
import { Alert, SpecBadge, Loading, EmptyState } from './UI';

function ViewSpecializations({ setPage, setCtx }) {
  const [list, setList]         = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    api.getSpecializations()
      .then(data => { if (data) { setList(data); console.log('Specialization Fetched Successfully'); } else setList(null); })
      .catch(err => { setList(null); setErrorMsg(err.message); });
  }, []);

  return (
    <div className="page">
      <div className="page-header"><h1 className="page-title">View Specialization</h1></div>
      <Alert msg={errorMsg} />
      {!list && !errorMsg && <Loading />}
      {list && list.length === 0 && <EmptyState icon="🔬" text="No specializations found." />}
      {list && list.length > 0 && (
        <div className="card">
          <table>
            <thead><tr><th>Specialization Code</th><th>Specialization Name</th><th>Action</th></tr></thead>
            <tbody>
              {list.map((s, i) => (
                <tr key={s.specializationCode} className="fade-row" style={{ animationDelay: `${i * 20}ms` }}>
                  <td><SpecBadge code={s.specializationCode} /></td>
                  <td className="td-name">{s.specializationName}</td>
                  <td>
                    <button className="btn btn-outline btn-sm" onClick={() => { setCtx({ filterSpec: s.specializationCode }); setPage('doctors-by-spec'); }}>
                      View Doctors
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

export default ViewSpecializations;
