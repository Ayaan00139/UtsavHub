import React, { useState, useRef, useId, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  Building2, 
  Mail, 
  User, 
  MapPin, 
  Calendar, 
  Globe, 
  Instagram, 
  UploadCloud, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw, 
  Save, 
  Check, 
  X, 
  FileImage,
  Sparkles
} from 'lucide-react';
import { VendorFormData, FormErrors, FormActionFeedback } from '../../types/vendor';
import { EVENT_CATEGORIES, POPULAR_PUNJAB_CITIES, BATHINDA_POPULAR_AREAS } from './vendorData';
import { API_BASE_URL } from '../../config/api';

// Backend server URL pointing to your Express + MongoDB server
// const SERVER_URL = 'http://localhost:2005';

interface VendorRegistrationProps {
  isDarkMode?: boolean;
  toggleDarkMode?: () => void;
}

// All values set to null so nothing is pre-filled
const initialFormState: VendorFormData = {
  vendorMail: null,
  vendorName: null,
  vendorContact: null,
  vendorBusiness: null,
  vendorArea: null,
  vendorAddress: null,
  vendorCity: null,
  vendorEstd: null,
  vendorCategory: [],
  vendorWebsite: null,
  vendorInsta: null,
  vendorPic1: null,
  vendorPic2: null,
};

export const VendorRegistration: React.FC<VendorRegistrationProps> = ({
  isDarkMode: externalDarkMode,
}) => {
  // Theme state
  const isDark = externalDarkMode !== undefined 
    ? externalDarkMode 
    : (typeof window !== 'undefined' ? document.documentElement.classList.contains('dark') : false);

  // Form State (all null initially)
  const location = useLocation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<VendorFormData>(initialFormState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isFetchedMode, setIsFetchedMode] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<FormActionFeedback>({ type: 'idle', message: '' });
  const [processStage, setProcessStage] = useState<'idle' | 'saving' | 'updating' | 'fetching'>('idle');
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState<boolean>(false);

  const isProcessing = feedback.type === 'loading' || processStage !== 'idle';

  // Prefill email if redirected from Signup or logged in
  useEffect(() => {
    const activeEmail = location.state?.email || localStorage.getItem('user_email');
    if (activeEmail) {
      setFormData(prev => ({ ...prev, vendorMail: activeEmail }));
    }
  }, [location.state]);
  
  // Real File state for multipart upload
  const [vendorPic1File, setVendorPic1File] = useState<File | null>(null);
  const [vendorPic2File, setVendorPic2File] = useState<File | null>(null);

  // File input refs
  const vendorPic1InputRef = useRef<HTMLInputElement>(null);
  const vendorPic2InputRef = useRef<HTMLInputElement>(null);

  // Accessible IDs
  const vendorPic1HelpId = useId();
  const vendorPic2HelpId = useId();

  // Anchor ref to scroll up to loading bar / feedback
  const feedbackAnchorRef = useRef<HTMLDivElement>(null);

  const scrollToFeedback = () => {
    feedbackAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    document.documentElement.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    document.body.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  // Handle standard input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (name === 'vendorMail') {
      setIsFetchedMode(false);
    }

    if (errors[name as keyof VendorFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  // Toggle category
  const handleToggleCategory = (categoryName: string) => {
    setFormData(prev => {
      const exists = prev.vendorCategory.includes(categoryName);
      const updated = exists 
        ? prev.vendorCategory.filter(cat => cat !== categoryName)
        : [...prev.vendorCategory, categoryName];
      return { ...prev, vendorCategory: updated };
    });
    if (errors.vendorCategory) {
      setErrors(prev => ({ ...prev, vendorCategory: undefined }));
    }
  };

  // Remove category tag
  const handleRemoveCategory = (catName: string) => {
    setFormData(prev => ({
      ...prev,
      vendorCategory: prev.vendorCategory.filter(c => c !== catName)
    }));
  };

  // File upload with URL.createObjectURL preview
  const handleFileUpload = (
    field: 'vendorPic1' | 'vendorPic2', 
    file: File | null
  ) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setFeedback({
        type: 'error',
        message: `${field === 'vendorPic1' ? 'Shop picture' : 'Business certificate'} must be an image file (PNG, JPG, etc.)`
      });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setFeedback({
        type: 'error',
        message: `${field === 'vendorPic1' ? 'Shop picture' : 'Certificate picture'} must be under 5MB`
      });
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    if (field === 'vendorPic1') {
      setVendorPic1File(file);
      setFormData(prev => ({ ...prev, vendorPic1: previewUrl }));
    } else {
      setVendorPic2File(file);
      setFormData(prev => ({ ...prev, vendorPic2: previewUrl }));
    }

    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }

    setFeedback({
      type: 'success',
      message: `${field === 'vendorPic1' ? 'Shop picture' : 'Certificate picture'} attached successfully!`
    });
    setTimeout(() => setFeedback({ type: 'idle', message: '' }), 3000);
  };

  // Validation
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    const email = formData.vendorMail?.trim() || '';
    if (!email) {
      newErrors.vendorMail = 'Email ID is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.vendorMail = 'Please enter a valid email address';
    }

    if (!formData.vendorName?.trim()) newErrors.vendorName = 'Contact Name is required';
    
    const contact = formData.vendorContact?.trim() || '';
    if (!contact) {
      newErrors.vendorContact = 'Contact Number is required';
    } else if (!/^\d{10}$/.test(contact.replace(/\D/g, ''))) {
      newErrors.vendorContact = 'Enter a valid 10-digit mobile number';
    }

    if (!formData.vendorBusiness?.trim()) newErrors.vendorBusiness = 'Business Name is required';
    if (!formData.vendorCity?.trim()) newErrors.vendorCity = 'City is required';
    if (!formData.vendorArea?.trim()) newErrors.vendorArea = 'Area/Locality is required';
    
    if (formData.vendorCategory.length === 0) {
      newErrors.vendorCategory = 'Select at least one business category';
    }

    if (formData.vendorEstd && (isNaN(Number(formData.vendorEstd)) || Number(formData.vendorEstd) < 1950 || Number(formData.vendorEstd) > new Date().getFullYear())) {
      newErrors.vendorEstd = `Year must be between 1950 and ${new Date().getFullYear()}`;
    }

    if (!formData.vendorPic1 && !vendorPic1File) {
      newErrors.vendorPic1 = 'Shop picture is required';
    }

    if (!formData.vendorPic2 && !vendorPic2File) {
      newErrors.vendorPic2 = 'Business certificate picture is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // -------------------------------------------------------------
  // SERVER CRUD OPERATIONS
  // -------------------------------------------------------------

  // 1. Fetch record by emailid / vendorMail
 useEffect(()=>{
  doFetch()
 },[])

  const doFetch = async () => {
    const email = formData.vendorMail?.trim() || '';

    setProcessStage('fetching');

    try {
      let url = `${API_BASE_URL}/vendor/find`;
      const frmdata = new FormData();
      frmdata.append('vendorMail', email);

      const resp = await axios.post(url, frmdata, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (resp.data.status === true && resp.data.msg) {
        const record = { ...resp.data.msg };
        delete record._id;
        delete record.__v;

        // Parse categories if returned as string
        const rawCats = record.vendorCategory || [];
        let parsedCats: string[] = [];
        if (typeof rawCats === 'string') {
          try {
            parsedCats = JSON.parse(rawCats);
          } catch {
            parsedCats = rawCats.split(',').map((s: string) => s.trim());
          }
        } else if (Array.isArray(rawCats)) {
          parsedCats = rawCats;
        }

        setFormData(prev => ({
          ...prev,
          vendorMail: record.vendorMail,
          vendorName: record.vendorName,
          vendorContact: record.vendorContact,
          vendorBusiness: record.vendorBusiness,
          vendorArea: record.vendorArea,
          vendorAddress: record.vendorAddress,
          vendorCity: record.vendorCity,
          vendorEstd: record.vendorEstd,
          vendorCategory: parsedCats,
          vendorWebsite: record.vendorWebsite,
          vendorInsta: record.vendorInsta,
          vendorPic1: record.vendorPic1,
          vendorPic2: record.vendorPic2,
        }));
        setVendorPic1File(record.vendorPic1);
        setVendorPic2File(record.vendorPic2);
        setIsFetchedMode(true);
        setFeedback({ type: 'idle', message: '' });
      } else {
        setIsFetchedMode(false);
      }
    } catch (err: any) {
      console.error('Fetch error:', err);
    } finally {
      setProcessStage('idle');
    }
  };

  // 2. Save new vendor
  const doSave = async () => {
    scrollToFeedback();
    if (!validateForm()) {
      setFeedback({ type: 'error', message: 'Please fix the highlighted errors before saving.' });
      return;
    }

    setProcessStage('saving');
    setFeedback({ type: 'loading', message: 'Registering vendor profile & uploading certificates...' });

    try {
      let url = `${API_BASE_URL}/vendor/signup`;
      const frmdata = new FormData();

      frmdata.append('vendorMail', formData.vendorMail || '');
      frmdata.append('vendomail', formData.vendorMail || '');
      frmdata.append('vendorName', formData.vendorName || '');
      frmdata.append('vendorContact', formData.vendorContact || '');
      frmdata.append('vendorBusiness', formData.vendorBusiness || '');
      frmdata.append('vendorArea', formData.vendorArea || '');
      frmdata.append('vendorAddress', formData.vendorAddress || '');
      frmdata.append('vendorCity', formData.vendorCity || '');
      frmdata.append('vendorEstd', formData.vendorEstd || '');
      frmdata.append('vendorCategory', JSON.stringify(formData.vendorCategory));
      frmdata.append('vendorWebsite', formData.vendorWebsite || '');
      frmdata.append('vendorInsta', formData.vendorInsta || '');

      if (vendorPic1File) frmdata.append('vendorPic1', vendorPic1File);
      if (vendorPic2File) frmdata.append('vendorPic2', vendorPic2File);

      const resp = await axios.post(url, frmdata, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (resp.data.status) {
        const msg = typeof resp.data.msg === 'string' ? resp.data.msg : 'Vendor Profile Registered Successfully!';
        setFeedback({ type: 'success', message: `🎉 ${msg} Redirecting to Dashboard...` });
        setIsFetchedMode(false);
        if (formData.vendorMail) {
          localStorage.setItem('user_email', formData.vendorMail);
          localStorage.setItem('user_type', 'Vendor');
        }
        setTimeout(() => {
          navigate('/vendor/dashboard');
        }, 1500);
      } else {
        let errorMsg = 'Failed to save vendor. A vendor with this Email ID already exists in the database!';
        if (typeof resp.data.msg === 'string' && resp.data.msg.trim() !== '') {
          errorMsg = resp.data.msg;
        } else if (resp.data.msg?.code === 11000) {
          errorMsg = `Email "${formData.vendorMail}" is already registered. Please click Fetch to view/update, or use another email.`;
        }
        setFeedback({ type: 'error', message: `⚠️ ${errorMsg}` });
      }
    } catch (err: any) {
      console.error('Save error:', err);
      const msg = err.response?.data?.msg || err.message || 'Error saving record to database';
      setFeedback({ type: 'error', message: msg });
    } finally {
      setProcessStage('idle');
    }
  };

  // 3. Update existing vendor
  const doUpdate = async () => {
    if (!isFetchedMode) return;
    scrollToFeedback();
    if (!validateForm()) {
      setFeedback({ type: 'error', message: 'Please fix the highlighted errors before updating.' });
      return;
    }

    setProcessStage('updating');
    setFeedback({ type: 'loading', message: 'Updating vendor profile & documents...' });

    try {
      let url = `${API_BASE_URL}/vendor/update`;
      const frmdata = new FormData();

      frmdata.append('vendorMail', formData.vendorMail || '');
      frmdata.append('vendomail', formData.vendorMail || '');
      frmdata.append('vendorName', formData.vendorName || '');
      frmdata.append('vendorContact', formData.vendorContact || '');
      frmdata.append('vendorBusiness', formData.vendorBusiness || '');
      frmdata.append('vendorArea', formData.vendorArea || '');
      frmdata.append('vendorAddress', formData.vendorAddress || '');
      frmdata.append('vendorCity', formData.vendorCity || '');
      frmdata.append('vendorEstd', formData.vendorEstd || '');
      frmdata.append('vendorCategory', JSON.stringify(formData.vendorCategory));
      frmdata.append('vendorWebsite', formData.vendorWebsite || '');
      frmdata.append('vendorInsta', formData.vendorInsta || '');

      if (vendorPic1File) frmdata.append('vendorPic1', vendorPic1File);
      if (vendorPic2File) frmdata.append('vendorPic2', vendorPic2File);

      const resp = await axios.post(url, frmdata, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (resp.data.status) {
        const msg = typeof resp.data.msg === 'string' ? resp.data.msg : 'Vendor Profile Updated Successfully!';
        setFeedback({ type: 'success', message: `✨ ${msg} Redirecting to Dashboard...` });
        if (formData.vendorMail) {
          localStorage.setItem('user_email', formData.vendorMail);
          localStorage.setItem('user_type', 'Vendor');
        }
        setTimeout(() => {
          navigate('/vendor/dashboard');
        }, 1500);
      } else {
        let errorMsg = 'Failed to update vendor record in database.';
        if (typeof resp.data.msg === 'string' && resp.data.msg.trim() !== '') {
          errorMsg = resp.data.msg;
        } else if (resp.data.msg?.code === 11000) {
          errorMsg = `Email "${formData.vendorMail}" conflicts with an existing vendor record.`;
        }
        setFeedback({ type: 'error', message: `⚠️ ${errorMsg}` });
      }
    } catch (err: any) {
      console.error('Update error:', err);
      const msg = err.response?.data?.msg || err.message || 'Error updating record in database';
      setFeedback({ type: 'error', message: msg });
    } finally {
      setProcessStage('idle');
    }
  };

  // Calculate profile completeness score
  const calculateCompleteness = (): number => {
    const keys: (keyof VendorFormData)[] = [
      'vendorMail', 'vendorName', 'vendorContact', 'vendorBusiness', 'vendorArea', 'vendorAddress', 'vendorCity', 'vendorEstd', 'vendorWebsite', 'vendorInsta', 'vendorPic1', 'vendorPic2'
    ];
    let filled = 0;
    keys.forEach(k => {
      const val = formData[k];
      if (val && String(val).trim().length > 0) filled++;
    });
    if (formData.vendorCategory.length > 0) filled += 1;
    return Math.round((filled / (keys.length + 1)) * 100);
  };

  const completeness = calculateCompleteness();

  return (
    <div className="relative w-full max-w-5xl mx-auto my-6 px-4 sm:px-6 transition-colors duration-300">
      
      {/* Main Card with Theme Toggle Header */}
      <div className={`relative rounded-3xl overflow-hidden p-6 sm:p-10 transition-all duration-300 border ${
        isDark 
          ? 'bg-[#181C1A] border-[#28332E] shadow-2xl text-[#E2E8E4]' 
          : 'bg-[#FFFFFF] border-[#D2DED6] shadow-md text-[#111614]'
      }`}>
        
        {/* Top Accent Line in Palette Evergreen & Sage */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#2A6756] via-[#5E9E74] to-[#B8D5C4]" />

        {/* Header Section */}
        <div className="text-center mb-8 relative">
          <h1 className={`font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight ${
            isDark ? 'text-[#E2E8E4]' : 'text-[#111614]'
          }`}>
            Vendor Registration
          </h1>
          
          <p className={`mt-2 text-sm sm:text-base max-w-xl mx-auto ${
            isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
          }`}>
            Connect your decoration, catering, photography, or venue business with city event organizers and celebratory hosts.
          </p>

          {/* Completeness Bar */}
          <div className="mt-5 max-w-md mx-auto">
            <div className="flex justify-between items-center text-xs mb-1.5 font-medium">
              <span className={`flex items-center gap-1.5 ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
                <Building2 className={`w-3.5 h-3.5 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                Profile Strength
              </span>
              <span className={`font-semibold ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`}>{completeness}% Complete</span>
            </div>
            <div className={`w-full rounded-full h-2 p-0.5 border overflow-hidden ${
              isDark ? 'bg-[#111312] border-[#28332E]' : 'bg-neutral-100 border-[#D2DED6]'
            }`}>
              <div 
                className="bg-gradient-to-r from-[#2A6756] to-[#5E9E74] h-full rounded-full transition-all duration-700 ease-out"
                style={{ width: `${completeness}%` }}
              />
            </div>
          </div>
        </div>

        {/* Scroll Target for Loading Bar / Feedback */}
        <div ref={feedbackAnchorRef} className="scroll-mt-28" />

        {/* Global Feedback Banner */}
        {feedback.type !== 'idle' && (
          <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 transition-all duration-300 border ${
            feedback.type === 'loading'
              ? isDark ? 'bg-[#202623] border-[#5E9E74]/40 text-[#E2E8E4]' : 'bg-[#F4F7F5] border-[#2A6756]/30 text-[#111614]'
              : feedback.type === 'success'
              ? isDark ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300' : 'bg-emerald-50 border-emerald-300 text-emerald-800'
              : isDark ? 'bg-red-950/60 border-red-500/50 text-red-200' : 'bg-red-50 border-red-300 text-red-700'
          }`}>
            {feedback.type === 'loading' && <RefreshCw className={`w-5 h-5 animate-spin ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'} shrink-0`} />}
            {feedback.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />}
            {feedback.type === 'error' && <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />}
            <span className="text-sm font-medium">{feedback.message}</span>
            <button 
              type="button" 
              onClick={() => setFeedback({ type: 'idle', message: '' })}
              className={`ml-auto ${isDark ? 'text-[#9AAEA3] hover:text-white' : 'text-neutral-500 hover:text-neutral-900'}`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
          
          {/* SECTION 1: Email Identification & Fetch Bar */}
          <div className={`p-4 sm:p-5 rounded-2xl border relative ${
            isDark ? 'bg-[#111312] border-[#28332E]' : 'bg-[#F4F7F5] border-[#D2DED6]'
          }`}>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3">
              <div className="flex-1">
                <label htmlFor="vendorMail" className={`block text-xs uppercase tracking-wider font-semibold mb-1.5 ${
                  isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                }`}>
                  Email Id <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${
                    isDark ? 'text-[#9AAEA3]' : 'text-neutral-400'
                  }`} />
                  <input
                    id="vendorMail"
                    name="vendorMail"
                    type="email"
                    value={formData.vendorMail ?? ''}
                    onChange={handleInputChange}
                    readOnly={Boolean(formData.vendorMail)}
                    placeholder="e.g., vendor@events.com"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm transition-all focus:outline-none ${
                      isDark ? 'input-dark' : 'input-light'
                    } ${formData.vendorMail ? 'cursor-not-allowed opacity-80' : ''} ${errors.vendorMail ? 'border-red-500' : ''}`}
                  />
                </div>
                {formData.vendorMail && (
                  <p className={`mt-1 text-[11px] ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'} flex items-center gap-1 font-medium`}>
                    🔒 Email is linked to your account and cannot be changed.
                  </p>
                )}
                {errors.vendorMail && (
                  <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.vendorMail}
                  </p>
                )}
              </div>
            </div>

            {isFetchedMode && (
              <div className={`mt-2.5 flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg border ${
                isDark 
                  ? 'text-[#9AAEA3] bg-[#202623] border-[#28332E]' 
                  : 'text-[#2A6756] bg-emerald-50 border-emerald-200'
              }`}>
                <Check className={`w-3.5 h-3.5 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                <span>Record found. You can edit details and click <strong>Update</strong> below.</span>
              </div>
            )}
          </div>

          {/* SECTION 2: Owner & Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="vendorName" className={`block text-xs uppercase tracking-wider font-semibold mb-1.5 ${
                isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
              }`}>
                Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${
                  isDark ? 'text-[#9AAEA3]' : 'text-neutral-400'
                }`} />
                <input
                  id="vendorName"
                  name="vendorName"
                  type="text"
                  value={formData.vendorName ?? ''}
                  onChange={handleInputChange}
                  placeholder="e.g., Gurpreet Singh"
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm transition-all focus:outline-none ${
                    isDark ? 'input-dark' : 'input-light'
                  } ${errors.vendorName ? 'border-red-500' : ''}`}
                />
              </div>
              {errors.vendorName && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.vendorName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="vendorContact" className={`block text-xs uppercase tracking-wider font-semibold mb-1.5 ${
                isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
              }`}>
                Contact Number <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className={`absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`}>
                  +91
                </span>
                <input
                  id="vendorContact"
                  name="vendorContact"
                  type="tel"
                  maxLength={10}
                  value={formData.vendorContact ?? ''}
                  onChange={handleInputChange}
                  placeholder="98765 43210"
                  className={`w-full pl-12 pr-4 py-2.5 rounded-xl text-sm transition-all focus:outline-none ${
                    isDark ? 'input-dark' : 'input-light'
                  } ${errors.vendorContact ? 'border-red-500' : ''}`}
                />
              </div>
              {errors.vendorContact && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.vendorContact}
                </p>
              )}
            </div>
          </div>

          {/* SECTION 3: Business Details Header */}
          <div className="pt-3">
            <div className="flex items-center gap-3 mb-4">
              <div className={`h-px flex-1 ${isDark ? 'bg-[#28332E]' : 'bg-[#D2DED6]'}`} />
              <div className={`flex items-center gap-2 text-sm font-serif-luxury font-bold tracking-wider uppercase ${
                isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
              }`}>
                <Building2 className={`w-4 h-4 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                <span>Business Details:-</span>
              </div>
              <div className={`h-px flex-1 ${isDark ? 'bg-[#28332E]' : 'bg-[#D2DED6]'}`} />
            </div>

            {/* Business Name, Area, Address */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="vendorBusiness" className={`block text-xs uppercase tracking-wider font-semibold mb-1.5 ${
                  isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                }`}>
                  Business Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="vendorBusiness"
                  name="vendorBusiness"
                  type="text"
                  value={formData.vendorBusiness ?? ''}
                  onChange={handleInputChange}
                  placeholder="e.g., Royal Palace Decorators"
                  className={`w-full px-4 py-2.5 rounded-xl text-sm transition-all focus:outline-none ${
                    isDark ? 'input-dark' : 'input-light'
                  } ${errors.vendorBusiness ? 'border-red-500' : ''}`}
                />
                {errors.vendorBusiness && (
                  <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.vendorBusiness}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="vendorArea" className={`block text-xs uppercase tracking-wider font-semibold mb-1.5 ${
                  isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                }`}>
                  Area <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    id="vendorArea"
                    name="vendorArea"
                    type="text"
                    list="bathinda-areas"
                    value={formData.vendorArea ?? ''}
                    onChange={handleInputChange}
                    placeholder="e.g., Model Town"
                    className={`w-full px-4 py-2.5 rounded-xl text-sm transition-all focus:outline-none ${
                      isDark ? 'input-dark' : 'input-light'
                    } ${errors.vendorArea ? 'border-red-500' : ''}`}
                  />
                  <datalist id="bathinda-areas">
                    {BATHINDA_POPULAR_AREAS.map(a => (
                      <option key={a} value={a} />
                    ))}
                  </datalist>
                </div>
                {errors.vendorArea && (
                  <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.vendorArea}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="vendorAddress" className={`block text-xs uppercase tracking-wider font-semibold mb-1.5 ${
                  isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                }`}>
                  Address
                </label>
                <input
                  id="vendorAddress"
                  name="vendorAddress"
                  type="text"
                  value={formData.vendorAddress ?? ''}
                  onChange={handleInputChange}
                  placeholder="Shop No., Street, Landmark"
                  className={`w-full px-4 py-2.5 rounded-xl text-sm transition-all focus:outline-none ${
                    isDark ? 'input-dark' : 'input-light'
                  }`}
                />
              </div>
            </div>

            {/* City & Estd. In */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div>
                <label htmlFor="vendorCity" className={`block text-xs uppercase tracking-wider font-semibold mb-1.5 ${
                  isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                }`}>
                  City <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <MapPin className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                  <input
                    id="vendorCity"
                    name="vendorCity"
                    type="text"
                    list="punjab-cities"
                    value={formData.vendorCity ?? ''}
                    onChange={handleInputChange}
                    placeholder="e.g., Bathinda"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm transition-all focus:outline-none ${
                      isDark ? 'input-dark' : 'input-light'
                    } ${errors.vendorCity ? 'border-red-500' : ''}`}
                  />
                  <datalist id="punjab-cities">
                    {POPULAR_PUNJAB_CITIES.map(c => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>
                {errors.vendorCity && (
                  <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.vendorCity}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="vendorEstd" className={`block text-xs uppercase tracking-wider font-semibold mb-1.5 ${
                  isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                }`}>
                  Estd. in
                </label>
                <div className="relative">
                  <Calendar className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${
                    isDark ? 'text-[#9AAEA3]' : 'text-neutral-400'
                  }`} />
                  <input
                    id="vendorEstd"
                    name="vendorEstd"
                    type="number"
                    min="1950"
                    max={new Date().getFullYear()}
                    value={formData.vendorEstd ?? ''}
                    onChange={handleInputChange}
                    placeholder="e.g., 2018"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm transition-all focus:outline-none ${
                      isDark ? 'input-dark' : 'input-light'
                    } ${errors.vendorEstd ? 'border-red-500' : ''}`}
                  />
                </div>
                {errors.vendorEstd && (
                  <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.vendorEstd}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* SECTION 4: Select Business Categories & Selected Categories */}
          <div className="pt-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              
              {/* Category Selector Box (Vertically Centered) */}
              <div className="self-center">
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="category-select-dropdown" className={`text-xs uppercase tracking-wider font-semibold ${
                    isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                  }`}>
                    Select Business Categories <span className="text-red-500">*</span>
                  </label>
                  <span className={`text-[11px] ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
                    Deco/Photo/Catering
                  </span>
                </div>

                <div className="relative">
                  
                  <button
                    id="category-select-dropdown"
                    type="button"
                    onClick={() => setIsCategoryDropdownOpen(prev => !prev)}
                    className={`w-full h-11 px-4 rounded-xl text-left text-sm flex items-center justify-between transition-colors border ${
                      isDark 
                        ? 'bg-[#181C1A] border-[#28332E] text-[#E2E8E4] hover:border-[#5E9E74]' 
                        : 'bg-white border-[#D2DED6] text-[#111614] hover:border-[#2A6756]'
                    }`}
                  >
                    
                    <span className="truncate">
                      {formData.vendorCategory.length === 0 
                        ? 'Choose categories...' 
                        : `${formData.vendorCategory.length} category selected`}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                      isDark ? 'bg-[#202623] text-[#5E9E74]' : 'bg-[#F4F7F5] text-[#2A6756]'
                    }`}>
                      {isCategoryDropdownOpen ? '▲ Close' : '▼ Browse'}
                    </span>
                  </button>

                  {/* Dropdown Menu */}
                  {isCategoryDropdownOpen && (
                    <div className={`absolute z-20 mt-2 w-full p-3 rounded-2xl shadow-2xl backdrop-blur-xl max-h-60 overflow-y-auto space-y-1.5 border ${
                      isDark ? 'bg-[#181C1A] border-[#28332E]' : 'bg-[#FFFFFF] border-[#D2DED6]'
                    }`}>
                      <p className={`text-[11px] px-1 font-medium ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
                        Click to select:
                      </p>
                      {EVENT_CATEGORIES.map(category => {
                        const isSelected = formData.vendorCategory.includes(category.name);
                        return (
                          <button
                            key={category.id}
                            type="button"
                            onClick={() => handleToggleCategory(category.name)}
                            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-left transition-all ${
                              isSelected
                                ? isDark 
                                   ? 'bg-[#5E9E74]/20 text-[#5E9E74] border border-[#5E9E74]/40 font-semibold' 
                                  : 'bg-[#2A6756]/10 text-[#2A6756] border border-[#2A6756]/30 font-semibold'
                                : isDark
                                  ? 'hover:bg-white/5 text-[#E2E8E4]'
                                  : 'hover:bg-neutral-100 text-[#111614]'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span>{category.emoji}</span>
                              <span>{category.name}</span>
                            </span>
                            {isSelected && <Check className={`w-4 h-4 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>


                {errors.vendorCategory && (
                  <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.vendorCategory}
                  </p>
                )}
              </div>

              {/* Selected Categories Display Box (Grows as options are selected) */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className={`block text-xs uppercase tracking-wider font-semibold ${
                    isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                  }`}>
                    Selected Categories ({formData.vendorCategory.length})
                  </label>
                  {formData.vendorCategory.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, vendorCategory: [] }))}
                      className="text-[11px] text-red-500 hover:underline cursor-pointer"
                    >
                      Clear all
                    </button>
                  )}
                </div>
                <div className={`w-full min-h-[44px] p-2 rounded-xl border flex flex-wrap content-start items-center gap-1.5 transition-all duration-200 ${
                  isDark ? 'bg-[#111312] border-[#28332E]' : 'bg-[#F4F7F5] border-[#D2DED6]'
                }`}>
                  {formData.vendorCategory.length === 0 ? (
                    <span className="text-xs text-slate-400 italic px-1">No categories selected. Pick from the left.</span>
                  ) : (
                    formData.vendorCategory.map(cat => (
                      <span
                        key={cat}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border shadow-sm ${
                          isDark 
                            ? 'bg-[#202623] border-[#28332E] text-[#5E9E74]' 
                            : 'bg-white border-[#D2DED6] text-[#2A6756]'
                        }`}
                      >
                        <span>{cat}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveCategory(cat)}
                          className="hover:text-red-500 transition-colors p-0.5"
                          title="Remove"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 5: Online & Social Presence (Website & Insta Id) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label htmlFor="vendorWebsite" className={`block text-xs uppercase tracking-wider font-semibold mb-1.5 ${
                isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
              }`}>
                Website
              </label>
              <div className="relative">
                <Globe className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${
                  isDark ? 'text-[#9AAEA3]' : 'text-neutral-400'
                }`} />
                <input
                  id="vendorWebsite"
                  name="vendorWebsite"
                  type="url"
                  value={formData.vendorWebsite ?? ''}
                  onChange={handleInputChange}
                  placeholder="https://yourbrand.com"
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm transition-all focus:outline-none ${
                    isDark ? 'input-dark' : 'input-light'
                  }`}
                />
              </div>
            </div>

            <div>
              <label htmlFor="vendorInsta" className={`block text-xs uppercase tracking-wider font-semibold mb-1.5 ${
                isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
              }`}>
                Insta Id
              </label>
              <div className="relative">
                <Instagram className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                <input
                  id="vendorInsta"
                  name="vendorInsta"
                  type="text"
                  value={formData.vendorInsta ?? ''}
                  onChange={handleInputChange}
                  placeholder="@royaldecor_official"
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm transition-all focus:outline-none ${
                    isDark ? 'input-dark' : 'input-light'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* SECTION 6: Media Uploads (Shop Pic & Business Certificate) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            
            {/* Shop Pic Box */}
            <div>
              <label className={`block text-xs uppercase tracking-wider font-semibold mb-1.5 ${
                isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
              }`}>
                Shop Pic <span className="text-red-500">*</span>
              </label>
              <div 
                role="button"
                tabIndex={0}
                aria-describedby={vendorPic1HelpId}
                aria-label="Upload shop picture"
                onClick={() => vendorPic1InputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    vendorPic1InputRef.current?.click();
                  }
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (e.dataTransfer.files?.[0]) {
                    handleFileUpload('vendorPic1', e.dataTransfer.files[0]);
                  }
                }}
                className={`group relative h-40 rounded-2xl border-2 border-dashed transition-all flex flex-col items-center justify-center p-3 text-center cursor-pointer overflow-hidden ${
                  errors.vendorPic1 
                    ? 'border-red-500 bg-red-500/5' 
                    : isDark 
                      ? 'border-[#28332E] hover:border-[#5E9E74] bg-[#111312]' 
                      : 'border-[#D2DED6] hover:border-[#2A6756] bg-[#F4F7F5]'
                }`}
              >
                <input 
                  type="file" 
                  name="vendorPic1"
                  ref={vendorPic1InputRef} 
                  onChange={(e) => handleFileUpload('vendorPic1', e.target.files?.[0] || null)}
                  accept="image/*"
                  className="hidden" 
                />

                {formData.vendorPic1 ? (
                  <div className="relative w-full h-full rounded-xl overflow-hidden group">
                    <img 
                      src={formData.vendorPic1} 
                      alt="Shop Preview" 
                      className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-300"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <span className="text-xs text-white bg-black/80 px-2.5 py-1 rounded-md">
                        Change Photo
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setVendorPic1File(null);
                          setFormData(prev => ({ ...prev, vendorPic1: null }));
                        }}
                        className="p-1 rounded-md bg-red-600 text-white hover:bg-red-500"
                        title="Remove"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className={`w-10 h-10 rounded-full ${isDark ? 'bg-[#5E9E74]/15 text-[#5E9E74]' : 'bg-[#2A6756]/10 text-[#2A6756]'} flex items-center justify-center mb-2 group-hover:scale-110 transition-transform`}>
                      <UploadCloud className="w-5 h-5 text-current" />
                    </div>
                    <span className={`text-xs font-medium ${isDark ? 'text-[#E2E8E4]' : 'text-[#111614]'}`}>
                      Drop shop image or <span className={`${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'} underline`}>browse</span>
                    </span>
                    <span id={vendorPic1HelpId} className={`text-[10px] mt-1 ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
                      PNG, JPG up to 5MB
                    </span>
                  </>
                )}
              </div>
              {errors.vendorPic1 && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.vendorPic1}
                </p>
              )}
            </div>

            {/* Business Certificate (Required) */}
            <div>
              <label className={` text-xs uppercase tracking-wider font-semibold mb-1.5 flex items-center justify-between ${
                isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
              }`}>
                <span>Business Certificate <span className="text-red-500">*</span></span>
                <span className={`text-[10px] font-medium ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`}>GST / MSME / Reg.</span>
              </label>
              <div 
                role="button"
                tabIndex={0}
                aria-describedby={vendorPic2HelpId}
                aria-label="Upload business certificate"
                onClick={() => vendorPic2InputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    vendorPic2InputRef.current?.click();
                  }
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (e.dataTransfer.files?.[0]) {
                    handleFileUpload('vendorPic2', e.dataTransfer.files[0]);
                  }
                }}
                className={`group relative h-40 rounded-2xl border-2 border-dashed transition-all flex flex-col items-center justify-center p-3 text-center cursor-pointer overflow-hidden ${
                  errors.vendorPic2 
                    ? 'border-red-500 bg-red-500/5' 
                    : isDark 
                      ? 'border-[#28332E] hover:border-[#5E9E74] bg-[#111312]' 
                      : 'border-[#D2DED6] hover:border-[#2A6756] bg-[#F4F7F5]'
                }`}
              >
                <input 
                  type="file" 
                  name="vendorPic2"
                  ref={vendorPic2InputRef} 
                  onChange={(e) => handleFileUpload('vendorPic2', e.target.files?.[0] || null)}
                  accept="image/*"
                  className="hidden" 
                />

                {formData.vendorPic2 ? (
                  <div className="relative w-full h-full rounded-xl overflow-hidden group">
                    <img 
                      src={formData.vendorPic2} 
                      alt="Certificate Preview" 
                      className="w-full h-full object-contain transition-transform group-hover:scale-105 duration-300"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <span className="text-xs text-white bg-black/80 px-2.5 py-1 rounded-md">
                        Change Photo
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setVendorPic2File(null);
                          setFormData(prev => ({ ...prev, vendorPic2: null }));
                        }}
                        className="p-1 rounded-md bg-red-600 text-white hover:bg-red-500"
                        title="Remove"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className={`w-10 h-10 rounded-full ${isDark ? 'bg-[#5E9E74]/15 text-[#5E9E74]' : 'bg-[#2A6756]/10 text-[#2A6756]'} flex items-center justify-center mb-2 group-hover:scale-110 transition-transform`}>
                      <FileImage className="w-5 h-5 text-current" />
                    </div>
                    <span className={`text-xs font-medium ${isDark ? 'text-[#E2E8E4]' : 'text-[#111614]'}`}>
                      Drop certificate image or <span className={`${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'} underline`}>browse</span>
                    </span>
                    <span id={vendorPic2HelpId} className={`text-[10px] mt-1 ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
                      PNG, JPG up to 5MB
                    </span>
                  </>
                )}
              </div>
              {errors.vendorPic2 && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.vendorPic2}
                </p>
              )}
            </div>
          </div>

          {/* SECTION 7: Action Buttons (Save & Update as shown in Wireframe) */}
          <div className={`pt-6 border-t flex flex-col sm:flex-row items-center justify-center gap-4 ${
            isDark ? 'border-[#28332E]' : 'border-[#D2DED6]'
          }`}>
            
            {/* Save Button */}
            <button
              type="button"
              disabled={isProcessing}
              onClick={doSave}
              className={`w-full sm:w-64 h-12 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2 shadow-md ${
                isProcessing && processStage === 'saving'
                  ? isDark ? 'bg-[#5E9E74]/70 text-[#111312] cursor-wait' : 'bg-[#2A6756]/70 text-white cursor-wait'
                  : isProcessing
                  ? 'bg-neutral-300 dark:bg-neutral-800 text-neutral-500 cursor-not-allowed opacity-50'
                  : !isFetchedMode
                  ? isDark
                    ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312] active:scale-98 shadow-sm cursor-pointer'
                    : 'bg-[#2A6756] hover:bg-[#205144] text-white active:scale-98 shadow-sm cursor-pointer'
                  : isDark 
                    ? 'bg-[#202623] text-[#E2E8E4] hover:bg-[#28332E] border border-[#28332E] cursor-pointer' 
                    : 'bg-neutral-100 text-[#111614] hover:bg-neutral-200 border border-[#D2DED6] cursor-pointer'
              }`}
            >
              {isProcessing && processStage === 'saving' ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-current" />
                  <span>Registration in Progress...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save</span>
                </>
              )}
            </button>

            {/* Update Button */}
            <button
              type="button"
              disabled={!isFetchedMode || isProcessing}
              onClick={doUpdate}
              className={`w-full sm:w-64 h-12 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2 shadow-md ${
                isProcessing && processStage === 'updating'
                  ? isDark ? 'bg-[#5E9E74]/70 text-[#111312] cursor-wait' : 'bg-[#2A6756]/70 text-white cursor-wait'
                  : isProcessing || !isFetchedMode
                  ? isDark 
                    ? 'bg-[#202623]/60 text-[#9AAEA3]/40 border border-[#28332E]/50 cursor-not-allowed opacity-40 pointer-events-none' 
                    : 'bg-neutral-100 text-neutral-400 border border-neutral-300 cursor-not-allowed opacity-40 pointer-events-none'
                  : isDark
                  ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312] active:scale-98 shadow-sm cursor-pointer'
                  : 'bg-[#2A6756] hover:bg-[#205144] text-white active:scale-98 shadow-sm cursor-pointer'
              }`}
            >
              {isProcessing && processStage === 'updating' ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-current" />
                  <span>Updating in Progress...</span>
                </>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4" />
                  <span>Update</span>
                </>
              )}
            </button>

          </div>

        </form>
      </div>

      {/* Registration / Operation in Progress Modal Overlay */}
      {isProcessing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in p-4">
          <div
            className={`w-full max-w-sm sm:max-w-md p-6 sm:p-8 rounded-3xl border shadow-2xl flex flex-col items-center text-center transition-all ${
              isDark
                ? 'bg-[#181C1A] border-[#28332E] text-[#E2E8E4]'
                : 'bg-white border-[#D2DED6] text-[#111614]'
            }`}
          >
            {/* Spinning Brand Icon */}
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-tr ${isDark ? 'from-[#2A6756] to-[#5E9E74]' : 'from-[#5E9E74] to-[#2A6756]'} p-0.5 shadow-md flex items-center justify-center mb-4`}>
              <div
                className={`w-full h-full rounded-[14px] flex items-center justify-center ${
                  isDark ? 'bg-[#181C1A]' : 'bg-white'
                }`}
              >
                <RefreshCw className={`w-8 h-8 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'} animate-spin`} />
              </div>
            </div>

            {/* Title & Stage Description */}
            <h3 className={`font-serif-luxury text-xl font-bold ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`}>
              {processStage === 'saving'
                ? 'Registration in Progress'
                : processStage === 'updating'
                ? 'Update in Progress'
                : 'Fetching Profile'}
            </h3>

            <p className={`text-xs mt-2 leading-relaxed max-w-xs ${isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'}`}>
              {processStage === 'saving'
                ? 'Please wait while we upload your certificates and register your vendor profile...'
                : processStage === 'updating'
                ? 'Saving your updated vendor business information...'
                : 'Retrieving your registered vendor data from the database...'}
            </p>

            {/* Stepper / Progress status ticks */}
            <div className={`mt-5 w-full p-3.5 rounded-2xl border text-left space-y-2 text-xs ${
              isDark ? 'bg-[#111312] border-[#28332E]' : 'bg-[#F4F7F5] border-[#D2DED6]'
            }`}>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${isDark ? 'bg-[#5E9E74]' : 'bg-[#2A6756]'} animate-ping`} />
                <span className={`font-semibold text-xs ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`}>Status:</span>
                <span className={`truncate text-xs ${isDark ? 'text-[#E2E8E4]' : 'text-[#111614]'}`}>
                  {feedback.message}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px] opacity-75">
                <Sparkles className={`w-3.5 h-3.5 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'} shrink-0`} />
                <span>Uploading documents & saving profile data</span>
              </div>
            </div>

            {/* Animated Indeterminate Progress Bar */}
            <div className="mt-5 w-full bg-neutral-200 dark:bg-neutral-800 h-2 rounded-full overflow-hidden relative">
              <div className="absolute top-0 bottom-0 bg-gradient-to-r from-[#2A6756] via-[#5E9E74] to-[#B8D5C4] rounded-full animate-indeterminate" />
            </div>

            <p className={`text-[10px] mt-3 uppercase tracking-wider font-semibold ${
              isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
            }`}>
              Do not refresh or close this page
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default VendorRegistration;
