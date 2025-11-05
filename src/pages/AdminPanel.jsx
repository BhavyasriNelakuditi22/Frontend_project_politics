import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function AdminPanel() {
  const { users, addUser, updateUserRole } = useAuth();
  const [name, setName] = useState('');
  const [role, setRole] = useState('citizen');

  function create() {
    if (!name) return alert('Enter a name');
    const id = 'u_' + Math.random().toString(36).slice(2, 9);
    addUser({ id, name, role });
    setName('');
  }

  return (
    <div className="page admin">
      <h2>Admin Panel</h2>
      <section>
        <h3>Create user</h3>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="citizen">Citizen</option>
          <option value="politician">Politician</option>
          <option value="moderator">Moderator</option>
          <option value="admin">Admin</option>
        </select>
  <button className="btn-primary-local" onClick={create}>Create</button>
      </section>

      <section>
        <h3>Users</h3>
        <ul>
          {users.map((u) => (
            <li key={u.id}>
              {u.name} ({u.role})
              <select value={u.role} onChange={(e) => updateUserRole(u.id, e.target.value)}>
                <option value="citizen">Citizen</option>
                <option value="politician">Politician</option>
                <option value="moderator">Moderator</option>
                <option value="admin">Admin</option>
              </select>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
