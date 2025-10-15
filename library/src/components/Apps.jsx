import React, { useState } from 'react';

const Apps = () => {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ id: null, name: '', age: '' });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name || !form.age) return;
    if (form.id) {
      setStudents(students.map(s => (s.id === form.id ? form : s)));
    } else {
      setStudents([...students, { ...form, id: Date.now() }]);
    }
    setForm({ id: null, name: '', age: '' });
  };

  const handleEdit = s => setForm(s);
  const handleDelete = id => setStudents(students.filter(s => s.id !== id));

  return (
    <div style={{ padding: 20 }}>
      <h2>{form.id ? 'Edit' : 'Add'} Student</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} required />
        <button type="submit">{form.id ? 'Update' : 'Add'}</button>
      </form>

      <h3>Students</h3>
      <ul>
        {students.map(s => (
          <li key={s.id}>
            {s.name} ({s.age})
            <button onClick={() => handleEdit(s)}>Edit</button>
            <button onClick={() => handleDelete(s.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Apps;