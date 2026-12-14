import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
  Sun, 
  Moon, 
  LogIn, 
  UserPlus,
  LayoutDashboard
} from 'lucide-react';
import { tokenStore } from '../tokenStore';

export interface NavbarProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  className?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ isDarkMode, toggleDarkMode, className = '' }) => {
  const location = useLocation();

  const [hasToken, setHasToken] = useState<boolean>(() => Boolean(tokenStore.getToken()));

  useEffect(() => {
    // Sync current token state on location change
    setHasToken(Boolean(tokenStore.getToken()));

    // Subscribe to immediate token state changes (login, logout, refresh)
    const unsubscribe = tokenStore.subscribe(() => {
      setHasToken(Boolean(tokenStore.getToken()));
    });

    return unsubscribe;
  }, [location.pathname]);

  const isDashboard =
    location.pathname.includes('/dashboard') || location.pathname.includes('-dash');
  const isSignup = location.pathname.startsWith('/signup');
  const isLogin = location.pathname.startsWith('/login') || location.pathname.startsWith('/main');

  const storedUserType = typeof window !== 'undefined' ? localStorage.getItem('user_type') : null;
  const isVendorContext =
    location.pathname.startsWith('/vendor') ||
    storedUserType?.toLowerCase() === 'vendor';

  const dashboardPath = isVendorContext ? '/vendor/dashboard' : '/customer/dashboard';

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-300 w-full max-w-full overflow-x-hidden ${
        isDarkMode
          ? 'bg-[#111312] text-[#E2E8E4]'
          : 'bg-[#F4F7F5] text-[#111614]'
      }`}
    >
      <header
        className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-300 w-full overflow-hidden ${
          isDarkMode
            ? 'bg-[#111312]/95 border-[#28332E]'
            : 'bg-[#F4F7F5]/95 border-[#D2DED6]'
        } ${className}`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4 w-full">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer select-none group min-w-0 shrink"
            title="Return to Home"
          >
            <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 shadow-sm shrink-0 ${
              isDarkMode ? 'bg-[#5E9E74] text-[#111312]' : 'bg-[#2A6756] text-white'
            }`}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 sm:w-6 sm:h-6"
                aria-hidden="true"
              >
                <path
                  d="M12 3.5C12 3.5 14.75 6.4 14.75 8.75C14.75 10.27 13.52 11.5 12 11.5C10.48 11.5 9.25 10.27 9.25 8.75C9.25 6.4 12 3.5 12 3.5Z"
                  fill="currentColor"
                />
                <path
                  d="M5 12.5C5 16.64 8.13 20 12 20C15.87 20 19 16.64 19 12.5H5Z"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <path
                  d="M8.5 20H15.5"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="min-w-0">
              <span
                className={`font-serif-luxury text-lg sm:text-xl font-bold tracking-wider ${
                  isDarkMode ? 'text-[#E2E8E4]' : 'text-[#111614]'
                }`}
              >
                Utsav<span className={isDarkMode ? 'text-[#5E9E74]' : 'text-[#2A6756]'}>Hub</span>
              </span>
              <p
                className={`hidden md:block text-[10px] font-medium tracking-widest uppercase truncate ${
                  isDarkMode ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                }`}
              >
                Discover Vendors Connect and Celebrate.
              </p>
            </div>
          </Link>

          {/* Action Buttons: Show Dashboard if token exists; otherwise show Login & Signup */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {hasToken ? (
              /* User is authenticated: Show Dashboard Button */
              <Link
                to={dashboardPath}
                state={{ allowedViaButton: true }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                  isDashboard
                    ? isDarkMode
                      ? 'border-[#5E9E74] bg-[#5E9E74]/15 text-[#5E9E74]'
                      : 'border-[#2A6756] bg-[#2A6756]/10 text-[#2A6756]'
                    : isDarkMode
                    ? 'border-[#28332E] bg-[#181C1A] text-[#E2E8E4] hover:border-[#5E9E74] hover:text-[#5E9E74]'
                    : 'border-[#D2DED6] bg-white text-[#2A6756] hover:border-[#5E9E74]'
                }`}
                title={isVendorContext ? 'Open Vendor Dashboard' : 'Open Customer Dashboard'}
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span className="hidden xs:inline sm:inline">Dashboard</span>
              </Link>
            ) : (
              /* User is not authenticated: Show Login and Signup Buttons */
              <>
                <Link
                  to="/login"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                    isLogin
                      ? isDarkMode
                        ? 'border-[#5E9E74] bg-[#5E9E74]/15 text-[#5E9E74]'
                        : 'border-[#2A6756] bg-[#2A6756]/10 text-[#2A6756]'
                      : isDarkMode
                      ? 'border-[#28332E] bg-[#181C1A] text-[#E2E8E4] hover:border-[#5E9E74] hover:text-[#5E9E74]'
                      : 'border-[#D2DED6] bg-white text-[#2A6756] hover:border-[#5E9E74]'
                  }`}
                  title="Login to Portal"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span className="hidden xs:inline sm:inline">Login</span>
                </Link>

                <Link
                  to="/signup"
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all shadow-sm active:scale-95 ${
                    isSignup
                      ? isDarkMode
                        ? 'bg-[#6EB586] text-[#111312] ring-2 ring-[#5E9E74]'
                        : 'bg-[#205144] text-white ring-2 ring-[#2A6756]'
                      : isDarkMode
                      ? 'bg-[#5E9E74] text-[#111312] hover:bg-[#6EB586]'
                      : 'bg-[#2A6756] text-white hover:bg-[#205144]'
                  }`}
                  title="Create a New Account"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span className="hidden xs:inline sm:inline">Signup</span>
                </Link>
              </>
            )}

            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleDarkMode}
              className={`p-2 rounded-xl border transition-all ${
                isDarkMode
                  ? 'border-[#28332E] bg-[#181C1A] text-[#5E9E74] hover:bg-[#202623]'
                  : 'border-[#D2DED6] bg-white text-[#2A6756] hover:bg-[#EAF3ED]'
              }`}
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Routed child pages */}
      <main className={`flex-1 relative w-full max-w-full overflow-x-hidden ${isDashboard ? '' : 'py-4 sm:py-8'}`}>
        <Outlet context={{ isDarkMode, toggleDarkMode }} />
      </main>
    </div>
  );
};

export default Navbar;
