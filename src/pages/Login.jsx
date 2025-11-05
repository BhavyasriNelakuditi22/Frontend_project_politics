import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function Login({ onNavigate }) {
  const { users, addUser, loginAs } = useAuth();
  const [role, setRole] = useState('citizen');
  const [name, setName] = useState('');

  function submit(e) {
    e.preventDefault();
    if (!name) return alert('Enter your name');
    const id = 'u_' + Math.random().toString(36).slice(2, 9);
    const user = { id, name, role };
    addUser(user);
    loginAs(id);

    // navigate to role-specific landing
    if (role === 'politician') onNavigate('politician');
    else if (role === 'moderator') onNavigate('moderator');
    else if (role === 'admin') onNavigate('admin');
    else onNavigate('dashboard');
  }

  return (
    <div className="page login card">
      <h2>Sign in / Select role</h2>
      <form onSubmit={submit}>
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />

        <label>Role</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="citizen">Citizen</option>
          <option value="politician">Politician</option>
          <option value="moderator">Moderator</option>
          <option value="admin">Admin</option>
        </select>

        <div className="form-actions">
          <button type="submit" className="btn-primary">Enter as {role}</button>
          <button type="button" className="secondary" onClick={() => onNavigate('dashboard')}>
            Continue as guest
          </button>
        </div>
      </form>

      <section style={{ marginTop: 12 }}>
        <h4>Quick switch</h4>
        <p>Or pick an existing user from the header dropdown after entering the app.</p>
      </section>
    </div>
  );
}
