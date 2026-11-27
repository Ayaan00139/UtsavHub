import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Search,
  Mail,
  Phone,
  MapPin,
  Building2,
  Sparkles,
  Star,
  Bookmark,
  X,
  RefreshCw
} from 'lucide-react';
import { API_BASE_URL } from '../config/api';

const DEFAULT_BACKEND_URL = API_BASE_URL;

const getValidPic = (pic?: string): string | null => {
  if (!pic || pic === 'nopic.jpg' || pic === 'undefined' || pic === 'null') return null;
  return pic;
};

export const Fav: React.FC = () => {
  const navigate = useNavigate();
  const [vendors, setVendors] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [hoverRatings, setHoverRatings] = useState<Record<string, number>>({});

  const [isDark, setIsDark] = useState<boolean>(() => {
    return typeof window !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false;
  });

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  // Rate vendor with 1-5 stars via axios call to backend
  const handleRateVendor = async (vendorMail: string, starCount: number) => {
    try {
      const res = await axios.post(`${DEFAULT_BACKEND_URL}/rating/rate`, {
        vendorMail,
        stars: starCount,
      });

      if (res.data.status) {
        fetchFavs(); // Reload updated ratings from backend
      }
    } catch (err: any) {
      console.error('Error submitting rating:', err?.response?.data?.msg || err?.response?.data?.message || err.message);
    }
  };

  // Fetch wishlisted vendors on component mount
  useEffect(() => {
    fetchFavs();
  }, []);

  // Fetch wishlisted vendors for the logged-in citizen
  const fetchFavs = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${DEFAULT_BACKEND_URL}/fav/get`);
      if (res.data.status) {
        setVendors(res.data.vendors || []);
      } else {
        setVendors([]);
      }
    } catch (err: any) {
      console.error('Error fetching favorites:', err);
      setVendors([]);
    } finally {
      setLoading(false);
    }
  };

  // Remove vendor from favs
  const removeFav = async (vendorMail: string) => {
    try {
      const res = await axios.post(`${DEFAULT_BACKEND_URL}/fav/remove`, {
        vendoremail: vendorMail,
      });
      if (res.data.status) {
        setVendors((prev) => prev.filter((v) => v.vendorMail !== vendorMail));
      }
    } catch (err: any) {
      console.error('Error removing favorite:', err?.response?.data?.msg || err?.response?.data?.message || err.message);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

      {/* Header & Breadcrumb */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={() => navigate('/customer/search', { state: { allowedViaButton: true } })}
            className={`inline-flex items-center gap-1.5 text-xs font-semibold mb-2 cursor-pointer transition-colors ${
              isDark ? 'text-[#5E9E74] hover:text-[#6EB586]' : 'text-[#2A6756] hover:text-[#205144]'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Vendor Search</span>
          </button>

          <div className="flex items-center gap-2">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
              isDark ? 'bg-[#202623] text-[#5E9E74]' : 'bg-[#EAF3ED] text-[#2A6756]'
            }`}>
              <Bookmark className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-serif-luxury font-bold tracking-tight">
                My Wishlist (FAVS)
              </h1>
              <p className="text-xs sm:text-sm opacity-70">
                Saved event vendors shortlisted by customer email
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('/customer/search', { state: { allowedViaButton: true } })}
          className={`self-start sm:self-auto px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider shadow-sm transition-all flex items-center gap-1.5 cursor-pointer ${
            isDark
              ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
              : 'bg-[#2A6756] hover:bg-[#205144] text-white'
          }`}
        >
          <Search className="w-3.5 h-3.5" />
          <span>Explore More Vendors</span>
        </button>
      </div>

      {/* Wishlist Status / Action Bar */}
      <div className={`mb-6 flex items-center justify-between p-4 rounded-2xl border backdrop-blur-md shadow-sm ${
        isDark ? 'border-[#28332E] bg-[#181C1A]' : 'border-[#D2DED6] bg-white'
      }`}>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold opacity-70">Shortlisted Vendors:</span>
          <span className={`px-2.5 py-0.5 rounded-full font-bold text-xs ${
            isDark ? 'bg-[#5E9E74]/15 text-[#5E9E74]' : 'bg-[#2A6756]/10 text-[#2A6756]'
          }`}>
            {vendors.length}
          </span>
        </div>

        <button
          type="button"
          onClick={fetchFavs}
          disabled={loading}
          className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50 ${
            isDark
              ? 'border-[#28332E] bg-[#202623] text-[#E2E8E4] hover:bg-[#28332E]'
              : 'border-[#D2DED6] bg-[#F4F7F5] text-[#111614] hover:bg-[#EAF3ED]'
          }`}
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>{loading ? 'Refreshing...' : 'Refresh'}</span>
        </button>
      </div>

      {/* Results Header */}
      {vendors.length > 0 && (
        <div className="mb-4 flex items-center justify-between text-xs font-semibold opacity-80">
          <span>{vendors.length} Wishlisted {vendors.length === 1 ? 'Vendor' : 'Vendors'}</span>
          <span className="text-[11px] opacity-70">Click ✕ Remove to remove from FAVS</span>
        </div>
      )}

      {/* Vendors Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {vendors.map((vendor, idx) => {
          const cardImg = getValidPic(vendor.vendorPic1) || getValidPic(vendor.vendorPic2);

          return (
            <article
              key={vendor._id || vendor.vendorMail || idx}
              className={`group relative rounded-2xl border overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between ${
                isDark
                  ? 'border-[#28332E] bg-[#181C1A]'
                  : 'border-[#D2DED6] bg-white'
              }`}
            >
              {/* Top-Right Remove Button */}
              <button
                type="button"
                onClick={() => removeFav(vendor.vendorMail)}
                title="Remove from FAVS"
                className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-xl bg-black/60 backdrop-blur-md text-white/90 hover:bg-red-600 hover:text-white border border-white/20 text-xs font-semibold flex items-center gap-1 transition-all shadow-md cursor-pointer hover:scale-105"
              >
                <X className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>

              <div>
                {/* Header: Photo or Stylized Avatar */}
                {cardImg ? (
                  <div className="relative h-44 w-full overflow-hidden bg-neutral-200 dark:bg-neutral-800">
                    <img
                      src={cardImg}
                      alt={vendor.vendorBusiness || 'Vendor'}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                    {vendor.vendorCity && (
                      <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-semibold border border-white/15 flex items-center gap-1">
                        <MapPin className={`w-3 h-3 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                        <span>{vendor.vendorCity}</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className={`relative h-28 w-full flex flex-col justify-between px-5 py-3.5 border-b ${
                    isDark ? 'bg-[#202623] border-[#28332E]' : 'bg-[#EAF3ED] border-[#D2DED6]'
                  }`}>
                    <div className={`w-10 h-10 rounded-xl text-white flex items-center justify-center font-bold font-serif-luxury text-base shadow-md shrink-0 ${
                      isDark ? 'bg-[#5E9E74] text-[#111312]' : 'bg-[#2A6756] text-white'
                    }`}>
                      {(vendor.vendorBusiness || vendor.vendorName || 'V').charAt(0).toUpperCase()}
                    </div>
                    {vendor.vendorCity && (
                      <div className="flex">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-black/40 text-white backdrop-blur-md border border-white/10 flex items-center gap-1 shadow-sm">
                          <MapPin className={`w-3 h-3 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                          <span>{vendor.vendorCity}</span>
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* Card Content */}
                <div className="p-5">
                  <h3
                    className={`font-bold text-base sm:text-lg font-serif-luxury tracking-tight line-clamp-1 transition-colors ${
                      isDark ? 'text-white group-hover:text-[#5E9E74]' : 'text-[#111614] group-hover:text-[#2A6756]'
                    }`}
                    title={vendor.vendorBusiness}
                  >
                    {vendor.vendorBusiness || vendor.vendorName || 'Event Specialist'}
                  </h3>

                  <p className="text-xs opacity-75 font-medium mt-1 flex items-center gap-1.5">
                    <Building2 className={`w-3.5 h-3.5 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                    <span>{vendor.vendorName || 'Verified Vendor'}</span>
                  </p>

                  {/* Vendor Email */}
                  <div className={`mt-2.5 p-2 rounded-lg border text-xs ${
                    isDark ? 'bg-[#202623] border-[#28332E]' : 'bg-[#F4F7F5] border-[#D2DED6]'
                  }`}>
                    <span className="font-semibold opacity-70 block text-[10px] uppercase tracking-wider">
                      Vendor emailid:
                    </span>
                    <span className={`font-mono font-medium truncate block ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`}>
                      {vendor.vendorMail}
                    </span>
                  </div>

                  {/* 5 Stars Rating Component */}
                  <div className={`mt-3 p-2.5 rounded-xl border ${
                    isDark ? 'bg-[#202623] border-[#28332E]' : 'bg-[#F4F7F5] border-[#D2DED6]'
                  }`}>
                    <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="opacity-80">Rate Vendor:</span>
                        {vendor.hasRated && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                            ✓ Rated
                          </span>
                        )}
                      </div>
                      <span className="text-amber-500 font-bold flex items-center gap-1">
                        <span>
                          {vendor.count && vendor.count > 0
                            ? (vendor.stars / vendor.count).toFixed(1)
                            : '0'}
                        </span>
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span className="text-[10px] opacity-70 font-normal">
                          ({vendor.stars || 0} / {vendor.count || 0})
                        </span>
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => {
                        const hoveredStar = hoverRatings[vendor.vendorMail] || 0;
                        const isFilled = hoveredStar > 0 && star <= hoveredStar;

                        return (
                          <button
                            key={star}
                            type="button"
                            disabled={vendor.hasRated}
                            onClick={() => handleRateVendor(vendor.vendorMail, star)}
                            onMouseEnter={() =>
                              !vendor.hasRated &&
                              setHoverRatings({ ...hoverRatings, [vendor.vendorMail]: star })
                            }
                            onMouseLeave={() =>
                              setHoverRatings({ ...hoverRatings, [vendor.vendorMail]: 0 })
                            }
                            className={`p-1 text-amber-400 transition-transform ${
                              vendor.hasRated
                                ? 'opacity-50 cursor-not-allowed'
                                : 'hover:scale-125 cursor-pointer'
                            }`}
                            title={vendor.hasRated ? 'Already rated' : `Rate ${star} stars`}
                          >
                            <Star
                              className={`w-5 h-5 transition-colors ${
                                isFilled
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-neutral-400 dark:text-neutral-600 hover:text-amber-300'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Service Badges */}
                  {Array.isArray(vendor.vendorCategory) && vendor.vendorCategory.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {vendor.vendorCategory.slice(0, 2).map((cat: string, i: number) => (
                        <span
                          key={i}
                          className={`text-[10px] px-2 py-0.5 rounded-md border inline-flex items-center gap-1 ${
                            isDark
                              ? 'bg-[#202623] text-[#B8D5C4] border-[#28332E]'
                              : 'bg-[#EAF3ED] text-[#2A6756] border-[#D2DED6]'
                          }`}
                        >
                          <Sparkles className="w-2.5 h-2.5" />
                          <span>{cat}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className={`p-4 pt-0 border-t flex items-center gap-2 mt-2 ${isDark ? 'border-[#28332E]' : 'border-[#D2DED6]'}`}>
                {vendor.vendorContact && (
                  <a
                    href={`tel:${vendor.vendorContact}`}
                    className={`flex-1 py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                      isDark
                        ? 'border-[#28332E] bg-[#202623] text-emerald-400 hover:bg-emerald-500/20'
                        : 'border-[#D2DED6] bg-[#F4F7F5] text-emerald-700 hover:bg-emerald-50'
                    }`}
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call</span>
                  </a>
                )}
                {vendor.vendorMail && (
                  <a
                    href={`mailto:${vendor.vendorMail}?subject=Inquiry from Wishlist`}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      isDark
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                    }`}
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email</span>
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Empty State */}
      {!loading && vendors.length === 0 && (
        <div className={`rounded-2xl border p-12 text-center flex flex-col items-center justify-center ${
          isDark ? 'border-[#28332E] bg-[#181C1A]' : 'border-[#D2DED6] bg-white shadow-sm'
        }`}>
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${
            isDark ? 'bg-[#202623] text-[#5E9E74]' : 'bg-[#EAF3ED] text-[#2A6756]'
          }`}>
            <Bookmark className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold">No Wishlisted Vendors Found</h3>
          <p className="text-xs sm:text-sm opacity-70 max-w-md mt-1.5 mb-6 leading-relaxed">
            You have not added any vendors to your wishlist yet. Search vendors and click Wishlist to save them!
          </p>
          <button
            type="button"
            onClick={() => navigate('/customer/search', { state: { allowedViaButton: true } })}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider shadow-sm transition-all cursor-pointer ${
              isDark
                ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                : 'bg-[#2A6756] hover:bg-[#205144] text-white'
            }`}
          >
            Find Vendors
          </button>
        </div>
      )}

    </div>
  );
};

export default Fav;
