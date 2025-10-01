import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Books() {
  const [books, setBooks] = useState([])
  const [form, setForm] = useState({ title: '', author: '', year: '', isbn: '' })
  const [error, setError] = useState('')

  const load = async () => {
    setError('');
    try {
      const { data } = await api.get('/books');
      setBooks(data);
    } catch (err) {
      setError('Login required. Please sign in.');
    }
  };

  useEffect(() => { load(); }, [])

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const payload = { ...form, year: form.year ? Number(form.year) : undefined };
      await api.post('/books', payload);
      setForm({ title: '', author: '', year: '', isbn: '' });
      await load();
    } catch (err) {
      setError(err?.response?.data?.error || 'Failed to add book');
    }
  };

  const del = async (id) => {
    try {
      await api.delete(`/books/${id}`);
      await load();
    } catch (err) {
      setError('Failed to delete');
    }
  };

  return (
    <div className="card">
      <h2>Your Books</h2>
      {error && <p className="mt-2" style={{color:'crimson'}}>{error}</p>}
      <form onSubmit={submit} className="mt-3">
        <div className="flex">
          <input placeholder="Title" value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value}))} required />
          <input placeholder="Author" value={form.author} onChange={e => setForm(f => ({...f, author: e.target.value}))} required />
          <input placeholder="Year" value={form.year} onChange={e => setForm(f => ({...f, year: e.target.value}))} />
          <input placeholder="ISBN" value={form.isbn} onChange={e => setForm(f => ({...f, isbn: e.target.value}))} />
          <button type="submit">Add</button>
        </div>
      </form>

      <table className="table mt-4">
        <thead>
          <tr><th>Title</th><th>Author</th><th>Year</th><th>ISBN</th><th></th></tr>
        </thead>
        <tbody>
          {books.map(b => (
            <tr key={b._id}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.year || '-'}</td>
              <td>{b.isbn || '-'}</td>
              <td><button className="ghost" onClick={() => del(b._id)}>Delete</button></td>
            </tr>
          ))}
          {books.length === 0 && (
            <tr><td colSpan="5">No books yet.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
