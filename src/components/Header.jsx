import React from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function Header({ onNavigate, currentRoute }) {
  const { users, currentUser, loginAs } = useAuth();

  return (
    <header className="header">
      <div className="brand">CivicConnect</div>
      <nav className="nav">
        <button
          className={currentRoute === 'login' ? 'active' : ''}
          onClick={() => onNavigate('login')}
        >
          Login
        </button>
       
      </nav>
      <div className="user-select">
        <label>Act as:</label>
        <select value={currentUser?.id} onChange={(e) => loginAs(e.target.value)}>
          {users.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name} ({u.role})
            </option>
          ))}
        </select>
        <div style={{ marginLeft: 12, color: 'rgba(var(--text), 0.85)' }}>
          {currentUser ? `${currentUser.name} — ${currentUser.role}` : 'Not signed in'}
        </div>
        <button
          className="secondary"
          onClick={() => {
            loginAs(null);
            onNavigate('login');
          }}
        >
          Logout
        </button>
      </div>
    </header>
  );
}
