
import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import Login from './views/Login';
import DashboardLayout from './components/Layout/DashboardLayout';
import Dashboard from './views/Dashboard';
import Items from './views/Items';
import POS from './views/POS';
import KDS from './views/KDS';
import DiningTables from './views/DiningTables';
import POSOrders from './views/POSOrders';
import OSS from './views/OSS';
import SettingsView from './views/Settings';
import ApiDocs from './views/ApiDocs';
import { User, UserRole } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  // Simple authentication simulation
  useEffect(() => {
    const savedUser = localStorage.getItem('foodscan_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('foodscan_user', JSON.stringify(userData));
    // Default redirects based on role
    if (userData.role === UserRole.CHEF) {
      navigate('/kds');
    } else if (userData.role === UserRole.POS_OPERATOR) {
      navigate('/pos');
    } else {
      navigate('/dashboard');
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('foodscan_user');
    navigate('/login');
  };

  return (
    <Routes>
      <Route path="/login" element={<Login onLogin={handleLogin} />} />
      
      {user ? (
        <Route element={<DashboardLayout user={user} onLogout={handleLogout} />}>
          <Route path="/dashboard" element={<Dashboard user={user} />} />
          <Route path="/items" element={<Items />} />
          <Route path="/tables" element={<DiningTables />} />
          <Route path="/pos" element={<POS user={user} />} />
          <Route path="/pos-orders" element={<POSOrders />} />
          <Route path="/kds" element={<KDS />} />
          <Route path="/oss" element={<OSS />} />
          <Route path="/api-docs" element={<ApiDocs />} />
          <Route path="/settings" element={<SettingsView />} />
          {/* Add more routes as needed */}
          <Route path="*" element={<Navigate to={user.role === UserRole.CHEF ? "/kds" : "/dashboard"} />} />
        </Route>
      ) : (
        <Route path="*" element={<Navigate to="/login" />} />
      )}
    </Routes>
  );
};

export default App;
