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
  ArrowUpRight,
  LogOut,
  LayoutDashboard,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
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
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(null);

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

  const categories = [
    {
      num: '01',
      title: 'Stage & Floral Architecture',
      discipline: 'Mandaps & Ambience',
      description:
        'Architectural mandap structures, royal entrance floral installations, ambient stage illumination, and bespoke thematic scenography.',
      icon: Crown,
      availability: 'Verified Decorators Available',
    },
    {
      num: '02',
      title: 'Haute Cuisine & Royal Banquets',
      discipline: 'Gastronomy & Catering',
      description:
        'Regional heritage thalis, international live interactive counters, curated dessert lounges, and certified hygienic service staff.',
      icon: Utensils,
      availability: 'Master Chefs & Catering Teams',
    },
    {
      num: '03',
      title: 'Cinematography & Visual Arts',
      discipline: '4K Film & Editorial Photography',
      description:
        'Candid wedding documentary, high-definition 4K cinematic storytelling, drone venue perspectives, and editorial portrait albums.',
      icon: Camera,
      availability: 'Certified Visual Studios',
    },
    {
      num: '04',
      title: 'Sound Production & Sangeet',
      discipline: 'Live Acoustics & Soundscapes',
      description:
        'Concert-grade sound line arrays, high-energy wedding dhol ensembles, live regional folk musicians, and premier event DJs.',
      icon: Music,
      availability: 'Live Sound Artists Ready',
    },
    {
      num: '05',
      title: 'Heritage Palaces & Grand Estates',
      discipline: 'Venues & Royal Lawns',
      description:
        'Historic havelis, luxury 5-star ballroom suites, waterfront celebration lawns, and premier destination estates.',
      icon: Building2,
      availability: 'Premier Venue Directory',
    },
    {
      num: '06',
      title: 'Full Event Management & Logistics',
      discipline: 'End-to-End Orchestration',
      description:
        'Experienced wedding planners, guest hospitality coordinators, vendor logistics managers, and multi-day itinerary directors.',
      icon: Layers,
      availability: 'Executive Production Teams',
    },
  ];

  const protocolSteps = [
    {
      act: '01',
      tag: 'AUTHENTIC ONBOARDING',
      title: 'Verified Credential Entry',
      summary:
        'Hosts register directly while event specialists authenticate their business via government ID and AI OCR verification to protect community trust.',
    },
    {
      act: '02',
      tag: 'EDITORIAL CURATION',
      title: 'Inspect Authentic Portfolios',
      summary:
        'Browse genuine past event galleries, verified service offerings, price transparent packages, and authenticated customer reviews.',
    },
    {
      act: '03',
      tag: 'DIRECT COLLABORATION',
      title: 'Zero Intermediary Commissions',
      summary:
        'Coordinate directly between host and service vendor. No hidden cuts, no inflated middleman broker fees, and no artificial markups.',
    },
  ];

  return (
    <div
      className={`min-h-[calc(100vh-5rem)] w-full max-w-full overflow-x-hidden transition-colors duration-300 font-sans ${
        isDark ? 'bg-[#111312] text-[#E2E8E4]' : 'bg-[#F4F7F5] text-[#111614]'
      }`}
    >
      {/* ========================================================= */}
      {/* 1. TOP EDITORIAL RUNNER                                   */}
      {/* ========================================================= */}
      <div
        className={`w-full border-b text-xs uppercase tracking-wider py-2.5 px-4 sm:px-8 flex flex-wrap items-center justify-between gap-3 select-none ${
          isDark
            ? 'border-[#28332E] bg-[#151917] text-[#9FB3A8]'
            : 'border-[#D2DED6] bg-[#E8EFEA] text-[#3D5247]'
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-semibold text-emerald-600 dark:text-emerald-400">
            VOL. 26 // CURATED DIRECTORY
          </span>
          <span className="hidden sm:inline text-neutral-400 dark:text-neutral-600">|</span>
          <span className="hidden sm:inline font-medium">
            PAN-INDIA CELEBRATION VENDOR PLATFORM
          </span>
        </div>
        <div className="flex items-center gap-3 text-[11px] font-medium tracking-widest">
          <span>DELHI NCR</span>
          <span>•</span>
          <span>MUMBAI</span>
          <span>•</span>
          <span>JAIPUR</span>
          <span>•</span>
          <span>BENGALURU</span>
          <span>•</span>
          <span>UDAIPUR</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-16 space-y-20 sm:space-y-28">
        
        {/* ========================================================= */}
        {/* 2. THE EDITORIAL HERO SPREAD                              */}
        {/* ========================================================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-2 sm:pt-6">
          
          {/* Main Editorial Masthead (8 cols) */}
          <div className="lg:col-span-8 space-y-6 sm:space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold tracking-wider uppercase">
                <span>INDEX 00</span>
                <span>//</span>
                <span>THE CELEBRATION DIRECTORY</span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.12] text-neutral-900 dark:text-white">
                Discover Master Event Vendors for{' '}
                <span className="italic font-normal text-[#2A6756] dark:text-[#5E9E74] underline decoration-emerald-500/30 decoration-1 underline-offset-8">
                  Life's Greatest Celebrations.
                </span>
              </h1>
            </div>

            <p
              className={`text-base sm:text-lg max-w-2xl leading-relaxed font-normal ${
                isDark ? 'text-[#D0DCD5]' : 'text-[#2D4036]'
              }`}
            >
              UtsavHub is a curated editorial registry connecting hosts directly with India’s most
              distinguished wedding decorators, master caterers, cinematic photographers, and sound production artists —
              free from middleman agent fees and obscured markups.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {isLoggedIn ? (
                <>
                  <Link
                    to={isVendor ? '/vendor/dashboard' : '/customer/dashboard'}
                    state={{ allowedViaButton: true }}
                    className={`inline-flex items-center gap-3 px-8 py-3.5 rounded-sm text-xs font-bold tracking-wider uppercase transition-all duration-200 shadow-sm cursor-pointer ${
                      isDark
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                    }`}
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Go to My Dashboard</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-sm text-xs font-bold tracking-wider uppercase border transition-all duration-200 cursor-pointer ${
                      isDark
                        ? 'border-[#28332E] hover:border-[#5E9E74] text-[#E2E8E4] bg-[#181C1A]'
                        : 'border-[#D2DED6] hover:border-[#2A6756] text-[#2A6756] bg-white'
                    }`}
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/signup"
                    className={`inline-flex items-center gap-3 px-8 py-3.5 rounded-sm text-xs font-bold tracking-wider uppercase transition-all duration-200 shadow-sm cursor-pointer ${
                      isDark
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                    }`}
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Create Free Account</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>

                  <Link
                    to="/login"
                    className={`inline-flex items-center gap-3 px-7 py-3.5 rounded-sm text-xs font-bold tracking-wider uppercase border transition-all duration-200 cursor-pointer ${
                      isDark
                        ? 'border-[#28332E] hover:border-[#5E9E74] text-[#E2E8E4] bg-[#181C1A]'
                        : 'border-[#D2DED6] hover:border-[#2A6756] text-[#2A6756] bg-white'
                    }`}
                  >
                    <LogIn className="w-4 h-4 text-emerald-500" />
                    <span>Login to Portal</span>
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Right Column: Editorial Curation Manifesto (4 cols) */}
          <div
            className={`lg:col-span-4 border p-6 sm:p-8 space-y-6 rounded-sm ${
              isDark
                ? 'border-[#28332E] bg-[#171B19]'
                : 'border-[#D2DED6] bg-white shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between border-b pb-3 border-inherit">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                PLATFORM STANDARDS
              </span>
              <span className="text-xs font-semibold text-neutral-500">2026</span>
            </div>

            <div className="space-y-4 text-sm">
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Rule 01 — Verified Identity</span>
                </div>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-[#B2C5BC]' : 'text-[#445B4F]'}`}>
                  Vendor credentials, government IDs, and registered businesses are authenticated to ensure security.
                </p>
              </div>

              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Rule 02 — Zero Agent Markups</span>
                </div>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-[#B2C5BC]' : 'text-[#445B4F]'}`}>
                  Direct contact between hosts and vendors. No hidden fees or inflated commission cuts.
                </p>
              </div>

              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>Rule 03 — Curated Distinction</span>
                </div>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-[#B2C5BC]' : 'text-[#445B4F]'}`}>
                  From intimate sangeet ceremonies to grand 2,000-guest celebrations, discover verified specialists.
                </p>
              </div>
            </div>

            <div className={`pt-4 border-t border-inherit text-xs italic font-editorial leading-relaxed ${
              isDark ? 'text-[#92A79C]' : 'text-[#50685B]'
            }`}>
              "Every great celebration is built on trust, artistry, and seamless collaboration."
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. CATEGORY ROSTER (NO BENTO BOXES — EDITORIAL DIRECTORY)  */}
        {/* ========================================================= */}
        <section className="space-y-6">
          
          {/* Section Header */}
          <div className={`border-b pb-4 flex flex-col md:flex-row md:items-end justify-between gap-3 ${
            isDark ? 'border-[#28332E]' : 'border-[#D2DED6]'
          }`}>
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                [ SECTION 01 // DIRECTORY ROSTER ]
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
                Celebration Categories & Disciplines
              </h2>
            </div>
            <p className={`text-xs font-medium ${isDark ? 'text-[#9FB3A8]' : 'text-[#4D6458]'}`}>
              Verified event professionals available across primary service sectors
            </p>
          </div>

          {/* EDITORIAL LIST ROSTER (Replaces Bento Grid) */}
          <div className={`border-y divide-y transition-colors ${
            isDark
              ? 'border-[#28332E] divide-[#28332E]'
              : 'border-[#D2DED6] divide-[#D2DED6]'
          }`}>
            {categories.map((cat, idx) => {
              const IconComp = cat.icon;
              const isHovered = hoveredCategory === idx;
              return (
                <div
                  key={cat.num}
                  onMouseEnter={() => setHoveredCategory(idx)}
                  onMouseLeave={() => setHoveredCategory(null)}
                  className={`group py-6 sm:py-7 px-4 sm:px-6 transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-5 cursor-pointer ${
                    isDark
                      ? isHovered ? 'bg-[#181C1A]' : 'bg-transparent'
                      : isHovered ? 'bg-white shadow-sm' : 'bg-transparent'
                  }`}
                >
                  {/* Left: Number + Title */}
                  <div className="flex items-start sm:items-center gap-4 sm:gap-6 md:w-5/12">
                    <span className="text-sm font-bold tracking-wider text-emerald-600 dark:text-emerald-400 min-w-[2.5rem]">
                      [{cat.num}]
                    </span>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <IconComp className={`w-4 h-4 transition-colors ${
                          isHovered
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : isDark ? 'text-[#8EA397]' : 'text-[#5E796C]'
                        }`} />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                          {cat.discipline}
                        </span>
                      </div>
                      <h3 className="font-editorial text-xl sm:text-2xl font-bold group-hover:translate-x-1 transition-transform duration-200 text-neutral-900 dark:text-white">
                        {cat.title}
                      </h3>
                    </div>
                  </div>

                  {/* Center: Description (Clear & High Contrast) */}
                  <div className="md:w-5/12">
                    <p className={`text-xs sm:text-sm leading-relaxed ${
                      isDark ? 'text-[#BAC9C0]' : 'text-[#3E5549]'
                    }`}>
                      {cat.description}
                    </p>
                  </div>

                  {/* Right: Status Pill & Arrow */}
                  <div className="md:w-2/12 flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-0">
                    <span className={`text-xs font-semibold tracking-wider ${
                      isDark ? 'text-[#8FA599]' : 'text-[#4E6659]'
                    }`}>
                      {isLoggedIn ? 'Active In Portal' : 'Verified'}
                    </span>
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-200 ${
                      isHovered
                        ? 'border-emerald-500 bg-emerald-500 text-black dark:text-black'
                        : isDark
                        ? 'border-[#28332E] text-[#BAC9C0]'
                        : 'border-[#D2DED6] text-[#3E5549]'
                    }`}>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-1 flex items-center justify-between text-xs">
            <span className={isDark ? 'text-[#8EA397]' : 'text-[#5E796C]'}>
              • 6 Core Event Disciplines Listed
            </span>
            <span className={`font-semibold ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`}>
              {isLoggedIn ? 'Browse Directory in Dashboard' : 'Register to View Vendor Details'}
            </span>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 4. HOW IT WORKS (THE THREE-ACT PROCESS — NO BENTO BOXES)  */}
        {/* ========================================================= */}
        <section className={`border-t pt-12 space-y-8 ${
          isDark ? 'border-[#28332E]' : 'border-[#D2DED6]'
        }`}>
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              [ SECTION 02 // HOW IT WORKS ]
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              The Three-Act Process
            </h2>
            <p className={`text-xs sm:text-sm font-normal max-w-xl ${isDark ? 'text-[#BAC9C0]' : 'text-[#3E5549]'}`}>
              A transparent, structured workflow designed to safeguard both event planners and verified service professionals.
            </p>
          </div>

          {/* Three-Column Editorial Spread (Divided by hairline rules, not card boxes) */}
          <div className={`grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x border-y ${
            isDark
              ? 'border-[#28332E] divide-[#28332E]'
              : 'border-[#D2DED6] divide-[#D2DED6]'
          }`}>
            {protocolSteps.map((step) => (
              <div key={step.act} className="py-8 md:py-10 px-4 sm:px-8 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-editorial text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                    ACT {step.act}.
                  </span>
                  <span className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 border ${
                    isDark ? 'border-[#28332E] text-[#9FB3A8]' : 'border-[#D2DED6] text-[#445B4F]'
                  }`}>
                    {step.tag}
                  </span>
                </div>

                <h3 className="font-editorial text-xl font-bold text-neutral-900 dark:text-white">
                  {step.title}
                </h3>

                <p className={`text-xs sm:text-sm leading-relaxed ${
                  isDark ? 'text-[#BAC9C0]' : 'text-[#3E5549]'
                }`}>
                  {step.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* 5. DUAL EDITORIAL SPREAD (FOR HOSTS & FOR VENDORS)        */}
        {/* ========================================================= */}
        <section className={`border p-8 sm:p-12 rounded-sm ${
          isDark
            ? 'border-[#28332E] bg-[#161B18]'
            : 'border-[#D2DED6] bg-white shadow-sm'
        }`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 divide-y md:divide-y-0 md:divide-x divide-inherit">
            
            {/* Left: For Patrons & Event Hosts */}
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  FOR EVENT HOSTS & FAMILIES
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                  Planning a Wedding or Celebration?
                </h3>
              </div>

              <p className={`text-xs sm:text-sm leading-relaxed ${
                isDark ? 'text-[#BAC9C0]' : 'text-[#3E5549]'
              }`}>
                Sign up as a customer to browse vetted decorators, photographers, and caterers. Shortlist your favorites,
                verify authentic client reviews, and connect directly with specialists without commission markups.
              </p>

              <div>
                {isLoggedIn ? (
                  <Link
                    to={isVendor ? '/vendor/dashboard' : '/customer/dashboard'}
                    state={{ allowedViaButton: true }}
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-sm text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      isDark
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                    }`}
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Go to My Dashboard</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <Link
                    to="/signup"
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-sm text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      isDark
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                    }`}
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Register as a Host</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>

            {/* Right: For Verified Artisans & Vendors */}
            <div className="space-y-6 md:pl-12 pt-8 md:pt-0">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  FOR EVENT SPECIALISTS & VENDORS
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                  Are You an Event Specialist?
                </h3>
              </div>

              <p className={`text-xs sm:text-sm leading-relaxed ${
                isDark ? 'text-[#BAC9C0]' : 'text-[#3E5549]'
              }`}>
                Showcase your business across catering, decor, photography, or music. Complete your AI-assisted
                credential check, display verified client ratings, and receive direct inquiries from event hosts.
              </p>

              <div>
                {isVendor ? (
                  <Link
                    to="/vendor/dashboard"
                    state={{ allowedViaButton: true }}
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-sm text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      isDark
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                    }`}
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Manage Vendor Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <Link
                    to="/signup"
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-sm text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      isDark
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                    }`}
                  >
                    <Building2 className="w-4 h-4" />
                    <span>Register as a Vendor</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* 6. EDITORIAL FOOTER                                       */}
        {/* ========================================================= */}
        <footer className={`border-t pt-8 pb-6 space-y-6 ${
          isDark ? 'border-[#28332E]' : 'border-[#D2DED6]'
        }`}>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="font-editorial text-xl font-bold tracking-wider text-neutral-900 dark:text-white">
                UTSAV<span className="text-emerald-600 dark:text-emerald-400 font-normal italic">HUB</span>
              </span>
              <p className={`text-xs uppercase tracking-wider ${
                isDark ? 'text-[#8EA397]' : 'text-[#4A6356]'
              }`}>
                Curated Celebration Directory • Direct Host-to-Vendor Platform
              </p>
            </div>

            <div className="flex items-center gap-6 text-xs font-semibold uppercase tracking-wider">
              <Link to="/login" className="hover:text-emerald-500 transition-colors">
                Login
              </Link>
              <Link to="/signup" className="hover:text-emerald-500 transition-colors">
                Create Account
              </Link>
            </div>
          </div>

          <div className={`border-t pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs ${
            isDark ? 'border-[#28332E] text-[#7B9285]' : 'border-[#D2DED6] text-[#698174]'
          }`}>
            <span>© {new Date().getFullYear()} UtsavHub. All rights reserved.</span>
            <span>Designed with editorial restraint. Zero bento boxes.</span>
          </div>
        </footer>

      </div>
    </div>
  );
};

export default Home;
