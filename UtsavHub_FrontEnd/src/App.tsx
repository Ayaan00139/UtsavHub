import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation, Outlet } from 'react-router-dom';
import axios from 'axios';
import { Navbar } from './components/Navbar/Navbar';
import { Home } from './components/Home';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import { ForgotPassword } from './components/ForgotPassword';
import { VendorRegistration } from './components/VendorRegistration';
import { CustomerRegistration } from './components/CustomerRegistration';
import { VendorSearch } from './components/VendorSearch';
import { Fav } from './components/fav';
import { CustomerDash } from './components/CustomerDash';
import { VendorDash } from './components/VendorDash';
import { tokenStore } from './components/tokenStore';
import { API_BASE_URL } from './config/api';

export const App: React.FC = () => {
  const [isAuthChecking, setIsAuthChecking] = useState<boolean>(true);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('jashn_theme');
      if (stored) return stored === 'dark';
      return document.documentElement.classList.contains('dark');
    }
    return true; // Default to dark for the luxurious black theme
  });

  // Check once on app launch / reload if a valid refreshToken cookie exists
  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await axios.post(`${API_BASE_URL}/user/genToken`);
        if (res.data?.accessToken) {
          tokenStore.saveToken(res.data.accessToken);
        }
      } catch (err) {
        // No valid session cookie found; user remains guest
        tokenStore.clearToken();
      } finally {
        setIsAuthChecking(false);
      }
    };

    checkSession();
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('jashn_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('jashn_theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  const DashboardRedirect: React.FC = () => {
    const userType = typeof window !== 'undefined' ? localStorage.getItem('user_type') : null;
    const isVendor = userType?.toLowerCase().includes('vendor');
    return <Navigate to={isVendor ? '/vendor/dashboard' : '/customer/dashboard'} replace />;
  };

  // Route Guard: requires in-app button navigation (blocks direct URL typing; preserves refresh via sessionStorage)
  const RequireButtonNav: React.FC = () => {
    const location = useLocation();
    const storageKey = `allowed_nav_${location.pathname}`;

    const isAllowed = Boolean(
      (location.state as any)?.allowedViaButton ||
      (typeof window !== 'undefined' && sessionStorage.getItem(storageKey))
    );

    useEffect(() => {
      if ((location.state as any)?.allowedViaButton && typeof window !== 'undefined') {
        sessionStorage.setItem(storageKey, 'true');
      }
    }, [location.pathname, location.state, storageKey]);

    if (!isAllowed) {
      return <Navigate to="/" replace />;
    }

    return <Outlet />;
  };

  if (isAuthChecking) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDarkMode ? 'bg-[#111312]' : 'bg-[#F4F7F5]'}`}>
        <div className={`w-8 h-8 border-2 ${isDarkMode ? 'border-[#5E9E74]' : 'border-[#2A6756]'} border-t-transparent rounded-full animate-spin`} />
      </div>
    );
  }

  return (
    <Routes>
      {/* Navbar used directly as the persistent layout route element */}
      <Route element={<Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />}>
        {/* Black Home Page: empty with just the navbar */}
        <Route
          path="/"
          element={<Home isDarkMode={isDarkMode} />}
        />
        {/* Dedicated Login Page (Main.tsx specification from wireframe) */}
        <Route
          path="/login"
          element={<Login isDarkMode={isDarkMode} />}
        />
        <Route
          path="/main"
          element={<Login isDarkMode={isDarkMode} />}
        />

        {/* Dedicated Signup Page (Signup.tsx specification from wireframe) */}
        <Route
          path="/signup"
          element={<Signup isDarkMode={isDarkMode} />}
        />

        {/* Protected routes requiring button/link navigation (blocked on direct address bar typing) */}
        <Route element={<RequireButtonNav />}>
          {/* Forgot / Reset Password Page */}
          <Route
            path="/forgotpassword"
            element={<ForgotPassword isDarkMode={isDarkMode} />}
          />
          <Route
            path="/forgot-password"
            element={<Navigate to="/forgotpassword" replace />}
          />

          {/* Dashboards */}
          <Route
            path="/dashboard"
            element={<DashboardRedirect />}
          />
          <Route
            path="/customer/dashboard"
            element={
              <CustomerDash
                isDarkMode={isDarkMode}
                toggleDarkMode={toggleDarkMode}
              />
            }
          />
          <Route
            path="/customer-dash"
            element={
              <CustomerDash
                isDarkMode={isDarkMode}
                toggleDarkMode={toggleDarkMode}
              />
            }
          />
          <Route
            path="/citizen/dashboard"
            element={<Navigate to="/customer/dashboard" replace />}
          />
          <Route
            path="/citizen-dash"
            element={<Navigate to="/customer/dashboard" replace />}
          />
          <Route
            path="/vendor/dashboard"
            element={
              <VendorDash
                isDarkMode={isDarkMode}
                toggleDarkMode={toggleDarkMode}
              />
            }
          />
          <Route
            path="/vendor-dash"
            element={
              <VendorDash
                isDarkMode={isDarkMode}
                toggleDarkMode={toggleDarkMode}
              />
            }
          />

          {/* Customer Registration Routes */}
          <Route
            path="/customer"
            element={
              <CustomerRegistration
                isDarkMode={isDarkMode}
                toggleDarkMode={toggleDarkMode}
              />
            }
          />
          <Route
            path="/citizen"
            element={<Navigate to="/customer" replace />}
          />

          {/* Existing Vendor Registration Routes */}
          <Route
            path="/customer/search"
            element={
              <VendorSearch
                isDarkMode={isDarkMode}
                toggleDarkMode={toggleDarkMode}
              />
            }
          />
          <Route
            path="/vendor"
            element={
              <VendorRegistration
                isDarkMode={isDarkMode}
                toggleDarkMode={toggleDarkMode}
              />
            }
          />
          <Route
            path="/find-vendors"
            element={
              <VendorSearch
                isDarkMode={isDarkMode}
                toggleDarkMode={toggleDarkMode}
              />
            }
          />

          {/* Existing Favorites Routes */}
          <Route
            path="/favs"
            element={<Fav />}
          />
        </Route>
      </Route>

      {/* Fallback route */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
};

export default App;
