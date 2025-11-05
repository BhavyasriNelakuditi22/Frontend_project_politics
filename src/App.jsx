import React from 'react';
import './App.css';
import { AuthProvider } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard';
import ReportForm from './pages/ReportForm';
import IssueList from './pages/IssueList';
import PoliticianPanel from './pages/PoliticianPanel';
import ModeratorPanel from './pages/ModeratorPanel';
import AdminPanel from './pages/AdminPanel';
import Login from './pages/Login';

function App() {
  // start at the login page so users select a role before entering the app
  const [route, setRoute] = React.useState('login');

  return (
    <AuthProvider>
      <DataProvider>
        <div className="app-root">
          <Header onNavigate={setRoute} currentRoute={route} />
          <main className="main-area">
            {route === 'login' && <Login onNavigate={setRoute} />}
            {route === 'dashboard' && <Dashboard onNavigate={setRoute} />}
            {route === 'report' && <ReportForm onDone={() => setRoute('dashboard')} />}
            {route === 'issues' && <IssueList />}
            {route === 'politician' && <PoliticianPanel />}
            {route === 'moderator' && <ModeratorPanel />}
            {route === 'admin' && <AdminPanel />}
          </main>
          <Footer />
        </div>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
