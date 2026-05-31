import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import api from './api';

// Layout & Core Feature Views
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Department from './components/Department';
import Employee from './components/Employee';
import Salary from './components/Salary';
import Report from './components/Report';
import Login from './components/Login';
import CreateAccount from './components/CreateAccount';

import './App.css';

function App() {
  const [user, setUser] = useState(null);

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
      setUser(null);
    } catch (err) {
      console.error("Logout runtime failure context:", err);
    }
  };

  const ProtectedRoute = ({ children }) => {
    return user ? children : <Navigate to="/login" replace />;
  };

  return (
    <Router>
      <div className={user ? "dashboard-container" : "auth-container"}>
        
        {/* Isolated Navigation View Component */}
        {user && <Navbar user={user} onLogout={handleLogout} />}

        {/* Dynamic App Workspace Viewport Container */}
        <main className={user ? "main-content-viewport" : ""}>
          <div className={user ? "dashboard-card-canvas" : ""}>
            <Routes>
              <Route path="/login" element={!user ? <Login onLoginSuccess={(u) => setUser(u)} /> : <Navigate to="/" />} />
              <Route path="/register" element={!user ? <CreateAccount /> : <Navigate to="/" />} />
              
              {/* Core Application Protected Path Index mapping down to Dashboard view */}
              <Route path="/" element={<ProtectedRoute><Dashboard user={user} /></ProtectedRoute>} />
              <Route path="/departments" element={<ProtectedRoute><Department /></ProtectedRoute>} />
              <Route path="/employees" element={<ProtectedRoute><Employee /></ProtectedRoute>} />
              <Route path="/salaries" element={<ProtectedRoute><Salary /></ProtectedRoute>} />
              <Route path="/reports" element={<ProtectedRoute><Report /></ProtectedRoute>} />
              
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>

      </div>
    </Router>
  );
}

export default App;