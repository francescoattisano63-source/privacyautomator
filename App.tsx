
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Scan from './pages/Scan';
import Automations from './pages/Automations';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import { User, ScanResult, Automation } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [scans, setScans] = useState<ScanResult[]>([]);
  const [automations, setAutomations] = useState<Automation[]>([
    { id: '1', name: 'Risk Alert', trigger: 'Scan Score < 70', action: 'Email Owner', active: true },
    { id: '2', name: 'Monthly Report', trigger: 'First of Month', action: 'Export PDF', active: false }
  ]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleLogin = (email: string) => {
    setUser({ email, isPro: false, name: email.split('@')[0] });
    setIsAuthenticated(true);
    setShowAuth(false);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setActiveTab('dashboard');
  };

  const addScan = (scan: ScanResult) => {
    setScans(prev => [scan, ...prev]);
  };

  if (!isAuthenticated && !showAuth) {
    return <Landing onStart={() => setShowAuth(true)} />;
  }

  if (!isAuthenticated && showAuth) {
    return <Auth onLogin={handleLogin} onBack={() => setShowAuth(false)} />;
  }

  return (
    <Layout 
      user={user} 
      onLogout={handleLogout} 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
      darkMode={darkMode}
      toggleDarkMode={() => setDarkMode(!darkMode)}
    >
      {activeTab === 'dashboard' && (
        <Dashboard 
          scans={scans} 
          user={user!} 
          onNavigateToScan={() => setActiveTab('scan')} 
        />
      )}
      {activeTab === 'scan' && <Scan addScan={addScan} isPro={user?.isPro || false} />}
      {activeTab === 'automations' && <Automations automations={automations} setAutomations={setAutomations} />}
      {activeTab === 'settings' && (
        <div className="max-w-2xl mx-auto bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-6 dark:text-white">Account Settings</h2>
          <div className="space-y-6">
             <div className="flex justify-between items-center pb-6 border-b dark:border-slate-700">
               <div>
                 <p className="font-semibold dark:text-white">Subscription Plan</p>
                 <p className="text-gray-500">{user?.isPro ? 'Pro Plan ($29/mo)' : 'Free Basic Plan'}</p>
               </div>
               {!user?.isPro && (
                 <button className="px-4 py-2 bg-primary text-white rounded-lg font-medium">Upgrade</button>
               )}
             </div>
             <div className="flex justify-between items-center pb-6 border-b dark:border-slate-700">
               <div>
                 <p className="font-semibold dark:text-white">API Connection</p>
                 <p className="text-gray-500">Connect your cloud storage for auto-scans</p>
               </div>
               <button className="px-4 py-2 border border-gray-200 dark:border-slate-600 dark:text-white rounded-lg font-medium">Connect</button>
             </div>
             <div className="flex justify-between items-center">
               <div>
                 <p className="font-semibold dark:text-white">Language</p>
                 <p className="text-gray-500">English (Global)</p>
               </div>
               <select className="bg-transparent border-none focus:ring-0 font-medium dark:text-white">
                 <option>English</option>
                 <option>Portuguese</option>
                 <option>Spanish</option>
               </select>
             </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
