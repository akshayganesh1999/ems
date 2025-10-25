import './App.css'
import { Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Add from './components/Add';
import Edit from './components/Edit';
import Delete from './components/Delete';
import Elist from './components/Elist';
import Dashboard from './components/Dashboard';

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Dashboard />} />
        <Route path='/add' element={<Add />} />
        <Route path='/view' element={<Add />} />
        <Route path='/edit' element={<Edit />} />
        <Route path='/delete' element={<Delete />} />
        <Route path='/elist' element={<Elist />} />
      </Routes>
      <ToastContainer />
    </>
  )
}

export default App