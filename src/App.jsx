import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import RegistrationPage from './components/RegistrationPage/RegistrationPage'
import AuthPage from './components/AuthPage/AuthPage'
import './App.css'

function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/registration" replace />} />
        
        <Route path="/registration" element={<RegistrationPage />} />
        <Route path="/login" element={<AuthPage />} />
      </Routes>
    </BrowserRouter>





    </>
      
  )
}

export default App
