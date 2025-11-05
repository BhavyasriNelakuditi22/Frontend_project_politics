import React from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function Dashboard({ onNavigate }) {
  const { currentUser } = useAuth();

  return (
    <div className="page dashboard">
      <section className="hero card">
        <div className="hero-left">
          <h1>Bring transparency to your community</h1>
          <p className="muted">
            Report local issues, receive official updates, and have constructive conversations with
            your elected representatives.
          </p>
          <div style={{ marginTop: 12 }}>
            <button className="btn-primary-local" onClick={() => onNavigate('report')}>
              Report an issue
            </button>
            <button
              className="btn-primary-local"
              style={{ marginLeft: 10 }}
              onClick={() => onNavigate('issues')}
            >
              Browse issues
            </button>
          </div>
        </div>
        <div className="hero-right">
          <div className="stat">
            <h3>1,248</h3>
            <small className="muted">Issues reported</small>
          </div>
          <div className="stat">
            <h3>312</h3>
            <small className="muted">Responses from officials</small>
          </div>
        </div>
      </section>

      <section className="card">
        <h3>Welcome back, {currentUser?.name}</h3>
        <p className="muted">Role: {currentUser?.role}</p>
        <div style={{ marginTop: 12 }}>
          <button className="btn-primary-local" onClick={() => onNavigate('report')}>
            Report an issue
          </button>
          <button className="btn-primary-local" style={{ marginLeft: 8 }} onClick={() => onNavigate('issues')}>
            View recent activity
          </button>
        </div>
      </section>
    </div>
  );
}
