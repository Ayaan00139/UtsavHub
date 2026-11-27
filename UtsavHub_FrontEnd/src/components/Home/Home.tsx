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
      description: 'Sculpted floral canopies, architectural lighting, royal mandaps, and bespoke scenic design.',
      icon: Crown,
      availability: 'Verified Decorators Available',
    },
    {
      num: '02',
      title: 'Haute Cuisine & Royal Banquets',
      discipline: 'Gastronomy & Catering',
      description: 'Regional heritage feasts, international live theatrical counters, and artisanal confectionery.',
      icon: Utensils,
      availability: 'Master Chefs & Banquets',
    },
    {
      num: '03',
      title: 'Cinematography & Visual Arts',
      discipline: '4K Film & Editorial Stills',
      description: 'Candid pre-wedding narratives, full-spectrum 4K cinematic reels, and drone venue capture.',
      icon: Camera,
      availability: 'Award-Winning Lens Studios',
    },
    {
      num: '04',
      title: 'Acoustic Engineering & Sangeet',
      discipline: 'Live Artists & Soundscapes',
      description: 'Concert-grade acoustic line arrays, celebratory Punjabi dhol, live fusion bands, and premier DJs.',
      icon: Music,
      availability: 'Live Sound Artists Ready',
    },
    {
      num: '05',
      title: 'Heritage Palaces & Grand Estates',
      discipline: 'Venues & Royal Lawns',
      description: 'Ancestral havelis, luxury five-star banquet salons, and lakeside destination lawns.',
      icon: Building2,
      availability: 'Premier Venue Directory',
    },
    {
      num: '06',
      title: 'Full-Scale Production & Logistics',
      discipline: 'End-to-End Orchestration',
      description: 'Master wedding planners, hospitality coordinators, VIP protocol, and seamless multi-day itineraries.',
      icon: Layers,
      availability: 'Executive Production Studios',
    },
  ];

  const protocolSteps = [
    {
      roman: 'I',
      tag: 'AUTHENTIC REGISTRATION',
      title: 'Sovereign Credential Entry',
      summary: 'Hosts and specialists register verified accounts. Vendors submit authenticated government credentials to maintain platform integrity.',
    },
    {
      roman: 'II',
      tag: 'EDITORIAL CURATION',
      title: 'Inspect Authenticated Portfolios',
      summary: 'Peruse real past wedding portfolios, verified vendor milestones, pricing clarity, and genuine verified patron testimonials.',
    },
    {
      roman: 'III',
      tag: 'DIRECT ALLIANCE',
      title: 'Middleman-Free Coordination',
      summary: 'Connect directly with master craftsmen. No hidden commissions, no artificial agent markups, pure celebratory artistry.',
    },
  ];

  return (
    <div
      className={`min-h-[calc(100vh-5rem)] w-full max-w-full overflow-x-hidden transition-colors duration-300 font-sans ${
        isDark ? 'bg-[#111312] text-[#E2E8E4]' : 'bg-[#F4F7F5] text-[#111614]'
      }`}
    >
      {/* ========================================================= */}
      {/* 1. TOP EDITORIAL RUNNER / MARQUEE RIBBON                  */}
      {/* ========================================================= */}
      <div
        className={`w-full border-b text-[11px] tracking-widest uppercase font-mono py-2.5 px-4 sm:px-8 flex flex-wrap items-center justify-between gap-2 select-none ${
          isDark
            ? 'border-[#28332E] bg-[#141816] text-[#8EA397]'
            : 'border-[#D2DED6] bg-[#EBF1ED] text-[#4A6356]'
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-semibold text-emerald-500 dark:text-emerald-400">VOL. 26 // 2026 EDITION</span>
          <span className="hidden sm:inline text-neutral-500">|</span>
          <span className="hidden sm:inline">PAN-INDIA CURATED CELEBRATION GUILD</span>
        </div>
        <div className="flex items-center gap-4 text-[10px]">
          <span>MUMBAI</span>
          <span>•</span>
          <span>DELHI NCR</span>
          <span>•</span>
          <span>JAIPUR</span>
          <span>•</span>
          <span>BENGALURU</span>
          <span>•</span>
          <span>UDAIPUR</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-16 space-y-24 sm:space-y-32">
        
        {/* ========================================================= */}
        {/* 2. THE EDITORIAL HERO SPREAD (Asymmetrical, High Fashion) */}
        {/* ========================================================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start pt-4 sm:pt-8">
          
          {/* Main Editorial Column */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs tracking-widest uppercase px-2 py-0.5 border border-emerald-500/30 text-emerald-500 dark:text-emerald-400">
                  INDEX NO. 00 // THE ATELIER ARCHIVE
                </span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.08] text-balance">
                Where Grand Festivity Meets Its{' '}
                <span className="font-serif italic font-light underline decoration-emerald-500/40 decoration-1 underline-offset-8">
                  Master Artisans.
                </span>
              </h1>
            </div>

            <p
              className={`text-base sm:text-lg max-w-2xl leading-relaxed font-light ${
                isDark ? 'text-[#A2B5AB]' : 'text-[#3E5247]'
              }`}
            >
              UtsavHub is a curated editorial registry honoring India’s most distinguished celebration
              specialists. Connect directly with visionary floral architects, royal banquets, candid
              cinematographers, and live acoustic artists — without middleman markups or obscured contracts.
            </p>

            {/* Editorial Action Bar */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {isLoggedIn ? (
                <>
                  <Link
                    to={isVendor ? '/vendor/dashboard' : '/customer/dashboard'}
                    state={{ allowedViaButton: true }}
                    className={`inline-flex items-center gap-3 px-8 py-4 text-xs font-semibold tracking-widest uppercase transition-all duration-200 cursor-pointer ${
                      isDark
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white shadow-sm'
                    }`}
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Access Private Dashboard</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className={`inline-flex items-center gap-2 px-6 py-4 text-xs font-semibold tracking-widest uppercase border transition-all duration-200 cursor-pointer ${
                      isDark
                        ? 'border-[#28332E] hover:border-[#5E9E74] text-[#E2E8E4]'
                        : 'border-[#D2DED6] hover:border-[#2A6756] text-[#2A6756]'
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
                    className={`inline-flex items-center gap-3 px-8 py-4 text-xs font-semibold tracking-widest uppercase transition-all duration-200 cursor-pointer ${
                      isDark
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white shadow-sm'
                    }`}
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Enter The Collective</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>

                  <Link
                    to="/login"
                    className={`inline-flex items-center gap-3 px-7 py-4 text-xs font-semibold tracking-widest uppercase border transition-all duration-200 cursor-pointer ${
                      isDark
                        ? 'border-[#28332E] hover:border-[#5E9E74] text-[#E2E8E4]'
                        : 'border-[#D2DED6] hover:border-[#2A6756] text-[#2A6756]'
                    }`}
                  >
                    <LogIn className="w-4 h-4 text-emerald-500" />
                    <span>Patron Login</span>
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Right Editorial Dispatch Panel (Magazine Side-Spread) */}
          <div
            className={`lg:col-span-4 border p-6 sm:p-8 space-y-6 ${
              isDark
                ? 'border-[#28332E] bg-[#161A18]/60 backdrop-blur-sm'
                : 'border-[#D2DED6] bg-[#FFFFFF] shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between border-b pb-3 border-inherit">
              <span className="font-mono text-[10px] tracking-widest uppercase text-emerald-500">
                DISPATCH // CURATION PRINCIPLES
              </span>
              <span className="text-[11px] font-mono text-neutral-500">2026.01</span>
            </div>

            {/* Principles List */}
            <div className="space-y-5 text-xs">
              <div className="space-y-1">
                <div className="font-mono text-[10px] text-emerald-500 uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Rule 01 — Sovereign Verification</span>
                </div>
                <p className={`font-light leading-relaxed ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
                  Every artisan portfolio is cross-verified via government identity & authentic past wedding reels.
                </p>
              </div>

              <div className="space-y-1">
                <div className="font-mono text-[10px] text-emerald-500 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Rule 02 — Zero Intermediaries</span>
                </div>
                <p className={`font-light leading-relaxed ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
                  Direct negotiation between the host and the creative team. Zero artificial markups or hidden fees.
                </p>
              </div>

              <div className="space-y-1">
                <div className="font-mono text-[10px] text-emerald-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Rule 03 — Curated Distinction</span>
                </div>
                <p className={`font-light leading-relaxed ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
                  From intimate Sufi sangeets to palatial 3,000-guest receptions, find masters tailored to your scale.
                </p>
              </div>
            </div>

            <div className={`pt-4 border-t border-inherit text-xs italic font-serif leading-relaxed ${
              isDark ? 'text-[#7D9185]' : 'text-[#63796E]'
            }`}>
              "A celebration is an ephemeral monument of family, joy, and culture. We honor the craftsmen who build it."
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. CATEGORY ROSTER (NO BENTO BOXES — EDITORIAL INDEX)     */}
        {/* ========================================================= */}
        <section className="space-y-8">
          
          {/* Section Masthead */}
          <div className={`border-b pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4 ${
            isDark ? 'border-[#28332E]' : 'border-[#D2DED6]'
          }`}>
            <div className="space-y-1">
              <span className="font-mono text-[10px] tracking-widest uppercase text-emerald-500 font-semibold">
                [ SECTION 01 // CATEGORICAL INDEX ]
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight">
                The Celebration Disciplines
              </h2>
            </div>
            <p className={`text-xs font-light max-w-md ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
              Browse the curated registry of verified event studios, artisanal catering houses, and technical sound engineers.
            </p>
          </div>

          {/* Editorial Roster List (High-End Table/Roster) */}
          <div className={`border-t divide-y ${
            isDark ? 'border-[#28332E] divide-[#28332E]' : 'border-[#D2DED6] divide-[#D2DED6]'
          }`}>
            {categories.map((cat, idx) => {
              const IconComp = cat.icon;
              const isHovered = hoveredCategory === idx;
              return (
                <div
                  key={cat.num}
                  onMouseEnter={() => setHoveredCategory(idx)}
                  onMouseLeave={() => setHoveredCategory(null)}
                  className={`group py-6 sm:py-8 px-3 sm:px-6 transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer ${
                    isDark
                      ? isHovered ? 'bg-[#181C1A]' : 'bg-transparent'
                      : isHovered ? 'bg-[#FFFFFF] shadow-sm' : 'bg-transparent'
                  }`}
                >
                  {/* Left: Index + Title */}
                  <div className="flex items-start sm:items-center gap-5 sm:gap-8 md:w-5/12">
                    <span className="font-mono text-sm tracking-wider text-emerald-500 font-medium">
                      [{cat.num}]
                    </span>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <IconComp className={`w-4 h-4 transition-colors ${
                          isHovered ? 'text-emerald-500' : isDark ? 'text-[#6F8278]' : 'text-[#879E92]'
                        }`} />
                        <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                          {cat.discipline}
                        </span>
                      </div>
                      <h3 className="font-editorial text-xl sm:text-2xl font-normal group-hover:translate-x-1 transition-transform duration-200">
                        {cat.title}
                      </h3>
                    </div>
                  </div>

                  {/* Center: Editorial Description */}
                  <div className="md:w-5/12">
                    <p className={`text-xs font-light leading-relaxed ${
                      isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                    }`}>
                      {cat.description}
                    </p>
                  </div>

                  {/* Right: Status & Action Link */}
                  <div className="md:w-2/12 flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-0">
                    <span className={`text-[11px] font-mono tracking-wider ${
                      isDark ? 'text-[#6F8278]' : 'text-[#879E92]'
                    }`}>
                      {isLoggedIn ? 'ACTIVE GUILD' : 'VERIFIED'}
                    </span>
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-200 ${
                      isHovered
                        ? 'border-emerald-500 bg-emerald-500 text-black'
                        : isDark
                        ? 'border-[#28332E] text-[#9AAEA3]'
                        : 'border-[#D2DED6] text-[#4D6156]'
                    }`}>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2 text-right">
            <span className={`text-xs font-mono tracking-wider ${
              isDark ? 'text-[#6F8278]' : 'text-[#879E92]'
            }`}>
              • 6 DISCIPLINES CATALOGUED • ALL REGISTERED SPECIALISTS PEER-REVIEWED
            </span>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 4. THE THREE-ACT PROTOCOL (NO BENTO CARDS — TRIPTYCH)      */}
        {/* ========================================================= */}
        <section className={`border-t pt-12 space-y-10 ${
          isDark ? 'border-[#28332E]' : 'border-[#D2DED6]'
        }`}>
          <div className="space-y-1">
            <span className="font-mono text-[10px] tracking-widest uppercase text-emerald-500 font-semibold">
              [ SECTION 02 // METHODOLOGY ]
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight">
              The Three-Act Protocol
            </h2>
            <p className={`text-xs font-light max-w-xl ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
              How UtsavHub establishes effortless coordination between discerning patrons and verified celebration studios.
            </p>
          </div>

          {/* Three-Column Editorial Triptych (Divided by hairline rules, not card boxes) */}
          <div className={`grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x border-y ${
            isDark
              ? 'border-[#28332E] divide-[#28332E]'
              : 'border-[#D2DED6] divide-[#D2DED6]'
          }`}>
            {protocolSteps.map((step) => (
              <div key={step.roman} className="py-8 md:py-10 px-4 sm:px-8 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-editorial text-3xl font-light text-emerald-500">
                    ACT {step.roman}.
                  </span>
                  <span className="font-mono text-[10px] tracking-widest uppercase px-2 py-0.5 border border-inherit text-neutral-400">
                    {step.tag}
                  </span>
                </div>

                <h4 className="font-editorial text-lg font-normal">
                  {step.title}
                </h4>

                <p className={`text-xs font-light leading-relaxed ${
                  isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                }`}>
                  {step.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* 5. THE DUAL MANIFESTO (HOST & ARTISAN SPREAD)              */}
        {/* ========================================================= */}
        <section className={`border p-8 sm:p-12 ${
          isDark
            ? 'border-[#28332E] bg-[#141816]/70'
            : 'border-[#D2DED6] bg-[#FFFFFF] shadow-sm'
        }`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 divide-y md:divide-y-0 md:divide-x divide-inherit">
            
            {/* Left: For Patrons & Event Hosts */}
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="font-mono text-[10px] tracking-widest uppercase text-emerald-500 font-semibold">
                  ENTRYWAY // FOR PATRONS & HOSTS
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl font-normal leading-snug">
                  Orchestrating a Life Milestone?
                </h3>
              </div>

              <p className={`text-xs sm:text-sm font-light leading-relaxed ${
                isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
              }`}>
                Register as a celebration patron to explore uncensored artisan portfolios, verify
                pricing transparencies, save private wishlists, and initiate direct, middleman-free negotiations.
              </p>

              <div>
                {isLoggedIn ? (
                  <Link
                    to={isVendor ? '/vendor/dashboard' : '/customer/dashboard'}
                    state={{ allowedViaButton: true }}
                    className={`inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer ${
                      isDark
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                    }`}
                  >
                    <span>My Dashboard</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <Link
                    to="/signup"
                    className={`inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer ${
                      isDark
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                    }`}
                  >
                    <span>Register as Host</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>

            {/* Right: For Verified Artisans & Vendors */}
            <div className="space-y-6 md:pl-12 pt-8 md:pt-0">
              <div className="space-y-2">
                <span className="font-mono text-[10px] tracking-widest uppercase text-emerald-500 font-semibold">
                  ENTRYWAY // FOR EVENT ATELIERS
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl font-normal leading-snug">
                  Commanding an Elite Studio?
                </h3>
              </div>

              <p className={`text-xs sm:text-sm font-light leading-relaxed ${
                isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
              }`}>
                Join India's verified directory of premier wedding & event artisans. Authenticate your
                credentials, publish your signature portfolio, and receive direct inquiries from discerning hosts.
              </p>

              <div>
                {isVendor ? (
                  <Link
                    to="/vendor/dashboard"
                    state={{ allowedViaButton: true }}
                    className={`inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer ${
                      isDark
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                    }`}
                  >
                    <span>Manage Studio Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <Link
                    to="/signup"
                    className={`inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer ${
                      isDark
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                    }`}
                  >
                    <span>Apply for Guild Listing</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* 6. EDITORIAL COLOPHON / FOOTER                            */}
        {/* ========================================================= */}
        <footer className={`border-t pt-10 pb-6 space-y-6 ${
          isDark ? 'border-[#28332E]' : 'border-[#D2DED6]'
        }`}>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="font-editorial text-2xl tracking-wider font-semibold">
                UTSAV<span className="text-emerald-500 font-light italic">HUB</span>
              </span>
              <p className={`text-[11px] font-mono tracking-widest uppercase ${
                isDark ? 'text-[#8EA397]' : 'text-[#4A6356]'
              }`}>
                CURATED CELEBRATION ARCHIVE • DIRECT ARTISAN DIRECTORY
              </p>
            </div>

            <div className="flex items-center gap-6 text-xs font-mono tracking-widest uppercase">
              <Link to="/login" className="hover:text-emerald-500 transition-colors">
                [ SIGN IN ]
              </Link>
              <Link to="/signup" className="hover:text-emerald-500 transition-colors">
                [ JOIN THE GUILD ]
              </Link>
            </div>
          </div>

          <div className={`border-t pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] font-mono tracking-wider ${
            isDark ? 'border-[#28332E] text-[#6F8278]' : 'border-[#D2DED6] text-[#879E92]'
          }`}>
            <span>© {new Date().getFullYear()} UTSAVHUB ATELIER COLLECTIVE. ALL RIGHTS RESERVED.</span>
            <span>DESIGNED WITH EDITORIAL RESTRAINT. ZERO BENTO BOXES.</span>
          </div>
        </footer>

      </div>
    </div>
  );
};

export default Home;
