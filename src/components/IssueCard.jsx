import React from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function IssueCard({ issue, onComment, onFlag, onChangeStatus, onRemove }) {
  const { users, currentUser } = useAuth();
  const author = users.find((u) => u.id === issue.authorId) || { name: 'Unknown' };

  return (
    <div className={`issue-card ${issue.flagged ? 'flagged' : ''}`}>
      <h3>{issue.title}</h3>
      <small>
        By {author.name} • {new Date(issue.createdAt).toLocaleString()}
      </small>
      <p>{issue.description}</p>
      <p>
        <strong>Location:</strong> {issue.location}
      </p>
      <p>
        <strong>Status:</strong> {issue.status}
      </p>
      <div className="issue-actions">
  <button className="btn-primary-local" onClick={() => onComment(issue.id)}>Comment</button>
        {currentUser?.role === 'politician' && (
          <button className="btn-primary-local"
            onClick={() =>
              onChangeStatus(issue.id, issue.status === 'open' ? 'in_progress' : 'closed')
            }
          >
            Toggle Status
          </button>
        )}
        {currentUser?.role === 'moderator' && (
          <button className="btn-primary-local" onClick={() => onFlag(issue.id)}>Toggle Flag</button>
        )}
        {currentUser?.role === 'admin' && (
          <button className="secondary" onClick={() => onRemove(issue.id)}>Remove</button>
        )}
      </div>
      {issue.comments?.length > 0 && (
        <div className="comments">
          <h4>Comments</h4>
          {issue.comments.map((c) => (
            <div key={c.id} className="comment">
              <small>
                {(users.find((u) => u.id === c.authorId) || { name: 'Unknown' }).name} •{' '}
                {new Date(c.createdAt).toLocaleString()}
              </small>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
