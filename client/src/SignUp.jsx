import { useState } from 'react';
import API from './api';

export default function SignUp({ onAuth }) {
  const [form, setForm] = useState({ user_id:'', password:'', name:'' });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await API.post('/api/auth/signup', form);
    if (res.token) { API.setToken(res.token); onAuth(res.user, res.token); }
    else setError(res.error || 'Signup failed');
  };

  return (
    <form onSubmit={submit} className="card">
      <h2>Sign Up</h2>
      {error && <p className="error">{error}</p>}
      <input placeholder="User ID" value={form.user_id}
             onChange={e=>setForm({...form, user_id:e.target.value})}/>
      <input placeholder="Name" value={form.name}
             onChange={e=>setForm({...form, name:e.target.value})}/>
      <input placeholder="Password" type="password" value={form.password}
             onChange={e=>setForm({...form, password:e.target.value})}/>
      <button type="submit">Create Account</button>
    </form>
  );
}
