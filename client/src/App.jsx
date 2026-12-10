
import { useEffect, useState } from 'react';
import AuthPage from './pages/AuthPage';
import Dashboard from './Dashboard';
import api from './services/api';

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      setChecking(false);
      return;
    }

    api.get('/auth/me')
      .then(() => {
        setAuthenticated(true);
      })
      .catch(() => {
        localStorage.removeItem('token');
        setAuthenticated(false);
      })
      .finally(() => {
        setChecking(false);
      });
  }, []);

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-sm font-medium text-slate-500">
          Loading your workspace...
        </p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <AuthPage
        onAuthenticated={() => setAuthenticated(true)}
      />
    );
  }

  return <Dashboard />;
}

export default App;
