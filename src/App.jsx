import React from 'react'
import { NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Books from './pages/Books.jsx'
import { setToken } from './api'

export default function App() {
  const navigate = useNavigate();

  const logout = () => {
    setToken('');
    navigate('/login');
  };

  return (
    <div className="container">
      <div className="card">
        <nav className="flex">
          <NavLink to="/">Books</NavLink>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/register">Register</NavLink>
          <button className="ghost" style={{marginLeft: 'auto'}} onClick={logout}>Logout</button>
        </nav>
      </div>

      <div className="mt-4">
        <Routes>
          <Route path="/" element={<Books />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </div>
  )
}
