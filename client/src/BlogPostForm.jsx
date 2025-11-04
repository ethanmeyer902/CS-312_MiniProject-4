import { useState, useEffect } from 'react';

export default function BlogPostForm({ initial, onSubmit }) {
  const [title, setTitle] = useState('');
  const [body, setBody]   = useState('');

  useEffect(() => {
    if (initial) { setTitle(initial.title || ''); setBody(initial.body || ''); }
  }, [initial]);

  const submit = (e) => {
    e.preventDefault();
    onSubmit({ title, body });
  };

  return (
    <form onSubmit={submit} className="card">
      <h3>{initial ? 'Edit Post' : 'New Post'}</h3>
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" />
      <textarea rows={6} value={body} onChange={e=>setBody(e.target.value)} placeholder="Body"></textarea>
      <button type="submit">{initial ? 'Save' : 'Create'}</button>
    </form>
  );
}
