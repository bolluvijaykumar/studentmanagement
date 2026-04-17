import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import StudentCRUD from './components/StudentCrud.jsx'
import StudentRegister from './components/StudentRegister.jsx'
import StudentLogin from './components/StudentLogin.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
   <BrowserRouter>
      <Routes>
        {/* Default page (Login) */}
        <Route path="/" element={<StudentLogin />} />

        {/* Register page */}
        <Route path="/register" element={<StudentRegister />} />

        {/* After login → CRUD Dashboard */}
        <Route path="/dashboard" element={<StudentCRUD />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
