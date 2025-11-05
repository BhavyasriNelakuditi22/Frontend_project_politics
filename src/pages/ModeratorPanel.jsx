import React from 'react';
import { useData } from '../contexts/DataContext';

export default function ModeratorPanel() {
  const { issues, flagIssue, removeIssue } = useData();

  return (
    <div className="page moderator">
      <h2>Moderator Panel</h2>
      <p>Monitor flagged items and enforce community standards.</p>
      <div className="issue-list">
        {issues.filter((i) => i.flagged).length === 0 && <p>No flagged issues.</p>}
        {issues
          .filter((i) => i.flagged)
          .map((i) => (
            <div key={i.id} className="flagged-item">
              <h4>{i.title}</h4>
              <p>{i.description}</p>
              <div>
                <button className="secondary" onClick={() => flagIssue(i.id, false)}>Unflag</button>
                <button className="secondary" onClick={() => removeIssue(i.id)}>Remove</button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
