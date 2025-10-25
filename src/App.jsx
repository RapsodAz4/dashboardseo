import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import DashboardPage from './pages/DashboardPage';
import UsersPage from './pages/UsersPage';
import SettingsPage from './pages/SettingsPage';
import LoginPage from './pages/LoginPage';
import AddUserPage from './pages/AddUserPage'; // Import AddUserPage
import ChartsReportsPage from './pages/ChartsReportsPage'; // Import ChartsReportsPage
import SEOToolsPage from './pages/SEOToolsPage'; // Import SEOToolsPage
import CalendarPage from './pages/CalendarPage'; // Import CalendarPage
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import PrivateRoute from './components/PrivateRoute'; // Import PrivateRoute

function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(() => {
    const storedAuth = localStorage.getItem('isAuthenticated');
    return storedAuth === 'true';
  }); // Manage authentication state
  const navigate = useNavigate(); // Initialize useNavigate

  // Mock login function
  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('isAuthenticated', 'true');
    navigate('/'); // Redirect to dashboard after successful login
  };

  // Mock logout function
  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
    navigate('/login'); // Redirect to login page after logout
  };

  React.useEffect(() => {
    if (!isAuthenticated && window.location.pathname !== '/login') {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  return (
    <Routes>
      <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
      <Route
        path="/*"
        element={
          <PrivateRoute>
            <MainLayout onLogout={handleLogout}>
              <Routes>
                <Route index element={<DashboardPage />} />
                <Route path="users" element={<UsersPage />} />
                <Route path="users/add" element={<AddUserPage />} /> {/* Add route for AddUserPage */}
                <Route path="settings" element={<SettingsPage />} />
                <Route path="charts-reports" element={<ChartsReportsPage />} /> {/* Add route for ChartsReportsPage */}
                <Route path="seo-tools" element={<SEOToolsPage />} /> {/* Add route for SEOToolsPage */}
                <Route path="calendar" element={<CalendarPage />} /> {/* Add route for CalendarPage */}
                {/* Add more routes here as needed */}
              </Routes>
            </MainLayout>
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;
