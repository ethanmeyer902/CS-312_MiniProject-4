import { useState } from 'react';
import API from './api';

export default function SignIn({ onAuth }) {
  const [form, setForm] = useState({ user_id:'', password:'' });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await API.post('/api/auth/signin', form);
    if (res.token) { API.setToken(res.token); onAuth(res.user, res.token); }
    else setError(res.error || 'Sign in failed');
  };

  return (
    <form onSubmit={submit} className="card">
      <h2>Sign In</h2>
      {error && <p className="error">{error}</p>}
      <input placeholder="User ID" value={form.user_id}
             onChange={e=>setForm({...form, user_id:e.target.value})}/>
      <input placeholder="Password" type="password" value={form.password}
             onChange={e=>setForm({...form, password:e.target.value})}/>
      <button type="submit">Sign In</button>
    </form>
  );
}
