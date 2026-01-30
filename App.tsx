
import React, { useState, useEffect } from 'react';
import { User } from './types';
import Login from './views/Login';
import Dashboard from './views/Dashboard';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Properties from './views/Properties';
import Leads from './views/Leads';
import AISettings from './views/AISettings';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<'dashboard' | 'properties' | 'leads' | 'ai'>('dashboard');

  // Check session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('estate_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('estate_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('estate_user');
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar currentView={currentView} setView={setCurrentView} onLogout={handleLogout} />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar user={user} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {currentView === 'dashboard' && <Dashboard />}
          {currentView === 'properties' && <Properties />}
          {currentView === 'leads' && <Leads />}
          {currentView === 'ai' && <AISettings />}
        </main>
      </div>
    </div>
  );
};

export default App;
