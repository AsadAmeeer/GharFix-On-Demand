import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useParams, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeModeProvider } from './context/ThemeContext';
import { ROLES, getRoleHomePath } from './utils/rbac';
import GharFixPreloader from './components/GharFixPreloader';
import './styles/global.css';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Workers from './pages/Workers';
import WorkerProfile from './pages/WorkerProfile';
import Booking from './pages/Booking';
import MyBookings from './pages/MyBookings';
import Messages from './pages/Messages';
import AdminDashboard from './pages/AdminDashboard';
import MessageNotifier from './components/MessageNotifier';
import About from './pages/About';
import PrivateRoute from './components/PrivateRoute';
import PublicOnlyRoute from './components/PublicOnlyRoute';

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, search]);
  return null;
}

function RoleDashboardRedirect() {
  const { user } = useAuth();
  return <Navigate to={getRoleHomePath(user?.role)} replace />;
}

function WorkersBrowseGuard({ children }) {
  const { user, loading } = useAuth();
  if (!loading && user?.role === ROLES.WORKER) {
    return <Navigate to={getRoleHomePath(ROLES.WORKER)} replace />;
  }
  return children;
}

function WorkerProfileGuard({ children }) {
  const { user, loading } = useAuth();
  const { id } = useParams();
  if (!loading && user?.role === ROLES.WORKER && String(user.id) !== String(id)) {
    return <Navigate to={getRoleHomePath(ROLES.WORKER)} replace />;
  }
  return children;
}

function AppContent() {
  const { loading: authLoading } = useAuth();
  const [assetsReady, setAssetsReady] = useState(
    () => document.readyState === 'complete'
  );

  useEffect(() => {
    let active = true;

    const initializeApp = async () => {
      if (document.readyState !== 'complete') {
        await new Promise((resolve) => {
          window.addEventListener('load', resolve, { once: true });
        });
      }
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      if (active) {
        setAssetsReady(true);
      }
    };

    initializeApp();
    return () => {
      active = false;
    };
  }, []);

  const isInitializing = authLoading || !assetsReady;

  return (
    <>
      <GharFixPreloader isLoading={isInitializing} />
      <Router>
          <ScrollToTop />
          <MessageNotifier />
          <Routes>
            <Route
              path="/"
              element={
                <PublicOnlyRoute>
                  <Home />
                </PublicOnlyRoute>
              }
            />
            <Route path="/about" element={<About />} />
            <Route
              path="/login"
              element={
                <PublicOnlyRoute>
                  <Login />
                </PublicOnlyRoute>
              }
            />
            <Route
              path="/register"
              element={
                <PublicOnlyRoute>
                  <Register />
                </PublicOnlyRoute>
              }
            />
            <Route
              path="/workers"
              element={
                <WorkersBrowseGuard>
                  <Workers />
                </WorkersBrowseGuard>
              }
            />
            <Route
              path="/workers/:id"
              element={
                <WorkerProfileGuard>
                  <WorkerProfile />
                </WorkerProfileGuard>
              }
            />
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <RoleDashboardRedirect />
                </PrivateRoute>
              }
            />
            <Route
              path="/customer/dashboard"
              element={
                <PrivateRoute allowedRoles={[ROLES.CUSTOMER]}>
                  <Dashboard dashboardRole={ROLES.CUSTOMER} />
                </PrivateRoute>
              }
            />
            <Route
              path="/worker/dashboard"
              element={
                <PrivateRoute allowedRoles={[ROLES.WORKER]}>
                  <Dashboard dashboardRole={ROLES.WORKER} />
                </PrivateRoute>
              }
            />
            <Route
              path="/booking/:id"
              element={
                <PrivateRoute allowedRoles={[ROLES.CUSTOMER]}>
                  <Booking />
                </PrivateRoute>
              }
            />
            <Route
              path="/my-bookings"
              element={
                <PrivateRoute allowedRoles={[ROLES.CUSTOMER, ROLES.WORKER]}>
                  <MyBookings />
                </PrivateRoute>
              }
            />
            <Route
              path="/messages"
              element={
                <PrivateRoute allowedRoles={[ROLES.CUSTOMER, ROLES.WORKER, ROLES.ADMIN]}>
                  <Messages />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <PrivateRoute allowedRoles={[ROLES.ADMIN, ROLES.SUB_ADMIN]}>
                  <AdminDashboard />
                </PrivateRoute>
              }
            />
          </Routes>
        </Router>
    </>
  );
}

function App() {
  return (
    <ThemeModeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeModeProvider>
  );
}

export default App;