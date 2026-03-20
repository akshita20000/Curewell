// src/App.jsx
import { useState } from 'react';
import { Navbar } from './components/UI';
import ViewDoctors         from './components/ViewDoctors';
import AddDoctor           from './components/AddDoctor';
import UpdateDoctor        from './components/UpdateDoctor';
import ViewSpecializations from './components/ViewSpecializations';
import DoctorsBySpec       from './components/DoctorsBySpec';
import ViewSurgeries       from './components/ViewSurgeries';
import UpdateSurgery       from './components/UpdateSurgery';
import './index.css';

function App() {
  const [page, setPage] = useState('view-doctors');
  const [ctx,  setCtx]  = useState({});

  const screens = {
    'view-doctors':         <ViewDoctors         setPage={setPage} setCtx={setCtx} />,
    'add-doctor':           <AddDoctor           setPage={setPage} />,
    'update-doctor':        <UpdateDoctor        setPage={setPage} ctx={ctx} />,
    'view-specializations': <ViewSpecializations setPage={setPage} setCtx={setCtx} />,
    'doctors-by-spec':      <DoctorsBySpec       setPage={setPage} ctx={ctx} />,
    'view-surgeries':       <ViewSurgeries       setPage={setPage} setCtx={setCtx} />,
    'update-surgery':       <UpdateSurgery       setPage={setPage} ctx={ctx} />,
  };

  return (
    <>
      <Navbar page={page} setPage={setPage} />
      {screens[page] || screens['view-doctors']}
    </>
  );
}

export default App;
