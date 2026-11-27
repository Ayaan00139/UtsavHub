import React, { useState, useEffect } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  LogIn,
  UserPlus,
  Camera,
  Music,
  Utensils,
  Crown,
  Building2,
  Layers,
  Heart,
  ChevronRight,
  LogOut,
  LayoutDashboard
} from 'lucide-react';
import axios from 'axios';
import { tokenStore } from '../tokenStore';
import { API_BASE_URL } from '../../config/api';

interface HomeProps {
  isDarkMode?: boolean;
}

export const Home: React.FC<HomeProps> = ({ isDarkMode: externalDarkMode }) => {
  const outlet = useOutletContext<{ isDarkMode?: boolean }>();
  const isDark =
    externalDarkMode ??
    outlet?.isDarkMode ??
    (typeof window !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : true);

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [isVendor, setIsVendor] = useState<boolean>(false);

  useEffect(() => {
    const token = tokenStore.getToken();
    const email = localStorage.getItem('user_email');
    const uType = localStorage.getItem('user_type');

    if (token && email) {
      setIsLoggedIn(true);
      setIsVendor(Boolean(uType?.toLowerCase().includes('vendor')));
    } else {
      setIsLoggedIn(false);
      setIsVendor(false);
    }
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post(`${API_BASE_URL}/user/logout`, {}, { withCredentials: true });
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      tokenStore.clearToken();
      localStorage.removeItem('user_email');
      localStorage.removeItem('user_type');
      if (typeof window !== 'undefined') {
        sessionStorage.clear();
      }
      setIsLoggedIn(false);
      setIsVendor(false);
    }
  };

  const popularCategories = [
    {
      title: 'Stage & Floral Decor',
      description: 'Royal mandaps, entryway floral installations & architectural stage lighting.',
      icon: Crown,
      tag: 'Decor & Ambience',
    },
    {
      title: 'Gourmet Catering',
      description: 'Lavish multi-cuisine spreads, live chat counters & authentic regional delicacies.',
      icon: Utensils,
      tag: 'Food & Banquets',
    },
    {
      title: 'Cinematic Photography',
      description: 'Pre-wedding stories, candid 4K cinematography & drone venue capture.',
      icon: Camera,
      tag: 'Photo & Cinema',
    },
    {
      title: 'DJs, Sound & Sangeet',
      description: 'Concert-grade sound arrays, celebratory dhol, live bands & high-energy DJs.',
      icon: Music,
      tag: 'Music & Audio',
    },
    {
      title: 'Luxury Venues & Lawns',
      description: 'Heritage palaces, grand banquet halls & lush outdoor lawns.',
      icon: Building2,
      tag: 'Venues & Spaces',
    },
    {
      title: 'Full Event Management',
      description: 'End-to-end wedding planners, logistics coordinators & guest management.',
      icon: Layers,
      tag: 'End-to-End Planning',
    },
  ];

  const steps = [
    {
      step: '01',
      title: 'Create an Account',
      desc: 'Register as an event host or verified vendor to unlock marketplace access.',
    },
    {
      step: '02',
      title: 'Inspect Verified Profiles',
      desc: 'Browse authentic portfolios, verified government credentials, and client review scores.',
    },
    {
      step: '03',
      title: 'Connect & Celebrate',
      desc: 'Coordinate directly with top event specialists with zero hidden agent cuts or booking markups.',
    },
  ];

  return (
    <div
      className={`min-h-[calc(100vh-5rem)] w-full max-w-full overflow-x-hidden transition-colors duration-300 relative ${
        isDark ? 'bg-[#111312] text-[#E2E8E4]' : 'bg-[#F4F7F5] text-[#111614]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24 py-8 sm:py-16">
        
        {/* ========================================================= */}
        {/* HERO SECTION */}
        {/* ========================================================= */}
        <section className="text-center max-w-3xl mx-auto pt-6 sm:pt-12 space-y-6 animate-fade-in">
          
          {/* Main Headline */}
          <h1 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.15] sm:leading-[1.2]">
            Discover Master Event Vendors for{' '}
            <span className={isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}>
              Life’s Greatest Celebrations
            </span>
          </h1>

          {/* Subheading */}
          <p
            className={`text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-normal ${
              isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
            }`}
          >
            From grand palace weddings and sangeet nights to intimate celebrations, connect with
            curated decorators, caterers, photographers, and sound production artists across your city.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
            {isLoggedIn ? (
              <>
                <Link
                  to={isVendor ? '/vendor/dashboard' : '/customer/dashboard'}
                  state={{ allowedViaButton: true }}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl text-xs font-bold tracking-wide uppercase transition-all shadow-sm active:scale-95 cursor-pointer ${
                    isDark
                      ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                      : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Go to My Dashboard</span>
                  <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs font-bold tracking-wide uppercase border transition-all active:scale-95 cursor-pointer ${
                    isDark
                      ? 'border-[#28332E] bg-[#181C1A] hover:bg-[#202623] text-[#E2E8E4]'
                      : 'border-[#D2DED6] bg-white hover:bg-[#EAF3ED] text-[#2A6756]'
                  }`}
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/signup"
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl text-xs font-bold tracking-wide uppercase transition-all shadow-sm active:scale-95 cursor-pointer ${
                    isDark
                      ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                      : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Create Account</span>
                  <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                </Link>

                <Link
                  to="/login"
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs font-bold tracking-wide uppercase border transition-all active:scale-95 cursor-pointer ${
                    isDark
                      ? 'border-[#28332E] bg-[#181C1A] hover:bg-[#202623] text-[#E2E8E4]'
                      : 'border-[#D2DED6] bg-white hover:bg-[#EAF3ED] text-[#2A6756]'
                  }`}
                >
                  <LogIn className="w-3.5 h-3.5 text-[#5E9E74]" />
                  <span>Login to Portal</span>
                </Link>
              </>
            )}
          </div>
        </section>

        {/* ========================================================= */}
        {/* POPULAR CATEGORIES GRID */}
        {/* ========================================================= */}
        <section className="space-y-6">
          <div className={`flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b pb-4 ${
            isDark ? 'border-[#28332E]' : 'border-[#D2DED6]'
          }`}>
            <div>
              <span className={`text-[10px] font-bold uppercase tracking-wider ${
                isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
              }`}>
                Event Specializations
              </span>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold tracking-tight mt-0.5">
                Celebration Categories
              </h2>
            </div>
            <span
              className={`text-xs font-medium ${
                isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
              }`}
            >
              Exclusive access available for registered members
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {popularCategories.map((cat, idx) => {
              const IconComp = cat.icon;
              return (
                <div
                  key={idx}
                  className={`p-6 rounded-2xl border transition-all duration-200 flex flex-col justify-between group ${
                    isDark
                      ? 'bg-[#181C1A] border-[#28332E] hover:border-[#5E9E74]'
                      : 'bg-white border-[#D2DED6] hover:border-[#2A6756] shadow-sm'
                  }`}
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isDark
                          ? 'bg-[#202623] text-[#5E9E74]'
                          : 'bg-[#B8D5C4]/35 text-[#2A6756]'
                      }`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                          isDark
                            ? 'bg-[#111312] border-[#28332E] text-[#5E9E74]'
                            : 'bg-[#F4F7F5] border-[#D2DED6] text-[#2A6756]'
                        }`}
                      >
                        {cat.tag}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif-luxury text-base sm:text-lg font-bold">
                        {cat.title}
                      </h3>
                      <p
                        className={`text-xs mt-1.5 leading-relaxed ${
                          isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                        }`}
                      >
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  <div className={`pt-4 mt-3 border-t flex items-center justify-between text-[11px] ${
                    isDark ? 'border-[#28332E]' : 'border-neutral-100'
                  }`}>
                    <span className={`font-medium ${isDark ? 'text-[#9AAEA3]' : 'text-[#5E9E74]'}`}>
                      Verified Vendors Available
                    </span>
                    <span className={`font-semibold ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`}>
                      {isLoggedIn ? 'Active In Portal' : 'Login to View'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ========================================================= */}
        {/* HOW IT WORKS (3 SIMPLE STEPS) */}
        {/* ========================================================= */}
        <section
          className={`p-6 sm:p-10 rounded-2xl border ${
            isDark
              ? 'bg-[#181C1A] border-[#28332E]'
              : 'bg-white border-[#D2DED6] shadow-sm'
          }`}
        >
          <div className="text-center max-w-xl mx-auto space-y-2 mb-8 sm:mb-10">
            <span className={`text-[10px] font-bold uppercase tracking-widest ${
              isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
            }`}>
              Simple & Secure
            </span>
            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold">
              How UtsavHub Works
            </h2>
            <p className={`text-xs leading-relaxed ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
              Planning your dream celebration with security, transparency, and authenticated professionals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {steps.map((item, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-xl border flex flex-col justify-between space-y-3 ${
                  isDark
                    ? 'bg-[#111312] border-[#28332E]'
                    : 'bg-[#F4F7F5] border-[#D2DED6]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xl font-serif-luxury font-bold ${
                    isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
                  }`}>
                    {item.step}
                  </span>
                  <div className={`w-1.5 h-1.5 rounded-full ${
                    isDark ? 'bg-[#5E9E74]' : 'bg-[#2A6756]'
                  }`} />
                </div>
                <div>
                  <h4 className="font-serif-luxury text-sm font-bold mb-1">{item.title}</h4>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* DUAL PATHWAYS: FOR HOSTS & FOR VENDORS */}
        {/* ========================================================= */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* For Event Planners */}
          <div
            className={`p-7 sm:p-8 rounded-2xl border flex flex-col justify-between space-y-6 ${
              isDark ? 'bg-[#181C1A] border-[#28332E]' : 'bg-white border-[#D2DED6] shadow-sm'
            }`}
          >
            <div className="space-y-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                isDark ? 'bg-[#202623] text-[#5E9E74]' : 'bg-[#B8D5C4]/35 text-[#2A6756]'
              }`}>
                <Heart className="w-5 h-5" />
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wider ${
                isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
              }`}>
                For Hosts & Planners
              </span>
              <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold">
                Planning a Wedding or Gala?
              </h3>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
                Sign up as a customer to browse vetted specialists, shortlist favorites to your
                private wishlist, and contact vendors directly without hidden middleman commissions.
              </p>
            </div>

            <div>
              {isLoggedIn ? (
                <Link
                  to={isVendor ? '/vendor/dashboard' : '/customer/dashboard'}
                  state={{ allowedViaButton: true }}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    isDark
                      ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                      : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Go to My Dashboard</span>
                </Link>
              ) : (
                <Link
                  to="/signup"
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    isDark
                      ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                      : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                  }`}
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Create Customer Account</span>
                </Link>
              )}
            </div>
          </div>

          {/* For Service Providers */}
          <div
            className={`p-7 sm:p-8 rounded-2xl border flex flex-col justify-between space-y-6 ${
              isDark ? 'bg-[#181C1A] border-[#28332E]' : 'bg-white border-[#D2DED6] shadow-sm'
            }`}
          >
            <div className="space-y-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                isDark ? 'bg-[#202623] text-[#5E9E74]' : 'bg-[#B8D5C4]/35 text-[#2A6756]'
              }`}>
                <Building2 className="w-5 h-5" />
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wider ${
                isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
              }`}>
                For Event Professionals
              </span>
              <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold">
                Are You an Event Specialist?
              </h3>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
                List your decor, catering, photography, or audio business on UtsavHub. Gain verified
                credibility with hosts, showcase your service categories, and manage reviews.
              </p>
            </div>

            <div>
              {isVendor ? (
                <Link
                  to="/vendor/dashboard"
                  state={{ allowedViaButton: true }}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    isDark
                      ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                      : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Manage Vendor Profile</span>
                </Link>
              ) : (
                <Link
                  to="/signup"
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    isDark
                      ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                      : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Register as a Vendor</span>
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SIMPLE PROFESSIONAL FOOTER */}
        {/* ========================================================= */}
        <footer className={`pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs pb-4 ${
          isDark ? 'border-[#28332E]' : 'border-[#D2DED6]'
        }`}>
          <div className="flex items-center gap-2.5">
            <span className="font-serif-luxury font-bold text-sm tracking-wider">
              Utsav<span className={isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}>Hub</span>
            </span>
            <span className={`text-[11px] ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
              • Celebrations Crafted With Excellence
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px] font-medium">
            <Link to="/login" className="hover:underline transition-colors">
              Login
            </Link>
            <Link to="/signup" className="hover:underline transition-colors">
              Create Account
            </Link>
          </div>

          <p className={`text-[11px] ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
            © {new Date().getFullYear()} UtsavHub. All rights reserved.
          </p>
        </footer>

      </div>
    </div>
  );
};

export default Home;
