import { useEffect, useState } from 'react';
import SignIn from './SignIn';
import SignUp from './SignUp';
import PostList from './PostList';
import API from './api';

export default function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState('posts');

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    if (token && userStr) { API.setToken(token); setUser(JSON.parse(userStr)); }
  }, []);

  const onAuth = (u, token) => {
    setUser(u);
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(u));
    setView('posts');
  };

  const signOut = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    API.setToken(null);
    setUser(null);
  };

  return (
    <div className="container">
      <header className="nav">
        <h1>My Blog</h1>
        <nav>
          <button onClick={()=>setView('posts')}>Home</button>
          {!user && <button onClick={()=>setView('signin')}>Sign In</button>}
          {!user && <button onClick={()=>setView('signup')}>Sign Up</button>}
          {user && <span>Hi, {user.name}</span>}
          {user && <button onClick={signOut}>Sign Out</button>}
        </nav>
      </header>

      {view === 'signin' && <SignIn onAuth={onAuth} />}
      {view === 'signup' && <SignUp onAuth={onAuth} />}
      {view === 'posts'  && <PostList currentUser={user} />}
    </div>
  );
}
