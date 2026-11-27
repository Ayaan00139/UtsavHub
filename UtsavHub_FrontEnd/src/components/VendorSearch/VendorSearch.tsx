import axios from 'axios';
import {
  Building2,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  Bookmark,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  X
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { VendorSearchResult } from '../../types/vendorSearch';
import { API_BASE_URL } from '../../config/api';

// Backend server URL
const DEFAULT_BACKEND_URL = API_BASE_URL;

/**
 * Ensures vendorCategory is always an array for safe rendering
 */
const normalizeVendor = (v: any): VendorSearchResult => {
  const stars = Number(v?.stars || 0);
  const count = Number(v?.count || 0);
  const avgRating = count > 0 ? Number((stars / count).toFixed(1)) : 0;

  return {
    ...v,
    stars,
    count,
    avgRating,
    rating: avgRating,
    vendorCategory: Array.isArray(v?.vendorCategory)
      ? v.vendorCategory
      : (typeof v?.vendorCategory === 'string' ? [v.vendorCategory] : []),
  };
};

const getValidPic = (pic?: string): string | null => {
  if (!pic || pic === 'nopic.jpg' || pic === 'undefined' || pic === 'null') return null;
  return pic;
};

interface VendorSearchProps {
  isDarkMode?: boolean;
  toggleDarkMode?: () => void;
}

/**
 * Event-to-Services Dictionary (populated dynamically from MongoDB Compass via Backend)
 */
export const EVENT_SERVICES_DICTIONARY: Record<string, { label: string; icon: string; services: string[] }> = {};

export const VendorSearch: React.FC<VendorSearchProps> = ({
  isDarkMode: externalDarkMode
}) => {
  const navigate = useNavigate();

  // Theme state
  const isDark = externalDarkMode !== undefined
    ? externalDarkMode
    : (typeof window !== 'undefined' ? document.documentElement.classList.contains('dark') : false);

  // Search filter states: default is empty
  const [selectedCity, setSelectedCity] = useState<string>('');
  const [selectedEvent, setSelectedEvent] = useState<string>('');
  const [selectedService, setSelectedService] = useState<string>('');

  // Fav / Wishlist state
  const [favList, setFavList] = useState<string[]>([]);
  const [wishlistToast, setWishlistToast] = useState<string | null>(null);

  // Auto-dismiss wishlist toast notification
  useEffect(() => {
    if (wishlistToast) {
      const timer = setTimeout(() => {
        setWishlistToast(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [wishlistToast]);

  // Function fetching favs from backend for logged in citizen
  const fetchFavs = async () => {
    try {
      const res = await axios.post(`${DEFAULT_BACKEND_URL}/fav/get`);
      if (res.data.status && res.data.vendoremails) {
        setFavList(
          res.data.vendoremails
            .split(',')
            .map((e: string) => e.trim())
            .filter(Boolean)
        );
      } else {
        setFavList([]);
      }
    } catch (err) {
      setFavList([]);
    }
  };

  // Add / Toggle vendor in wishlist (stores into citizen's FAVS collection)
  const doAddWishlist = async (vendorMail: string) => {
    const isAlreadyFav = favList.includes(vendorMail);
    const endpoint = isAlreadyFav ? '/fav/remove' : '/fav/add';

    try {
      await axios.post(`${DEFAULT_BACKEND_URL}${endpoint}`, {
        vendoremail: vendorMail,
      });
      // Fetch updated favs from backend right after the function finishes
      fetchFavs();

      if (!isAlreadyFav) {
        setWishlistToast("Vendor wishlisted, check wishlist in dashboard");
      } else {
        setWishlistToast("Vendor removed from wishlist");
      }
    } catch (err: any) {
      console.error('Error updating wishlist:', err?.response?.data?.msg || err.message);
      setWishlistToast(err?.response?.data?.msg || 'Error updating wishlist. Please login to save favorites.');
    }
  };

  // Distinct vendor cities loaded from backend
  const [cities, setCities] = useState<string[]>([]);

  // Events & Services loaded from backend
  const [events, setEvents] = useState<any[]>([]);

  // Dynamically populated services based on selectedEvent
  const [availableServices, setAvailableServices] = useState<string[]>([]);

  // Direct vendors from backend
  const [vendors, setVendors] = useState<VendorSearchResult[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Detail Modal State
  const [activeVendorModal, setActiveVendorModal] = useState<VendorSearchResult | null>(null);

  /**
   * 1. Extract all vendors on load
   */
  const loadAllVendorsOnLoad = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get(`${DEFAULT_BACKEND_URL}/search/all`);
      const list = res.data.msg || res.data || [];
      setVendors(Array.isArray(list) ? list.map(normalizeVendor) : []);
    } catch (err: any) {
      console.log('Load all vendors error:', err?.message || err);
      setVendors([]);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * 2. Query vendors on city / service change
   */
  const searchVendorsOnChange = async (city: string, event: string, service: string) => {
    setIsLoading(true);
    try {
      const res = await axios.post(`${DEFAULT_BACKEND_URL}/search/vendors`, {
        city,
        event,
        service
      });
      const list = res.data.msg || res.data || [];
      setVendors(Array.isArray(list) ? list.map(normalizeVendor) : []);
    } catch (err: any) {
      console.log('Search on change error:', err?.message || err);
      setVendors([]);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * 3. Extract events & services from backend on load
   */
  const loadEventsAndServicesOnLoad = async () => {
    try {
      const res = await axios.get(`${DEFAULT_BACKEND_URL}/search/events`);
      setEvents(res.data.msg || res.data || []);
    } catch (err: any) {
      console.log('Load events error:', err?.message || err);
    }
  };

  /**
   * 4. Extract distinct cities from backend on load
   */
  const loadCitiesOnLoad = async () => {
    try {
      const res = await axios.get(`${DEFAULT_BACKEND_URL}/search/cities`);
      setCities(res.data.msg || res.data || []);
    } catch (err: any) {
      console.log('Load cities error:', err?.message || err);
    }
  };

  // Initial Load: Executes extractions on component mount
  useEffect(() => {
    loadAllVendorsOnLoad();
    loadEventsAndServicesOnLoad();
    loadCitiesOnLoad();
    fetchFavs();
  }, []);

  // On City Change: Executes searchVendorsOnChange
  const handleCityChange = (newCity: string) => {
    setSelectedCity(newCity);
    searchVendorsOnChange(newCity, selectedEvent, selectedService);
  };

  // On Event Change: Only updates available services and unlocks the dropdown (no backend call)
  const handleEventChange = (newEvent: string) => {
    setSelectedEvent(newEvent);
    setSelectedService('');

    const matched = events.find((e: any) => (e.event) === newEvent);
    setAvailableServices(matched?.services || []);
  };

  // 4. On Service Change: Executes searchVendorsOnChange
  const handleServiceChange = (newService: string) => {
    setSelectedService(newService);
    searchVendorsOnChange(selectedCity, selectedEvent, newService);
  };

  // Reset filters: Reloads all vendors via loadAllVendorsOnLoad
  const handleResetFilters = () => {
    setSelectedCity('');
    setSelectedEvent('');
    setSelectedService('');
    setAvailableServices([]);
    loadAllVendorsOnLoad();
  };

  return (
    <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-4 sm:py-6">

      {/* Page Header Section */}
      <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif-luxury font-bold tracking-tight">
            Find Vendors in Your City
          </h1>
          <p className="text-xs sm:text-sm opacity-75 mt-1 max-w-2xl leading-relaxed">
            Select your city and celebration to instantly discover verified decorators, photographers, caterers, and entertainers.
          </p>
        </div>
      </div>

      {/* Main Content Layout: Compact Sidebar & Wide Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">

        {/* ================================================================== */}
        {/* LEFT SIDEBAR: SLEEK COMPACT SEARCH FILTER PANEL                    */}
        {/* ================================================================== */}
        <aside className={`lg:col-span-3.5 xl:col-span-3 rounded-2xl border p-5 transition-all duration-300 shadow-sm sticky top-24 ${isDark
          ? 'border-[#28332E] bg-[#181C1A]'
          : 'border-[#D2DED6] bg-white shadow-subtle-light'
          }`}>

          <div className={`flex items-center justify-between pb-4 border-b ${isDark ? 'border-[#28332E]' : 'border-[#D2DED6]'}`}>
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                isDark ? 'bg-[#202623] text-[#5E9E74]' : 'bg-[#EAF3ED] text-[#2A6756]'
              }`}>
                <SlidersHorizontal className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold tracking-wide">Filters</h3>
                <p className="text-[11px] opacity-65">Updates automatically</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetFilters}
              title="Reset all filters to default"
              className={`p-1.5 rounded-lg text-xs opacity-60 hover:opacity-100 transition-opacity flex items-center gap-1 ${
                isDark ? 'hover:text-[#5E9E74]' : 'hover:text-[#2A6756]'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="text-[10px]">Reset</span>
            </button>
          </div>

          <div className="space-y-5 pt-5">

            {/* 1. CITY SELECTOR: Direct request on change */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5 opacity-90">
                <MapPin className={`w-3.5 h-3.5 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                <span>City</span>
              </label>

              <div className="relative">
                <select
                  value={selectedCity}
                  onChange={(e) => handleCityChange(e.target.value)}
                  className={`w-full appearance-none pl-3.5 pr-10 py-2.5 rounded-xl border text-sm font-medium transition-all outline-none ${isDark
                    ? 'bg-[#111312] border-[#28332E] text-[#E2E8E4] focus:border-[#5E9E74] focus:ring-2 focus:ring-[#5E9E74]/20'
                    : 'bg-white border-[#D2DED6] text-[#111614] focus:border-[#2A6756] focus:ring-2 focus:ring-[#2A6756]/20'
                    }`}
                >
                  <option value="">-- All Cities --</option>
                  {cities.map((city) => (
                    <option key={city} value={city} className={isDark ? 'bg-[#181C1A]' : 'bg-white'}>
                      📍 {city}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
              <p className="text-[11px] opacity-60 mt-1 pl-0.5">
                {selectedCity ? `Filtering vendors in ${selectedCity}` : 'Showing vendors across all cities'}
              </p>
            </div>

            {/* 2. SEL. EVENT: Direct request on change */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5 opacity-90">
                <Calendar className={`w-3.5 h-3.5 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                <span>Sel. Event</span>
              </label>

              <div className="relative">
                <select
                  value={selectedEvent}
                  onChange={(e) => handleEventChange(e.target.value)}
                  className={`w-full appearance-none pl-3.5 pr-10 py-2.5 rounded-xl border text-sm font-medium transition-all outline-none ${isDark
                    ? 'bg-[#111312] border-[#28332E] text-[#E2E8E4] focus:border-[#5E9E74] focus:ring-2 focus:ring-[#5E9E74]/20'
                    : 'bg-white border-[#D2DED6] text-[#111614] focus:border-[#2A6756] focus:ring-2 focus:ring-[#2A6756]/20'
                    }`}
                >
                  <option value="">-- Choose Event --</option>
                  {events.map((ev: any, idx: number) => {
                    const val = ev.event || ev.label;
                    return (
                      <option key={ev._id || val || idx} value={val} className={isDark ? 'bg-[#181C1A]' : 'bg-white'}>
                        {ev.icon ? `${ev.icon} ` : '✨ '}{ev.label || val}
                      </option>
                    );
                  })}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
              <p className="text-[11px] opacity-60 mt-1 pl-0.5">
                {selectedEvent ? `Event: ${selectedEvent}` : 'Select event to unlock services'}
              </p>
            </div>

            {/* 3. SERVICES: Disabled until event is selected, direct request on change */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5 opacity-90">
                <Sparkles className={`w-3.5 h-3.5 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                <span>Services & Themes</span>
              </label>

              <div className="relative">
                <select
                  value={selectedService}
                  onChange={(e) => handleServiceChange(e.target.value)}
                  disabled={!selectedEvent}
                  className={`w-full appearance-none pl-3.5 pr-10 py-2.5 rounded-xl border text-sm font-medium transition-all outline-none disabled:opacity-50 disabled:cursor-not-allowed ${isDark
                    ? 'bg-[#111312] border-[#28332E] text-[#E2E8E4] focus:border-[#5E9E74] focus:ring-2 focus:ring-[#5E9E74]/20 disabled:bg-[#111312]/50'
                    : 'bg-white border-[#D2DED6] text-[#111614] focus:border-[#2A6756] focus:ring-2 focus:ring-[#2A6756]/20 disabled:bg-neutral-100'
                    }`}
                >
                  {!selectedEvent ? (
                    <option value="">-- Select an event first --</option>
                  ) : (
                    <>
                      <option value="">-- All Services for {selectedEvent} --</option>
                      {availableServices.map((serviceName) => (
                        <option key={serviceName} value={serviceName} className={isDark ? 'bg-[#181C1A]' : 'bg-white'}>
                          {serviceName}
                        </option>
                      ))}
                    </>
                  )}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
              <p className="text-[11px] opacity-60 mt-1.5 pl-0.5">
                {selectedEvent
                  ? `Available themes for ${selectedEvent}`
                  : 'Disabled until an event is selected'}
              </p>
            </div>

          </div>

          {/* Quick Filter Info Tag */}
          <div className={`mt-6 pt-4 border-t flex items-center justify-between text-[11px] opacity-70 ${isDark ? 'border-[#28332E]' : 'border-[#D2DED6]'}`}>
            <span>Instant Search</span>
            <span className={`font-semibold ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`}>Active</span>
          </div>

        </aside>

        {/* ================================================================== */}
        {/* RIGHT SIDE: VENDORS GRID                                          */}
        {/* ================================================================== */}
        <main className="lg:col-span-8.5 xl:col-span-9">

          {/* Results Summary Bar */}
          <div className={`p-4 rounded-2xl border mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${isDark ? 'bg-[#181C1A] border-[#28332E]' : 'bg-white border-[#D2DED6] shadow-sm'
            }`}>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-bold">
                {vendors.length} {vendors.length === 1 ? 'Vendor' : 'Vendors'}
                {selectedCity ? ` in ${selectedCity}` : ' across all cities'}
              </span>
              {selectedCity && (
                <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border flex items-center gap-1 ${
                  isDark
                    ? 'bg-[#202623] border-[#28332E] text-[#5E9E74]'
                    : 'bg-[#EAF3ED] border-[#D2DED6] text-[#2A6756]'
                }`}>
                  <MapPin className="w-3 h-3" />
                  <span>{selectedCity}</span>
                </span>
              )}
              {selectedEvent && (
                <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border flex items-center gap-1 ${
                  isDark
                    ? 'bg-[#202623] border-[#28332E] text-[#5E9E74]'
                    : 'bg-[#EAF3ED] border-[#D2DED6] text-[#2A6756]'
                }`}>
                  <span>{events.find((e: any) => (e.event || e.label) === selectedEvent)?.icon || '✨'}</span>
                  <span>{events.find((e: any) => (e.event || e.label) === selectedEvent)?.label || selectedEvent}</span>
                </span>
              )}
              {selectedService && (
                <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border flex items-center gap-1 ${
                  isDark
                    ? 'bg-[#202623] border-[#28332E] text-[#5E9E74]'
                    : 'bg-[#EAF3ED] border-[#D2DED6] text-[#2A6756]'
                }`}>
                  <Sparkles className="w-3 h-3" />
                  <span className="max-w-[200px] truncate">{selectedService}</span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              {(selectedCity || selectedEvent || selectedService) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="text-xs font-medium text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 transition-colors cursor-pointer"
                >
                  Clear Filters
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  if (!selectedCity && !selectedEvent && !selectedService) {
                    loadAllVendorsOnLoad();
                  } else {
                    searchVendorsOnChange(selectedCity, selectedEvent, selectedService);
                  }
                }}
                className={`text-xs font-semibold flex items-center gap-1 transition-colors ml-2 cursor-pointer ${
                  isDark ? 'text-[#5E9E74] hover:text-[#6EB586]' : 'text-[#2A6756] hover:text-[#205144]'
                }`}
              >
                <RefreshCw className="w-3 h-3" />
                <span>Refresh</span>
              </button>

              {/* Wireframe Button: My Favs */}
              <button
                type="button"
                onClick={() => navigate('/favs', { state: { allowedViaButton: true } })}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all ml-1 cursor-pointer ${
                  isDark
                    ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                    : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>My Favs</span>
              </button>
            </div>
          </div>

          {/* Loading Indicator */}
          {isLoading ? (
            <div className="min-h-[350px] flex flex-col items-center justify-center py-16">
              <div className={`w-12 h-12 rounded-full border-3 animate-spin mb-4 ${
                isDark ? 'border-[#28332E] border-t-[#5E9E74]' : 'border-[#D2DED6] border-t-[#2A6756]'
              }`} />
              <p className="text-sm font-semibold">Retrieving vendors from server...</p>
              <p className="text-xs opacity-60 mt-1">
                {selectedCity ? `City: ${selectedCity}` : 'All Cities'} • {selectedEvent || 'All Events'}
              </p>
            </div>
          ) : vendors.length === 0 ? (
            /* Empty State */
            <div className={`rounded-2xl border p-12 text-center flex flex-col items-center justify-center ${isDark ? 'border-[#28332E] bg-[#181C1A]' : 'border-[#D2DED6] bg-white shadow-sm'
              }`}>
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${
                isDark ? 'bg-[#202623] text-[#5E9E74]' : 'bg-[#EAF3ED] text-[#2A6756]'
              }`}>
                <Search className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold">No Vendors Found</h3>
              <p className="text-xs sm:text-sm opacity-70 max-w-md mt-1.5 mb-6 leading-relaxed">
                {selectedCity || selectedEvent || selectedService
                  ? `We couldn't find any vendors matching your current filter criteria. Try adjusting your city, event, or theme.`
                  : 'No vendors are currently available. Check back soon or select a city to search.'
                }
              </p>
              {(selectedCity || selectedEvent || selectedService) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    isDark
                      ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                      : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                  }`}
                >
                  Reset Filters
                </button>
              )}
            </div>
          ) : (
            /* 
              ================================================================
              RESPONSIVE 3-COLUMN CARDS GRID (Clean Luxury Style)
              ================================================================
            */
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
              {vendors.map((vendor, idx) => {
                const cardImg = getValidPic(vendor.vendorPic1) || getValidPic(vendor.vendorPic2);
                const hasArea = vendor.vendorArea && vendor.vendorArea !== '...' && vendor.vendorArea.trim() !== '';

                return (
                  <article
                    key={vendor._id || vendor.vendorMail || idx}
                    className={`group relative rounded-2xl border transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-1.5 hover:shadow-xl ${isDark
                      ? 'border-[#28332E] bg-[#181C1A] hover:border-[#5E9E74]/70 shadow-subtle-dark'
                      : 'border-[#D2DED6] bg-white hover:border-[#2A6756] shadow-sm hover:shadow-xl'
                      }`}
                  >
                    {/* Top-Right Wishlist Button */}
                    <button
                      type="button"
                      onClick={() => doAddWishlist(vendor.vendorMail)}
                      title={favList.includes(vendor.vendorMail) ? "Wishlisted (Click to toggle)" : "Add to Wishlist"}
                      className={`absolute top-3 right-3 z-30 px-2.5 py-1.5 rounded-xl backdrop-blur-md border text-xs font-semibold cursor-pointer transition-all flex items-center gap-1.5 hover:scale-105 shadow-sm ${
                        favList.includes(vendor.vendorMail)
                          ? isDark
                            ? 'bg-[#5E9E74] text-[#111312] border-[#5E9E74]'
                            : 'bg-[#2A6756] text-white border-[#2A6756]'
                          : isDark
                          ? 'bg-[#202623]/95 border-[#28332E] text-[#5E9E74] hover:bg-[#5E9E74] hover:text-[#111312]'
                          : 'bg-white/95 border-[#D2DED6] text-[#2A6756] hover:bg-[#2A6756] hover:text-white'
                      }`}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${favList.includes(vendor.vendorMail) ? 'fill-current' : ''}`} />
                      <span>{favList.includes(vendor.vendorMail) ? 'Wishlisted' : 'Wishlist'}</span>
                    </button>

                    <div>

                      {/* Image Header */}
                      {cardImg ? (
                        <div className="relative h-48 w-full overflow-hidden bg-neutral-200 dark:bg-neutral-800">
                          <img
                            src={cardImg}
                            alt={vendor.vendorBusiness || 'Vendor'}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          {/* Bottom dark gradient overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                          {/* City Pill Badge */}
                          {vendor.vendorCity && (
                            <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-semibold border border-white/15 flex items-center gap-1 shadow-md">
                              <MapPin className="w-3 h-3 text-[#5E9E74]" />
                              <span>{vendor.vendorCity}</span>
                            </div>
                          )}

                          {/* Estd Year Tag */}
                          {vendor.vendorEstd && (
                            <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white/90 text-[10px] font-medium border border-white/10 flex items-center gap-1 shadow-sm">
                              <Clock className="w-2.5 h-2.5 text-[#5E9E74]" />
                              <span>Estd. {vendor.vendorEstd}</span>
                            </div>
                          )}
                        </div>
                      ) : (
                        /* Styled No-Photo Header */
                        <div className={`relative h-28 w-full flex flex-col justify-between px-5 py-3.5 border-b ${
                          isDark ? 'bg-[#202623] border-[#28332E]' : 'bg-[#EAF3ED] border-[#D2DED6]'
                        }`}>
                          <div className={`w-10 h-10 rounded-xl text-white flex items-center justify-center text-base font-bold font-serif-luxury shadow-md shrink-0 ${
                            isDark ? 'bg-[#5E9E74] text-[#111312]' : 'bg-[#2A6756] text-white'
                          }`}>
                            {(vendor.vendorBusiness || vendor.vendorName || 'V').charAt(0).toUpperCase()}
                          </div>

                          {vendor.vendorCity && (
                            <div className="flex">
                              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-black/40 text-white backdrop-blur-md border border-white/10 flex items-center gap-1 shadow-sm">
                                <MapPin className="w-3 h-3 text-[#5E9E74]" />
                                <span>{vendor.vendorCity}</span>
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Card Body */}
                      <div className="p-5">

                        {/* Business Name */}
                        <h3
                          className={`font-bold text-base sm:text-lg font-serif-luxury tracking-tight line-clamp-1 transition-colors ${
                            isDark ? 'text-white group-hover:text-[#5E9E74]' : 'text-[#111614] group-hover:text-[#2A6756]'
                          }`}
                          title={vendor.vendorBusiness}
                        >
                          {vendor.vendorBusiness || vendor.vendorName || 'Professional Event Vendor'}
                        </h3>

                        {/* Owner / Contact Name */}
                        <p className="text-xs opacity-75 font-medium mt-1 flex items-center gap-1.5">
                          <Building2 className={`w-3.5 h-3.5 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                          <span>{vendor.vendorName || 'Authorized Vendor'}</span>
                        </p>

                        {/* City & Area */}
                        {hasArea && (
                          <div className="mt-1 flex items-center gap-1 text-[11px] opacity-65">
                            <MapPin className={`w-3.5 h-3.5 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                            <span className="line-clamp-1">{vendor.vendorArea}</span>
                          </div>
                        )}

                        {/* Wireframe Item: Vendor emailid */}
                        <div className="mt-2.5 text-xs flex items-center gap-1 truncate text-neutral-600 dark:text-neutral-400">
                          <span className="font-semibold text-[11px]">Vendor emailid:</span>
                          <span className={`font-mono text-[11px] truncate ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`}>{vendor.vendorMail}</span>
                        </div>

                        {/* Rating Badge: avg rating = stars / count */}
                        <div className="mt-2.5 flex items-center gap-1.5 flex-wrap">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-bold">
                            <span>
                              {vendor.count && vendor.count > 0
                                ? (vendor.stars! / vendor.count).toFixed(1)
                                : '0'}
                            </span>
                            <Star className="w-3 h-3 fill-current" />
                          </span>
                          <span className="text-[11px] opacity-75 font-medium">
                            {vendor.count && vendor.count > 0
                              ? `Avg: ${(vendor.stars! / vendor.count).toFixed(1)} (${vendor.stars} stars / ${vendor.count} ratings)`
                              : '(0 stars / 0 ratings)'}
                          </span>
                        </div>

                        {/* Service Category Badges */}
                        <div className="mt-3 flex flex-wrap gap-1.5 min-h-[48px] items-start content-start">
                          {(Array.isArray(vendor.vendorCategory) ? vendor.vendorCategory : []).slice(0, 2).map((cat, i) => {
                            const isMatch = selectedService && typeof cat === 'string' && cat.toLowerCase().includes(selectedService.toLowerCase());
                            return (
                              <span
                                key={i}
                                className={`text-[11px] px-2.5 py-1 rounded-lg font-medium inline-flex items-center gap-1 line-clamp-1 transition-all ${isMatch
                                  ? isDark
                                    ? 'bg-[#5E9E74] text-[#111312] font-semibold shadow-sm'
                                    : 'bg-[#2A6756] text-white font-semibold shadow-sm'
                                  : isDark
                                    ? 'bg-[#202623] text-[#B8D5C4] border border-[#28332E]'
                                    : 'bg-[#EAF3ED] text-[#2A6756] border border-[#D2DED6]'
                                  }`}
                              >
                                <Sparkles className="w-2.5 h-2.5" />
                                <span>{cat}</span>
                              </span>
                            );
                          })}
                          {(Array.isArray(vendor.vendorCategory) ? vendor.vendorCategory.length : 0) > 2 && (
                            <span className="text-[10px] px-2 py-1 rounded-lg font-semibold bg-black/5 dark:bg-white/10 opacity-75 flex items-center">
                              +{(Array.isArray(vendor.vendorCategory) ? vendor.vendorCategory.length : 0) - 2} more
                            </span>
                          )}
                        </div>

                      </div>
                    </div>

                    {/* Card Footer Actions */}
                    <div className={`p-5 pt-0 border-t flex items-center gap-2 mt-2 ${isDark ? 'border-[#28332E]' : 'border-[#D2DED6]'}`}>

                      {/* Direct Phone Call Button */}
                      {vendor.vendorContact && (
                        <a
                          href={`tel:${vendor.vendorContact}`}
                          className={`p-2.5 rounded-xl border flex items-center justify-center transition-all shadow-sm ${isDark
                            ? 'border-[#28332E] bg-[#202623] text-emerald-400 hover:bg-emerald-500/20 hover:border-emerald-500/50'
                            : 'border-[#D2DED6] bg-white text-emerald-700 hover:bg-emerald-50 hover:border-emerald-300'
                            }`}
                          title={`Call ${vendor.vendorContact}`}
                        >
                          <Phone className="w-4 h-4" />
                        </a>
                      )}

                      {/* View Profile Button */}
                      <button
                        type="button"
                        onClick={() => setActiveVendorModal(vendor)}
                        className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold tracking-wider uppercase transition-all duration-300 text-center flex items-center justify-center gap-1.5 shadow-sm hover:shadow-md active:scale-[0.98] group/btn cursor-pointer ${
                          isDark
                            ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                            : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                        }`}
                      >
                        <span>View Profile</span>
                        <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </button>

                    </div>

                  </article>
                );
              })}
            </div>
          )}

        </main>

      </div>

      {/* 
        ========================================================================
        VENDOR FULL DETAIL MODAL (Matching Signature Theme)
        ========================================================================
      */}
      {activeVendorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className={`relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border p-6 sm:p-8 shadow-2xl transition-all ${isDark ? 'bg-[#181C1A] border-[#28332E] text-[#E2E8E4]' : 'bg-white border-[#D2DED6] text-[#111614]'
            }`}>

            {/* Top Right Modal Actions */}
            <div className="absolute top-5 right-5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => doAddWishlist(activeVendorModal.vendorMail)}
                title={favList.includes(activeVendorModal.vendorMail) ? "Wishlisted (Click to toggle)" : "Add to Wishlist"}
                className={`p-2 rounded-xl border text-xs font-semibold cursor-pointer transition-all flex items-center gap-1.5 shadow-sm ${
                  favList.includes(activeVendorModal.vendorMail)
                    ? isDark
                      ? 'bg-[#5E9E74] text-[#111312] border-[#5E9E74]'
                      : 'bg-[#2A6756] text-white border-[#2A6756]'
                    : isDark
                    ? 'bg-[#202623] border-[#28332E] text-[#5E9E74] hover:bg-[#5E9E74] hover:text-[#111312]'
                    : 'bg-neutral-100 border-neutral-300 text-[#2A6756] hover:bg-[#2A6756] hover:text-white'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${favList.includes(activeVendorModal.vendorMail) ? 'fill-current' : ''}`} />
                <span className="hidden sm:inline">
                  {favList.includes(activeVendorModal.vendorMail) ? 'Wishlisted' : 'Wishlist'}
                </span>
              </button>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveVendorModal(null)}
                className="p-2 rounded-xl text-neutral-500 hover:text-neutral-800 dark:hover:text-white bg-neutral-100 dark:bg-neutral-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Header */}
            <div className="pr-12">
              <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider border ${
                isDark
                  ? 'bg-[#5E9E74]/15 text-[#5E9E74] border-[#5E9E74]/30'
                  : 'bg-[#2A6756]/10 text-[#2A6756] border-[#2A6756]/20'
              }`}>
                <Check className="w-3" />
                <span>Verified Vendor Profile</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif-luxury mt-2.5">
                {activeVendorModal.vendorBusiness || activeVendorModal.vendorName}
              </h2>
              <p className="text-xs sm:text-sm opacity-75 mt-1 flex items-center gap-1.5">
                <MapPin className={`w-3.5 h-3.5 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                <span>{activeVendorModal.vendorArea ? `${activeVendorModal.vendorArea}, ` : ''}{activeVendorModal.vendorCity}</span>
              </p>
              {/* Modal Rating Display */}
              <div className="mt-2.5 flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-bold">
                  <span>
                    {activeVendorModal.count && activeVendorModal.count > 0
                      ? (activeVendorModal.stars! / activeVendorModal.count).toFixed(1)
                      : '0'}
                  </span>
                  <Star className="w-3.5 h-3.5 fill-current" />
                </span>
                <span className="text-xs opacity-75">
                  {activeVendorModal.count && activeVendorModal.count > 0
                    ? `Avg: ${(activeVendorModal.stars! / activeVendorModal.count).toFixed(1)} (${activeVendorModal.stars} stars / ${activeVendorModal.count} ratings)`
                    : '(0 stars / 0 ratings)'}
                </span>
              </div>
            </div>

            {/* Image Gallery - only shown if vendor uploaded photos */}
            {(getValidPic(activeVendorModal.vendorPic1) || getValidPic(activeVendorModal.vendorPic2)) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                {getValidPic(activeVendorModal.vendorPic1) && (
                  <div className={`h-52 rounded-2xl overflow-hidden border shadow-sm ${isDark ? 'border-[#28332E] bg-neutral-900' : 'border-[#D2DED6] bg-neutral-100'}`}>
                    <img
                      src={activeVendorModal.vendorPic1}
                      alt="Portfolio 1"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                {getValidPic(activeVendorModal.vendorPic2) && (
                  <div className={`h-52 rounded-2xl overflow-hidden border shadow-sm ${isDark ? 'border-[#28332E] bg-neutral-900' : 'border-[#D2DED6] bg-neutral-100'}`}>
                    <img
                      src={activeVendorModal.vendorPic2}
                      alt="Portfolio 2"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Services Offered */}
            <div className="mb-6">
              <h4 className={`text-xs font-bold uppercase tracking-wider mb-2.5 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`}>
                Services & Theme Setups Offered
              </h4>
              <div className="flex flex-wrap gap-2">
                {(Array.isArray(activeVendorModal.vendorCategory) ? activeVendorModal.vendorCategory : []).map((cat, i) => (
                  <span
                    key={i}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                      isDark
                        ? 'bg-[#202623] text-[#B8D5C4] border-[#28332E]'
                        : 'bg-[#EAF3ED] text-[#2A6756] border-[#D2DED6]'
                    }`}
                  >
                    ✨ {cat}
                  </span>
                ))}
              </div>
            </div>

            {/* Contact Details Grid */}
            <div className={`p-5 rounded-2xl border space-y-3 text-xs ${isDark ? 'bg-[#141715] border-[#28332E]' : 'bg-[#F4F7F5] border-[#D2DED6]'
              }`}>
              {activeVendorModal.vendorAddress && (
                <div className="flex items-start gap-2.5">
                  <span className="font-semibold w-24 shrink-0 opacity-70">Address:</span>
                  <span className="font-medium">{activeVendorModal.vendorAddress}</span>
                </div>
              )}
              {activeVendorModal.vendorContact && (
                <div className="flex items-center gap-2.5">
                  <span className="font-semibold w-24 shrink-0 opacity-70">Phone:</span>
                  <a href={`tel:${activeVendorModal.vendorContact}`} className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline">
                    {activeVendorModal.vendorContact}
                  </a>
                </div>
              )}
              {activeVendorModal.vendorMail && (
                <div className="flex items-center gap-2.5">
                  <span className="font-semibold w-24 shrink-0 opacity-70">Email:</span>
                  <a href={`mailto:${activeVendorModal.vendorMail}`} className={`font-semibold hover:underline ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`}>
                    {activeVendorModal.vendorMail}
                  </a>
                </div>
              )}
              {activeVendorModal.vendorInsta && (
                <div className="flex items-center gap-2.5">
                  <span className="font-semibold w-24 shrink-0 opacity-70">Instagram:</span>
                  <a
                    href={`https://instagram.com/${activeVendorModal.vendorInsta}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-pink-600 font-medium hover:underline flex items-center gap-1"
                  >
                    @{activeVendorModal.vendorInsta}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
              {activeVendorModal.vendorWebsite && (
                <div className="flex items-center gap-2.5">
                  <span className="font-semibold w-24 shrink-0 opacity-70">Website:</span>
                  <a
                    href={activeVendorModal.vendorWebsite}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-500 hover:underline flex items-center gap-1"
                  >
                    {activeVendorModal.vendorWebsite}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
              {activeVendorModal.vendorContact && (
                <a
                  href={`tel:${activeVendorModal.vendorContact}`}
                  className="w-full sm:flex-1 py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-center bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white shadow-sm flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {activeVendorModal.vendorContact}</span>
                </a>
              )}
              {activeVendorModal.vendorMail && (
                <a
                  href={`mailto:${activeVendorModal.vendorMail}?subject=Inquiry for ${selectedEvent || 'Event'}&body=Hello, I found your services on UtsavHub for ${selectedEvent || 'an event'}.`}
                  className={`w-full sm:flex-1 py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-center border-2 flex items-center justify-center gap-2 transition-all ${
                    isDark
                      ? 'border-[#5E9E74] text-[#5E9E74] hover:bg-[#5E9E74] hover:text-[#111312]'
                      : 'border-[#2A6756] text-[#2A6756] hover:bg-[#2A6756] hover:text-white'
                  }`}
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Email Inquiry</span>
                </a>
              )}
            </div>

          </div>
        </div>
      )}

      {/* Wishlist Toast Notification */}
      {wishlistToast && (
        <div className={`fixed bottom-6 right-6 z-50 max-w-sm sm:max-w-md border-2 rounded-2xl shadow-2xl p-4 flex items-center justify-between gap-3 animate-fadeIn backdrop-blur-xl ${
          isDark
            ? 'bg-[#181C1A] text-[#E2E8E4] border-[#5E9E74]'
            : 'bg-white text-[#111614] border-[#2A6756]'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
              isDark ? 'bg-[#202623] text-[#5E9E74]' : 'bg-[#EAF3ED] text-[#2A6756]'
            }`}>
              <Bookmark className="w-4 h-4 fill-current" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-semibold">
                {wishlistToast}
              </p>
              {wishlistToast.toLowerCase().includes('wishlist in dashboard') && (
                <button
                  type="button"
                  onClick={() => navigate('/favs', { state: { allowedViaButton: true } })}
                  className={`text-[11px] font-bold underline underline-offset-2 mt-0.5 inline-flex items-center gap-1 cursor-pointer transition-colors ${
                    isDark ? 'text-[#5E9E74] hover:text-[#6EB586]' : 'text-[#2A6756] hover:text-[#205144]'
                  }`}
                >
                  Go to Wishlist <ChevronRight className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setWishlistToast(null)}
            className="p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors shrink-0 cursor-pointer"
            aria-label="Close notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
};

export default VendorSearch;
