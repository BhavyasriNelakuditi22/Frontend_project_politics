import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';

export default function ReportForm({ onDone }) {
  const { currentUser } = useAuth();
  const { createIssue } = useData();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');

  function submit(e) {
    e.preventDefault();
    if (!title || !description) return alert('Title and description are required');
    createIssue({ title, description, location, authorId: currentUser.id });
    setTitle('');
    setDescription('');
    setLocation('');
    if (onDone) onDone();
  }

  return (
    <div className="page report">
      <h2>Report an Issue</h2>
      <form onSubmit={submit} className="report-form">
        <label>
          Title
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <label>
          Description
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
        </label>
        <label>
          Location
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Optional"
          />
        </label>
        <div className="form-actions">
          <button type="submit" className="btn-primary-local">Submit</button>
          <button type="button" className="secondary" onClick={() => onDone && onDone()}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
