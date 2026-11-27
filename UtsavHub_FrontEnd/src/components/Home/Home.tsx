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
  ArrowRight,
  LogOut,
  LayoutDashboard,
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
      title: 'Stage & Floral Decor',
      category: 'Mandaps & Ambience',
      description:
        'Architectural mandap structures, royal entrance floral installations, ambient stage lighting, and thematic scenography.',
      icon: Crown,
    },
    {
      num: '02',
      title: 'Gourmet Catering & Banquets',
      category: 'Culinary & Dining',
      description:
        'Regional heritage thalis, international live interactive counters, curated dessert lounges, and certified service staff.',
      icon: Utensils,
    },
    {
      num: '03',
      title: 'Cinematography & Photography',
      category: 'Visual Arts & Film',
      description:
        'Candid wedding documentary, high-definition 4K cinematography, drone aerial coverage, and fine-art albums.',
      icon: Camera,
    },
    {
      num: '04',
      title: 'DJs, Sound & Sangeet',
      category: 'Music & Acoustics',
      description:
        'Concert-grade sound line arrays, wedding dhol ensembles, live regional musicians, and premier event DJs.',
      icon: Music,
    },
    {
      num: '05',
      title: 'Venues & Heritage Lawns',
      category: 'Spaces & Estates',
      description:
        'Historic havelis, luxury ballroom suites, waterfront celebration lawns, and premier destination estates.',
      icon: Building2,
    },
    {
      num: '06',
      title: 'Full Event Management',
      category: 'Coordination & Logistics',
      description:
        'Experienced wedding planners, guest hospitality coordinators, vendor logistics managers, and multi-day itinerary directors.',
      icon: Layers,
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Explore & Compare',
      description:
        'Browse vetted event specialists across decor, catering, photography, and music with authentic portfolios and verified credentials.',
    },
    {
      number: '02',
      title: 'Direct Collaboration',
      description:
        'Connect directly with vendors without agency intermediaries, inflated middleman markups, or hidden booking fees.',
    },
    {
      number: '03',
      title: 'Celebrate with Confidence',
      description:
        'Coordinate requirements, view verified client reviews, and manage your event partnerships with complete peace of mind.',
    },
  ];

  return (
    <div
      className={`min-h-[calc(100vh-5rem)] w-full max-w-full overflow-x-hidden transition-colors duration-300 font-sans ${
        isDark ? 'bg-[#111312] text-[#E2E8E4]' : 'bg-[#F4F7F5] text-[#111614]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-20 sm:space-y-28">
        
        {/* ========================================================= */}
        {/* HERO SECTION (Clean, Asymmetric, No AI Banners/Widgets)   */}
        {/* ========================================================= */}
        <section className="pt-4 sm:pt-8 max-w-4xl space-y-6">
          <p
            className={`text-xs uppercase tracking-widest font-semibold ${
              isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
            }`}
          >
            Direct Celebration Marketplace
          </p>

          <h1
            className={`font-serif text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.12] ${
              isDark ? 'text-[#F4F7F5]' : 'text-[#111614]'
            }`}
          >
            Discover Master Event Vendors for{' '}
            <span
              className={`italic font-normal ${
                isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
              }`}
            >
              Life’s Greatest Celebrations.
            </span>
          </h1>

          <p
            className={`text-base sm:text-lg max-w-2xl leading-relaxed font-normal ${
              isDark ? 'text-[#A3B8AD]' : 'text-[#3E5247]'
            }`}
          >
            Connect directly with India’s most distinguished decorators, caterers, photographers, and
            entertainers. Transparent, authenticated, and free from agency commissions.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            {isLoggedIn ? (
              <>
                <Link
                  to={isVendor ? '/vendor/dashboard' : '/customer/dashboard'}
                  state={{ allowedViaButton: true }}
                  className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all duration-200 active:scale-95 cursor-pointer ${
                    isDark
                      ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                      : 'bg-[#2A6756] hover:bg-[#205144] text-white shadow-sm'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Go to My Dashboard</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-semibold tracking-wider uppercase border transition-all duration-200 active:scale-95 cursor-pointer ${
                    isDark
                      ? 'border-[#28332E] hover:border-[#5E9E74] text-[#E2E8E4] bg-[#181C1A]'
                      : 'border-[#D2DED6] hover:border-[#2A6756] text-[#2A6756] bg-white'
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
                  className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all duration-200 active:scale-95 cursor-pointer ${
                    isDark
                      ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                      : 'bg-[#2A6756] hover:bg-[#205144] text-white shadow-sm'
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Create Account</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <Link
                  to="/login"
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-semibold tracking-wider uppercase border transition-all duration-200 active:scale-95 cursor-pointer ${
                    isDark
                      ? 'border-[#28332E] hover:border-[#5E9E74] text-[#E2E8E4] bg-[#181C1A]'
                      : 'border-[#D2DED6] hover:border-[#2A6756] text-[#2A6756] bg-white'
                  }`}
                >
                  <LogIn className="w-3.5 h-3.5 text-[#5E9E74]" />
                  <span>Login to Portal</span>
                </Link>
              </>
            )}
          </div>

          {/* Simple Trust Line */}
          <p
            className={`text-xs tracking-wide pt-2 ${
              isDark ? 'text-[#7A8F83]' : 'text-[#5E7367]'
            }`}
          >
            Verified Identity & Credentials • Zero Middleman Fees • Direct Artist Coordination
          </p>
        </section>

        {/* ========================================================= */}
        {/* DIRECTORY ROSTER (Clean Editorial List — No Bento Boxes)  */}
        {/* ========================================================= */}
        <section className="space-y-6">
          <div
            className={`border-b pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2 ${
              isDark ? 'border-[#28332E]' : 'border-[#D2DED6]'
            }`}
          >
            <div>
              <p
                className={`text-xs uppercase tracking-widest font-semibold ${
                  isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
                }`}
              >
                Specializations
              </p>
              <h2
                className={`font-serif text-2xl sm:text-3xl font-semibold tracking-tight mt-1 ${
                  isDark ? 'text-[#F4F7F5]' : 'text-[#111614]'
                }`}
              >
                Celebration Categories
              </h2>
            </div>
            <span className={`text-xs ${isDark ? 'text-[#7A8F83]' : 'text-[#5E7367]'}`}>
              {isLoggedIn ? 'Access complete directory in your portal' : 'Register to connect directly'}
            </span>
          </div>

          {/* Clean Editorial Table / Row List */}
          <div
            className={`border-y divide-y transition-colors ${
              isDark
                ? 'border-[#28332E] divide-[#28332E]'
                : 'border-[#D2DED6] divide-[#D2DED6]'
            }`}
          >
            {categories.map((cat, idx) => {
              const IconComp = cat.icon;
              const isHovered = hoveredCategory === idx;
              return (
                <div
                  key={cat.num}
                  onMouseEnter={() => setHoveredCategory(idx)}
                  onMouseLeave={() => setHoveredCategory(null)}
                  className={`group py-5 sm:py-6 px-3 sm:px-4 transition-colors duration-200 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer ${
                    isDark
                      ? isHovered
                        ? 'bg-[#181C1A]'
                        : 'bg-transparent'
                      : isHovered
                      ? 'bg-white'
                      : 'bg-transparent'
                  }`}
                >
                  {/* Left: Number + Title */}
                  <div className="flex items-center gap-4 sm:gap-6 md:w-5/12">
                    <span
                      className={`text-xs font-mono font-semibold min-w-[1.8rem] ${
                        isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
                      }`}
                    >
                      {cat.num}
                    </span>
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <IconComp
                          className={`w-3.5 h-3.5 transition-colors ${
                            isHovered
                              ? isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
                              : isDark ? 'text-[#7A8F83]' : 'text-[#5E7367]'
                          }`}
                        />
                        <span
                          className={`text-[11px] uppercase tracking-wider font-medium ${
                            isDark ? 'text-[#7A8F83]' : 'text-[#5E7367]'
                          }`}
                        >
                          {cat.category}
                        </span>
                      </div>
                      <h3
                        className={`font-serif text-lg sm:text-xl font-medium tracking-tight transition-colors ${
                          isDark ? 'text-[#F4F7F5]' : 'text-[#111614]'
                        }`}
                      >
                        {cat.title}
                      </h3>
                    </div>
                  </div>

                  {/* Middle: Readable Description */}
                  <div className="md:w-5/12 pl-10 md:pl-0">
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isDark ? 'text-[#A3B8AD]' : 'text-[#3E5247]'
                      }`}
                    >
                      {cat.description}
                    </p>
                  </div>

                  {/* Right: Clean Action Indicator */}
                  <div className="md:w-2/12 flex items-center justify-between md:justify-end gap-3 pl-10 md:pl-0">
                    <span
                      className={`text-xs font-medium transition-colors ${
                        isHovered
                          ? isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
                          : isDark ? 'text-[#7A8F83]' : 'text-[#5E7367]'
                      }`}
                    >
                      {isLoggedIn ? 'View in Portal' : 'Verified'}
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isHovered
                          ? 'translate-x-1 ' + (isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]')
                          : isDark ? 'text-[#4A5D53]' : 'text-[#9CB3A5]'
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ========================================================= */}
        {/* HOW IT WORKS (Simple, Minimalist 3-Part Workflow)        */}
        {/* ========================================================= */}
        <section className="space-y-8">
          <div
            className={`border-b pb-4 ${
              isDark ? 'border-[#28332E]' : 'border-[#D2DED6]'
            }`}
          >
            <p
              className={`text-xs uppercase tracking-widest font-semibold ${
                isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
              }`}
            >
              How It Works
            </p>
            <h2
              className={`font-serif text-2xl sm:text-3xl font-semibold tracking-tight mt-1 ${
                isDark ? 'text-[#F4F7F5]' : 'text-[#111614]'
              }`}
            >
              Simple, Transparent Coordination
            </h2>
          </div>

          <div
            className={`grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x border-y ${
              isDark
                ? 'border-[#28332E] divide-[#28332E]'
                : 'border-[#D2DED6] divide-[#D2DED6]'
            }`}
          >
            {steps.map((step) => (
              <div
                key={step.number}
                className="py-8 md:py-10 px-4 sm:px-8 space-y-3"
              >
                <span
                  className={`text-xs font-mono font-semibold tracking-wider ${
                    isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
                  }`}
                >
                  Step {step.number}
                </span>
                <h3
                  className={`font-serif text-lg sm:text-xl font-medium tracking-tight ${
                    isDark ? 'text-[#F4F7F5]' : 'text-[#111614]'
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    isDark ? 'text-[#A3B8AD]' : 'text-[#3E5247]'
                  }`}
                >
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* DUAL PATHWAYS (Clean Split Layout — No Cheesy Bento Cards)*/}
        {/* ========================================================= */}
        <section
          className={`border p-8 sm:p-12 rounded-xl transition-colors ${
            isDark
              ? 'border-[#28332E] bg-[#161B18]'
              : 'border-[#D2DED6] bg-white shadow-sm'
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 divide-y md:divide-y-0 md:divide-x divide-inherit">
            
            {/* For Event Hosts */}
            <div className="space-y-4">
              <div className="space-y-1">
                <p
                  className={`text-xs uppercase tracking-widest font-semibold ${
                    isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
                  }`}
                >
                  For Hosts & Planners
                </p>
                <h3
                  className={`font-serif text-2xl sm:text-3xl font-semibold tracking-tight ${
                    isDark ? 'text-[#F4F7F5]' : 'text-[#111614]'
                  }`}
                >
                  Planning a Celebration?
                </h3>
              </div>

              <p
                className={`text-xs sm:text-sm leading-relaxed ${
                  isDark ? 'text-[#A3B8AD]' : 'text-[#3E5247]'
                }`}
              >
                Sign up as a customer to browse vetted decorators, photographers, and caterers.
                Shortlist your favorites, read client reviews, and reach out directly without commission markups.
              </p>

              <div className="pt-2">
                {isLoggedIn ? (
                  <Link
                    to={isVendor ? '/vendor/dashboard' : '/customer/dashboard'}
                    state={{ allowedViaButton: true }}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all duration-200 active:scale-95 cursor-pointer ${
                      isDark
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                    }`}
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    <span>Go to My Dashboard</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                ) : (
                  <Link
                    to="/signup"
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all duration-200 active:scale-95 cursor-pointer ${
                      isDark
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                    }`}
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Register as a Host</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                )}
              </div>
            </div>

            {/* For Service Vendors */}
            <div className="space-y-4 md:pl-12 pt-8 md:pt-0">
              <div className="space-y-1">
                <p
                  className={`text-xs uppercase tracking-widest font-semibold ${
                    isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
                  }`}
                >
                  For Service Professionals
                </p>
                <h3
                  className={`font-serif text-2xl sm:text-3xl font-semibold tracking-tight ${
                    isDark ? 'text-[#F4F7F5]' : 'text-[#111614]'
                  }`}
                >
                  Are You an Event Specialist?
                </h3>
              </div>

              <p
                className={`text-xs sm:text-sm leading-relaxed ${
                  isDark ? 'text-[#A3B8AD]' : 'text-[#3E5247]'
                }`}
              >
                List your business across catering, decor, photography, or music. Authenticate your
                credentials, showcase past event portfolios, and receive direct inquiries from event hosts.
              </p>

              <div className="pt-2">
                {isVendor ? (
                  <Link
                    to="/vendor/dashboard"
                    state={{ allowedViaButton: true }}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all duration-200 active:scale-95 cursor-pointer ${
                      isDark
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                    }`}
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    <span>Manage Vendor Profile</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                ) : (
                  <Link
                    to="/signup"
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all duration-200 active:scale-95 cursor-pointer ${
                      isDark
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                    }`}
                  >
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Register as a Vendor</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                )}
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* FOOTER (Simple, Clean, Human)                            */}
        {/* ========================================================= */}
        <footer
          className={`border-t pt-8 pb-6 space-y-4 ${
            isDark ? 'border-[#28332E]' : 'border-[#D2DED6]'
          }`}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-0.5">
              <span className="font-serif text-lg font-semibold tracking-wide">
                Utsav<span className={isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}>Hub</span>
              </span>
              <p
                className={`text-xs ${
                  isDark ? 'text-[#7A8F83]' : 'text-[#5E7367]'
                }`}
              >
                Curated celebration vendor platform
              </p>
            </div>

            <div className="flex items-center gap-6 text-xs font-medium">
              <Link
                to="/login"
                className={`transition-colors ${
                  isDark ? 'text-[#A3B8AD] hover:text-[#5E9E74]' : 'text-[#3E5247] hover:text-[#2A6756]'
                }`}
              >
                Login
              </Link>
              <Link
                to="/signup"
                className={`transition-colors ${
                  isDark ? 'text-[#A3B8AD] hover:text-[#5E9E74]' : 'text-[#3E5247] hover:text-[#2A6756]'
                }`}
              >
                Create Account
              </Link>
            </div>
          </div>

          <div
            className={`border-t pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs ${
              isDark ? 'border-[#28332E] text-[#63776C]' : 'border-[#D2DED6] text-[#698174]'
            }`}
          >
            <span>© {new Date().getFullYear()} UtsavHub. All rights reserved.</span>
            <span>Direct host-to-vendor marketplace.</span>
          </div>
        </footer>

      </div>
    </div>
  );
};

export default Home;