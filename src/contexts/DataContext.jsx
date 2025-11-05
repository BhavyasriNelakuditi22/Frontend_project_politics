import React, { createContext, useContext, useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

const DataContext = createContext();

function loadIssues() {
  try {
    const raw = localStorage.getItem('politics_issues');
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

export function DataProvider({ children }) {
  const [issues, setIssues] = useState(() => loadIssues());

  useEffect(() => {
    localStorage.setItem('politics_issues', JSON.stringify(issues));
  }, [issues]);

  function createIssue({ title, description, location, authorId }) {
    const issue = {
      id: uuidv4(),
      title,
      description,
      location,
      status: 'open',
      authorId,
      createdAt: Date.now(),
      comments: [],
      flagged: false,
    };
    setIssues((s) => [issue, ...s]);
    return issue;
  }

  function addComment(issueId, { authorId, text }) {
    setIssues((s) =>
      s.map((issue) =>
        issue.id === issueId
          ? {
              ...issue,
              comments: [
                ...issue.comments,
                { id: uuidv4(), authorId, text, createdAt: Date.now() },
              ],
            }
          : issue
      )
    );
  }

  function updateIssueStatus(issueId, status) {
    setIssues((s) => s.map((issue) => (issue.id === issueId ? { ...issue, status } : issue)));
  }

  function flagIssue(issueId, flagged = true) {
    setIssues((s) => s.map((issue) => (issue.id === issueId ? { ...issue, flagged } : issue)));
  }

  function removeIssue(issueId) {
    setIssues((s) => s.filter((i) => i.id !== issueId));
  }

  const value = { issues, createIssue, addComment, updateIssueStatus, flagIssue, removeIssue };
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  return useContext(DataContext);
}
