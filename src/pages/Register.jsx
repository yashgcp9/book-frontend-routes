import React, { useState } from 'react'
import api from '../api'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      await api.post('/auth/register', { email, password });
      navigate('/login');
    } catch (err) {
      setError(err?.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Register</h2>
      <form onSubmit={submit}>
        <div className="mt-2">
          <label>Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="you@example.com" required />
        </div>
        <div className="mt-2">
          <label>Password</label>
          <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Choose a strong password" required />
        </div>
        {error && <p className="mt-2" style={{color:'crimson'}}>{error}</p>}
        <button className="mt-3" disabled={loading}>{loading ? 'Creating account...' : 'Create Account'}</button>
      </form>
    </div>
  )
}
