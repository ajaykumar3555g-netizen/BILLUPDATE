
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import UserLanding from './components/UserLanding';
import AdminDashboard from './components/AdminDashboard';
import AdminLogin from './components/AdminLogin';
import { UserResponse } from './types';
import { saveResponseToCloud, fetchAllResponses } from './services/databaseService';

const App: React.FC = () => {
  const [responses, setResponses] = useState<UserResponse[]>([]);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  // Load data initially and on any refresh request
  const loadData = async () => {
    const data = await fetchAllResponses();
    setResponses(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const addResponse = async (newResponse: Omit<UserResponse, 'id' | 'createdAt' | 'status'>) => {
    const fullResponse: UserResponse = {
      ...newResponse,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      status: 'new',
    };
    
    // Add to UI immediately for the user (though they won't see the list)
    setResponses(prev => [fullResponse, ...prev]);
    
    // Save to Cloud (Firebase)
    await saveResponseToCloud(fullResponse);
  };

  const updateResponseStatus = (id: string, status: UserResponse['status']) => {
    const updated = responses.map(r => r.id === id ? { ...r, status } : r);
    setResponses(updated);
    // Sync with local fallback
    localStorage.setItem('app_responses', JSON.stringify(updated));
  };

  const deleteResponse = (id: string) => {
    const updated = responses.filter(r => r.id !== id);
    setResponses(updated);
    localStorage.setItem('app_responses', JSON.stringify(updated));
  };

  return (
    <Router>
      <div className="min-h-screen bg-white font-sans">
        <main>
          <Routes>
            {/* 1. USER URL: https://yoursite.com/ */}
            <Route 
              path="/" 
              element={<UserLanding onSubmit={addResponse as any} />} 
            />

            {/* 2. ADMIN URL: https://yoursite.com/#/admin-secure-portal-2025 */}
            {/* Note: In HashRouter, the admin path starts after the # */}
            <Route 
              path="/admin-secure-portal-2025" 
              element={
                isAdminAuthenticated ? 
                <AdminDashboard 
                  responses={responses} 
                  onUpdateStatus={updateResponseStatus} 
                  onDelete={deleteResponse}
                /> : 
                <AdminLogin onLogin={() => setIsAdminAuthenticated(true)} />
              } 
            />

            {/* If someone types a wrong URL, go to User Page */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
