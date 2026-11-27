import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import {
  User,
  Search,
  Bookmark,
  ShieldCheck,
  LogOut,
  ChevronRight,
  Sparkles,
  Menu,
  X,
  ArrowRight,
  CheckCircle2,
  Lock,
  LogIn
} from 'lucide-react';
import axios from 'axios';
import { CustomerRegistration } from '../CustomerRegistration';
import { VendorSearch } from '../VendorSearch';
import { Fav } from '../fav';
import { tokenStore } from '../tokenStore';
import { API_BASE_URL } from '../../config/api';

export type CustomerTab = 'profile' | 'search' | 'favs' | 'settings';

export interface CustomerDashProps {
  isDarkMode?: boolean;
  toggleDarkMode?: () => void;
}

export const CustomerDash: React.FC<CustomerDashProps> = ({
  isDarkMode: externalDarkMode,
  toggleDarkMode
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Theme resolution
  const isDark =
    externalDarkMode !== undefined
      ? externalDarkMode
      : typeof window !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : true;

  // Active tab synchronized with ?tab= search param
  const tabParam = searchParams.get('tab') as CustomerTab;
  const initialTab: CustomerTab = ['profile', 'search', 'favs', 'settings'].includes(tabParam)
    ? tabParam
    : 'profile';

  const [activeTab, setActiveTab] = useState<CustomerTab>(initialTab);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [userEmail, setUserEmail] = useState<string>('');
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);

  useEffect(() => {
    const token = tokenStore.getToken();
    const savedEmail = localStorage.getItem('user_email');

    if (token && savedEmail) {
      setUserEmail(savedEmail);
      localStorage.setItem('user_type', 'Customer');
      setShowAuthModal(false);
    } else {
      setShowAuthModal(true);
    }
  }, []);

  useEffect(() => {
    if (tabParam && ['profile', 'search', 'favs', 'settings'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [tabParam]);

  const handleTabChange = (tab: CustomerTab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
    setIsSidebarOpen(false);
  };

  const handleLogout = async () => {
    try {
      await axios.post(`${API_BASE_URL}/user/logout`, {}, { withCredentials: true });
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      tokenStore.clearToken();
      localStorage.removeItem('user_email');
      localStorage.removeItem('user_type');
      sessionStorage.clear();
      navigate('/');
    }
  };

  const navItems = [
    {
      id: 'profile' as CustomerTab,
      label: 'Profile',
      description: 'KYC & Personal Details',
      icon: User
    },
    {
      id: 'search' as CustomerTab,
      label: 'Search',
      description: 'Find & Filter Vendors',
      icon: Search
    },
    {
      id: 'favs' as CustomerTab,
      label: 'Favs',
      description: 'Saved Wishlist',
      icon: Bookmark
    },
    {
      id: 'settings' as CustomerTab,
      label: 'Settings',
      description: 'Security & Account',
      icon: ShieldCheck
    }
  ];

  return (
    <div
      className={`min-h-[calc(100vh-5rem)] flex flex-col transition-colors duration-300 ${
        isDark ? 'bg-[#111312] text-[#E2E8E4]' : 'bg-[#F4F7F5] text-[#111614]'
      }`}
    >
      {/* ========================================================================= */}
      {/* MAIN LAYOUT: SIDEBAR + INNER FRAMED CONTENT                               */}
      {/* ========================================================================= */}
      <div className="flex-1 flex flex-col md:flex-row relative overflow-hidden">
        {/* Mobile Backdrop */}
        {isSidebarOpen && (
          <div
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
          />
        )}

        {/* ----------------------------------------------------------------------- */}
        {/* LEFT SIDEBAR (Matching User's Sketch)                                   */}
        {/* ----------------------------------------------------------------------- */}
        <aside
          className={`fixed md:static top-0 bottom-0 left-0 z-30 w-64 md:w-60 lg:w-64 border-r p-4 flex flex-col gap-4 transition-transform duration-300 ${
            isDark
              ? 'bg-[#181C1A] border-[#28332E]'
              : 'bg-white border-[#D2DED6]'
          } ${
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
          }`}
        >
          {/* Top User Card (Visible immediately without scrolling down) */}
          <div
            className={`p-3.5 rounded-2xl border shadow-sm ${
              isDark
                ? 'bg-[#202623] border-[#28332E]'
                : 'bg-[#F4F7F5] border-[#D2DED6]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs uppercase shadow-sm shrink-0 ${
                isDark ? 'bg-[#5E9E74] text-[#111312]' : 'bg-[#2A6756] text-white'
              }`}>
                {userEmail ? userEmail.charAt(0) : 'C'}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold truncate leading-tight">
                  {userEmail || 'Active Customer'}
                </p>
                <p className={`text-[10px] truncate ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
                  UtsavHub Customer
                </p>
              </div>
            </div>
          </div>

          {/* Nav Items */}
          <div className="space-y-2">
            <div className="px-2 pb-1">
              <span
                className={`text-[10px] uppercase font-bold tracking-widest ${
                  isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                }`}
              >
                Customer Menu
              </span>
            </div>

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabChange(item.id)}
                  className={`w-full text-left px-3.5 py-3 rounded-2xl text-xs font-semibold transition-all flex items-center justify-between group cursor-pointer ${
                    isActive
                      ? isDark
                        ? 'bg-[#5E9E74] text-[#111312] shadow-sm font-bold'
                        : 'bg-[#2A6756] text-white shadow-sm font-bold'
                      : isDark
                      ? 'text-[#9AAEA3] hover:bg-[#202623] hover:text-[#E2E8E4]'
                      : 'text-[#4D6156] hover:bg-[#EAF3ED] hover:text-[#111614]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-1.5 rounded-xl transition-colors ${
                        isActive
                          ? isDark
                            ? 'bg-[#181C1A]/20 text-[#111312]'
                            : 'bg-white/20 text-white'
                          : isDark
                          ? 'bg-[#202623] text-[#5E9E74] group-hover:bg-[#28332E]'
                          : 'bg-[#EAF3ED] text-[#2A6756] group-hover:bg-[#D2DED6]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="leading-none text-xs">{item.label}</p>
                      <p
                        className={`text-[10px] mt-0.5 leading-tight ${
                          isActive
                            ? isDark
                              ? 'text-[#111312]/80'
                              : 'text-white/80'
                            : isDark
                            ? 'text-[#9AAEA3]/70'
                            : 'text-[#4D6156]/70'
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Arrow Indicator (from sketch) */}
                  <ChevronRight
                    className={`w-3.5 h-3.5 transition-transform ${
                      isActive ? 'translate-x-0.5' : 'opacity-40 group-hover:opacity-100'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </aside>

        {/* ----------------------------------------------------------------------- */}
        {/* RIGHT MAIN VIEW FRAME (Matching the Inner Frame in the Sketch)          */}
        {/* ----------------------------------------------------------------------- */}
        <main className="flex-1 p-3 sm:p-5 lg:p-6 overflow-y-auto">
          {/* Framed Inner Box from Sketch */}
          <div
            className={`min-h-[calc(100vh-8.5rem)] rounded-3xl border shadow-subtle-light dark:shadow-subtle-dark transition-all overflow-hidden flex flex-col ${
              isDark
                ? 'bg-[#181C1A] border-[#28332E]'
                : 'bg-white border-[#D2DED6]'
            }`}
          >
            {/* Top Header inside Framed Viewport */}
            <div
              className={`px-4 sm:px-6 py-3.5 border-b flex items-center justify-between transition-colors ${
                isDark
                  ? 'bg-[#141715] border-[#28332E]'
                  : 'bg-[#F4F7F5] border-[#D2DED6]'
              }`}
            >
              {/* Left: Mobile Toggle & Breadcrumb */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  className={`p-2 rounded-xl border md:hidden transition-colors ${
                    isDark
                      ? 'border-[#28332E] bg-[#202623] text-[#E2E8E4]'
                      : 'border-[#D2DED6] bg-white text-[#111614]'
                  }`}
                  aria-label="Toggle navigation"
                >
                  {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>

                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    isDark ? 'bg-[#5E9E74] text-[#111312]' : 'bg-[#2A6756] text-white'
                  }`}>
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    <span className={isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}>
                      Customer Portal
                    </span>
                    <ChevronRight className={`w-3 h-3 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                    <span className={`capitalize ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`}>{activeTab}</span>
                  </div>
                </div>
              </div>

              {/* Right: Logout Button */}
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={handleLogout}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                    isDark
                      ? 'border-red-900/40 bg-red-950/20 text-red-300 hover:bg-red-900/40'
                      : 'border-red-200 bg-red-50 text-red-700 hover:bg-red-100'
                  }`}
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            </div>

            {/* View Body */}
            <div className="flex-1 p-3 sm:p-6">
              {/* TAB 1: PROFILE */}
              {activeTab === 'profile' && (
                <div className="animate-fadeIn">
                  <CustomerRegistration isDarkMode={isDark} />
                </div>
              )}

              {/* TAB 2: SEARCH */}
              {activeTab === 'search' && (
                <div className="animate-fadeIn">
                  <VendorSearch isDarkMode={isDark} toggleDarkMode={toggleDarkMode} />
                </div>
              )}

              {/* TAB 3: FAVS */}
              {activeTab === 'favs' && (
                <div className="animate-fadeIn">
                  <Fav />
                </div>
              )}

              {/* TAB 4: SETTINGS */}
              {activeTab === 'settings' && (
                <div className="max-w-3xl mx-auto py-4 sm:py-6 space-y-6 animate-fadeIn">
                  {/* Grand Title Banner */}
                  <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b ${
                    isDark ? 'border-[#28332E]' : 'border-[#D2DED6]'
                  }`}>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                          isDark
                            ? 'bg-[#5E9E74]/15 text-[#5E9E74] border-[#5E9E74]/30'
                            : 'bg-[#2A6756]/10 text-[#2A6756] border-[#2A6756]/20'
                        }`}>
                          Account Protected
                        </span>
                      </div>
                      <h2 className={`text-2xl sm:text-3xl font-bold font-serif-luxury tracking-tight ${
                        isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
                      }`}>
                        Customer Security & Credentials
                      </h2>
                      <p className={`text-xs mt-1 ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
                        Manage your authenticated event planner credentials, password safety, and active sessions.
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold ${
                        isDark
                          ? 'bg-[#5E9E74]/10 border-[#5E9E74]/30 text-[#5E9E74]'
                          : 'bg-[#2A6756]/10 border-[#2A6756]/20 text-[#2A6756]'
                      }`}>
                        <ShieldCheck className="w-4 h-4" />
                        <span>Verified Account</span>
                      </div>
                    </div>
                  </div>

                  {/* Registered Identity Card */}
                  <div className={`p-5 sm:p-6 rounded-3xl border shadow-sm ${
                    isDark ? 'bg-[#141715] border-[#28332E]' : 'bg-[#F4F7F5] border-[#D2DED6]'
                  }`}>
                    <h3 className={`text-sm font-bold font-serif-luxury mb-3 flex items-center gap-2 ${
                      isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
                    }`}>
                      <User className="w-4 h-4" />
                      Account Identity
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className={`p-3.5 rounded-2xl border ${
                        isDark ? 'bg-[#181C1A] border-[#28332E]' : 'bg-white border-[#D2DED6]'
                      }`}>
                        <span className={`block text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
                          Registered Email
                        </span>
                        <p className="text-sm font-bold mt-1 truncate">{userEmail}</p>
                        <span className={`inline-flex items-center gap-1 text-[10px] font-semibold mt-1 ${
                          isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
                        }`}>
                          <CheckCircle2 className="w-3 h-3" /> Verified Host
                        </span>
                      </div>

                      <div className={`p-3.5 rounded-2xl border ${
                        isDark ? 'bg-[#181C1A] border-[#28332E]' : 'bg-white border-[#D2DED6]'
                      }`}>
                        <span className={`block text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
                          User Role
                        </span>
                        <p className={`text-sm font-bold mt-1 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`}>Customer / Event Host</p>
                        <span className={`inline-flex items-center gap-1 text-[10px] font-semibold mt-1 ${
                          isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
                        }`}>
                          ✨ Full Marketplace Access
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Password & Security Card */}
                  <div className={`p-5 sm:p-6 rounded-3xl border shadow-sm ${
                    isDark ? 'bg-[#141715] border-[#28332E]' : 'bg-[#F4F7F5] border-[#D2DED6]'
                  }`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h3 className={`text-sm font-bold font-serif-luxury mb-1 flex items-center gap-2 ${
                          isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
                        }`}>
                          <ShieldCheck className="w-4 h-4" />
                          Password & OTP Verification
                        </h3>
                        <p className={`text-xs max-w-md ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
                          Need to update your password? Use the secure OTP verification flow sent directly to your email.
                        </p>
                      </div>

                      <Link
                        to={`/forgotpassword?email=${encodeURIComponent(userEmail)}`}
                        state={{ allowedViaButton: true }}
                        className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold shadow-sm shrink-0 cursor-pointer transition-all ${
                          isDark
                            ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                            : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                        }`}
                      >
                        <span>Reset Password with OTP</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Session Sign Out */}
                  <div className={`p-5 sm:p-6 rounded-3xl border shadow-sm ${
                    isDark ? 'bg-red-950/20 border-red-900/40' : 'bg-red-50 border-red-200'
                  }`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h3 className="text-sm font-bold text-red-500 mb-1 flex items-center gap-2">
                          <LogOut className="w-4 h-4" />
                          Sign Out of Customer Account
                        </h3>
                        <p className={`text-xs ${isDark ? 'text-red-300/70' : 'text-red-700/80'}`}>
                          Terminates current customer session on this browser.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="px-5 py-2.5 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-700 text-white transition-colors shrink-0 shadow-sm cursor-pointer"
                      >
                        Log Out Now
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* "You Aren't Logged In" Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-fadeIn">
          <div
            className={`w-full max-w-md p-6 sm:p-8 rounded-3xl border shadow-2xl flex flex-col items-center text-center transition-all ${
              isDark
                ? 'bg-[#181C1A] border-[#28332E] text-[#E2E8E4]'
                : 'bg-white border-[#D2DED6] text-[#111614]'
            }`}
          >
            {/* Lock Icon */}
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${
              isDark ? 'bg-[#202623] text-[#5E9E74]' : 'bg-[#EAF3ED] text-[#2A6756]'
            }`}>
              <Lock className="w-8 h-8" />
            </div>

            <h3 className={`font-serif-luxury text-2xl font-bold ${
              isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
            }`}>
              You Aren't Logged In
            </h3>

            <p className={`text-xs mt-2.5 leading-relaxed max-w-sm ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
              You need an active authenticated session to access this customer dashboard and manage your wishlist or account details. Please log in to continue.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-center gap-3 w-full">
              <button
                type="button"
                onClick={() => navigate('/login', { state: { allowedViaButton: true } })}
                className={`w-full sm:flex-1 py-3 px-4 rounded-xl text-xs font-bold shadow-sm flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-all ${
                  isDark
                    ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                    : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                }`}
              >
                <LogIn className="w-4 h-4" />
                <span>Login Now</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/')}
                className={`w-full sm:flex-1 py-3 px-4 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  isDark
                    ? 'border-[#28332E] bg-[#202623] text-[#E2E8E4] hover:bg-[#28332E]'
                    : 'border-[#D2DED6] bg-neutral-100 text-[#4D6156] hover:bg-neutral-200'
                }`}
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerDash;
