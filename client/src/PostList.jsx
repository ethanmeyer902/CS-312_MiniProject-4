import { useEffect, useState } from 'react';
import API from './api';
import BlogPostForm from './BlogPostForm';

export default function PostList({ currentUser }) {
  const [posts, setPosts] = useState([]);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    const data = await API.get('/api/posts');
    setPosts(data || []);
  };

  useEffect(() => { load(); }, []);

  const create = async (data) => {
    const res = await API.post('/api/posts', data);
    if (res.id) setPosts([res, ...posts]);
    else alert(res.error || 'Create failed');
  };

  const save = async (id, data) => {
    const res = await API.put(`/api/posts/${id}`, data);
    if (res.id) {
      setPosts(posts.map(p => p.id === id ? res : p));
      setEditing(null);
    } else alert(res.error || 'Update failed');
  };

  const remove = async (id) => {
    const res = await API.del(`/api/posts/${id}`);
    if (res.ok) setPosts(posts.filter(p => p.id !== id));
    else alert(res.error || 'Delete failed');
  };

  return (
    <div className="grid">
      {currentUser && <BlogPostForm onSubmit={create} />}
      <div className="list">
        {posts.map(p => (
          <div key={p.id} className="card">
            {editing === p.id ? (
              <BlogPostForm initial={p} onSubmit={(data)=>save(p.id, data)} />
            ) : (
              <>
                <h3>{p.title}</h3>
                <p className="muted">by {p.creator_name} • {new Date(p.created_at).toLocaleString()}</p>
                <p>{p.body}</p>
                {currentUser?.user_id === p.owner_user_id && (
                  <div className="row">
                    <button onClick={()=>setEditing(p.id)}>Edit</button>
                    <button onClick={()=>remove(p.id)}>Delete</button>
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
