import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import IssueCard from '../components/IssueCard';
import { useAuth } from '../contexts/AuthContext';

export default function IssueList() {
  const { issues, addComment, updateIssueStatus, flagIssue, removeIssue } = useData();
  const { currentUser } = useAuth();
  const [commenting, setCommenting] = useState(null);
  const [text, setText] = useState('');

  function startComment(id) {
    setCommenting(id);
  }

  function submitComment(issueId) {
    if (!text) return alert('Enter a comment');
    addComment(issueId, { authorId: currentUser.id, text });
    setText('');
    setCommenting(null);
  }

  return (
    <div className="page issues">
      <h2>All Issues</h2>
      {issues.length === 0 && <p>No issues reported yet.</p>}
      <div className="issue-list">
        {issues.map((issue) => (
          <div key={issue.id}>
            <IssueCard
              issue={issue}
              onComment={() => startComment(issue.id)}
              onFlag={() => flagIssue(issue.id, !issue.flagged)}
              onChangeStatus={(id, s) => updateIssueStatus(id, s)}
              onRemove={(id) => removeIssue(id)}
            />
            {commenting === issue.id && (
              <div className="comment-box">
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Add a comment"
                />
                <div>
                  <button className="btn-primary-local" onClick={() => submitComment(issue.id)}>Send</button>
                  <button className="secondary" onClick={() => setCommenting(null)}>Cancel</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
