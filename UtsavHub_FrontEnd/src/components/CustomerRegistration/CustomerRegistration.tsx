import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Mail, 
  User, 
  MapPin, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw, 
  Eye, 
  EyeOff, 
  Save, 
  Edit3, 
  RotateCcw, 
  Check, 
  X, 
  CreditCard, 
  CheckCheck,
  UploadCloud,
  Trash2,
  FileCheck
} from 'lucide-react';
import axios from 'axios';
import { 
  CitizenFormData, 
  CitizenFormErrors, 
  FormActionFeedback, 
  POPULAR_CITIES 
} from '../../types/citizen';
import { API_BASE_URL } from '../../config/api';

export const DEFAULT_BACKEND_URL = API_BASE_URL;

/* ==================================================================== */
/* Aadhaar Card Scanner Sub-Component                                   */
/* ==================================================================== */

interface AadhaarScannerCardProps {
  side: 'front' | 'back';
  title: string;
  subtitle: string;
  previewUrl: string | null;
  isScanning: boolean;
  disabled?: boolean;
  confidenceScore?: number | null;
  onFileSelect: (file: File) => void;
  onRemove: () => void;
  isDark?: boolean;
}

export const AadhaarScannerCard: React.FC<AadhaarScannerCardProps> = ({
  side,
  title,
  subtitle,
  previewUrl,
  isScanning,
  disabled = false,
  confidenceScore,
  onFileSelect,
  onRemove,
  isDark = false
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isBlocked = isScanning || disabled;

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isBlocked) return;
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        onFileSelect(file);
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isBlocked) return;
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className={`group relative rounded-2xl border-2 transition-all duration-300 p-4 ${
        previewUrl
          ? isDark
            ? 'border-[#28332E] bg-[#141715]'
            : 'border-[#D2DED6] bg-white'
          : isDark
            ? 'border-dashed border-[#28332E] hover:border-[#5E9E74]/60 bg-[#181C1A]'
            : 'border-dashed border-[#D2DED6] hover:border-[#2A6756] bg-white'
      } ${isBlocked && !previewUrl ? 'opacity-80' : ''}`}
    >
      <input
        ref={fileInputRef}
        type="file"
        disabled={isBlocked}
        accept="image/jpeg,image/png,image/webp"
        onChange={handleInputChange}
        className="hidden"
      />

      {/* Header bar of upload box */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span
            className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center ${
              side === 'front'
                ? isDark ? 'bg-[#5E9E74]/20 text-[#5E9E74]' : 'bg-[#2A6756]/15 text-[#2A6756]'
                : isDark ? 'bg-[#202623] text-[#B8D5C4]' : 'bg-[#EAF3ED] text-[#2A6756]'
            }`}
          >
            {side === 'front' ? 'F' : 'B'}
          </span>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider">{title}</h4>
            <p className="text-[11px] opacity-60">{subtitle}</p>
          </div>
        </div>

        {previewUrl && (
          <div className="flex items-center gap-1">
            {confidenceScore && (
              <span className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                <CheckCircle2 className="w-3 h-3" />
                {Math.round(confidenceScore * 100)}% Match
              </span>
            )}
            <button
              type="button"
              disabled={isBlocked}
              onClick={onRemove}
              className={`p-1.5 rounded-lg transition-colors ${
                isBlocked
                  ? 'opacity-30 cursor-not-allowed text-neutral-400'
                  : 'text-red-500 hover:bg-red-500/10'
              }`}
              title={isBlocked ? 'Scanning in progress...' : 'Remove image'}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Preview or Upload Zone */}
      <div className="relative min-h-[195px] sm:min-h-0 sm:aspect-[16/10] w-full rounded-xl overflow-hidden bg-neutral-900/10 dark:bg-black/40 border border-neutral-300/40 dark:border-neutral-800 flex items-center justify-center">
        {previewUrl ? (
          <>
            <img
              src={previewUrl}
              alt={`${title} Preview`}
              className="w-full h-full object-contain select-none"
            />

            {/* AI Scanning Shimmer & Laser Beam Animation */}
            {isScanning && (
              <div className="absolute inset-0 overflow-hidden pointer-events-none bg-black/40 backdrop-blur-[1px]">
                {/* Tech scan grid pattern */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: 'linear-gradient(rgba(94, 158, 116, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(94, 158, 116, 0.4) 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                  }}
                />

                {/* Laser scan line moving vertically */}
                <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#5E9E74] to-transparent shadow-[0_0_15px_#5E9E74] animate-scan-beam" />

                {/* Shimmer light bar */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#5E9E74]/10 to-transparent animate-pulse" />

                {/* Center AI status badge */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1 rounded-full bg-black/85 text-[#E2E8E4] text-[11px] font-medium border border-[#5E9E74]/50 shadow-lg whitespace-nowrap">
                  <RefreshCw className="w-3 h-3 text-[#5E9E74] animate-spin" />
                  <span>AI Scanning...</span>
                </div>
              </div>
            )}
          </>
        ) : isBlocked ? (
          /* Locked State while another image is being processed */
          <div className="p-4 text-center flex flex-col items-center justify-center gap-2 select-none">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isDark ? 'bg-[#202623] text-[#5E9E74]' : 'bg-[#EAF3ED] text-[#2A6756]'}`}>
              <RefreshCw className="w-5 h-5 animate-spin" />
            </div>

            <div className="space-y-0.5">
              <p className={`text-xs font-semibold ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`}>
                Processing Other Card...
              </p>
              <p className="text-[10px] opacity-70">
                Please wait for AI data extraction to finish before adding another image.
              </p>
            </div>

            <div className="mt-1 px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[10px] text-amber-700 dark:text-amber-400 font-medium">
              🔒 Upload locked during analysis
            </div>
          </div>
        ) : (
          /* Empty State Dropzone */
          <div className="p-3 sm:p-4 w-full text-center flex flex-col items-center justify-center gap-1.5 sm:gap-2">
            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-sm shrink-0 ${isDark ? 'bg-[#202623] text-[#5E9E74]' : 'bg-[#EAF3ED] text-[#2A6756]'}`}>
              <UploadCloud className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>

            <div className="space-y-0.5">
              <p className="text-xs font-semibold">
                Drag & Drop <span className={isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}>{title}</span>
              </p>
              <p className="text-[10px] opacity-60">Supports JPG, PNG, WEBP</p>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center justify-center mt-1 w-full max-w-[280px]">
              <button
                type="button"
                disabled={isBlocked}
                onClick={() => !isBlocked && fileInputRef.current?.click()}
                className={`w-full px-3 py-2 rounded-lg text-xs font-medium border transition-all text-center ${
                  isBlocked
                    ? 'opacity-40 cursor-not-allowed border-neutral-400/30 text-neutral-400'
                    : isDark
                    ? 'border-[#28332E] bg-[#202623] hover:bg-[#28332E] text-[#E2E8E4]'
                    : 'border-[#D2DED6] bg-white hover:bg-[#EAF3ED] text-[#111614]'
                }`}
              >
                Browse Files
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer Info / Replace button */}
      {previewUrl && (
        <div className="flex items-center justify-between mt-2 pt-1.5 text-[11px]">
          <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
            <FileCheck className="w-3 h-3" />
            Uploaded & Read
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={isBlocked}
              onClick={() => !isBlocked && fileInputRef.current?.click()}
              className={`text-[11px] font-medium ${
                isBlocked
                  ? 'opacity-30 cursor-not-allowed text-neutral-400'
                  : isDark ? 'text-[#5E9E74] hover:underline' : 'text-[#2A6756] hover:underline'
              }`}
            >
              Replace File
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export interface CustomerRegistrationProps {
  isDarkMode?: boolean;
  toggleDarkMode?: () => void;
}
export type CitizenRegistrationProps = CustomerRegistrationProps;

// Normalize dates into YYYY-MM-DD for HTML5 date inputs
const formatDobForInput = (dob?: string): string => {
  if (!dob) return '';
  const match = dob.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  return match ? `${match[3]}-${match[2].padStart(2, '0')}-${match[1].padStart(2, '0')}` : dob;
};

const initialCitizenData: CitizenFormData = {
  citizenMail: '',
  citizenAcardno: '',
  citizenName: '',
  citizenDob: '',
  citizenGender: 'Male',
  citizenAddress: '',
  citizenCity: '',
  citizenContact: ''
};


export const CustomerRegistration: React.FC<CustomerRegistrationProps> = ({
  isDarkMode = false
}) => {
  // Form State
  const location = useLocation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<CitizenFormData>(initialCitizenData);
  const [errors, setErrors] = useState<CitizenFormErrors>({});
  const [isFetchedMode, setIsFetchedMode] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<FormActionFeedback>({ type: 'idle', message: '' });

  // Prefill email if redirected from Signup or logged in
  useEffect(() => {
    const activeEmail = location.state?.email || localStorage.getItem('user_email');
    if (activeEmail) {
      setFormData(prev => ({ ...prev, citizenMail: activeEmail }));
    }
  }, [location.state]);

  // AI OCR States
  const [frontPreview, setFrontPreview] = useState<string | null>(null);
  const [backPreview, setBackPreview] = useState<string | null>(null);
  const [frontFile, setFrontFile] = useState<File | null>(null);
  const [backFile, setBackFile] = useState<File | null>(null);
  const [isAiScanning, setIsAiScanning] = useState<boolean>(false);
  const [confidenceScore, setConfidenceScore] = useState<number | null>(null);

  // Aadhaar Masking & Focus States
  const [isAadhaarMasked, setIsAadhaarMasked] = useState<boolean>(false);
  const [isAadhaarFocused, setIsAadhaarFocused] = useState<boolean>(false);
  const [isAadhaarManuallyUnlocked, setIsAadhaarManuallyUnlocked] = useState<boolean>(false);
  const [isNameManuallyUnlocked, setIsNameManuallyUnlocked] = useState<boolean>(false);
  const [isDobManuallyUnlocked, setIsDobManuallyUnlocked] = useState<boolean>(false);

  // Backend Settings
  const backendUrl = DEFAULT_BACKEND_URL;

  // Verification status
  const [isRegistrationComplete, setIsRegistrationComplete] = useState<boolean>(false);

  // Scroll to top anchor ref & scroll helper
  const feedbackAnchorRef = useRef<HTMLDivElement>(null);

  const scrollToFeedback = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    document.documentElement.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    document.body.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    if (feedbackAnchorRef.current) {
      feedbackAnchorRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // Automatically scroll to the top whenever an error or message is conveyed to the user
  useEffect(() => {
    if (feedback.type !== 'idle' && feedback.message) {
      scrollToFeedback();
    }
  }, [feedback]);

  // Validation rules
  const validateField = (field: keyof CitizenFormData, value: string): string | null => {
    switch (field) {
      case 'citizenMail': {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value.trim()) return 'Email ID is required';
        if (!emailRegex.test(value.trim())) return 'Please enter a valid email address';
        return null;
      }
      case 'citizenContact': {
        const phoneRegex = /^[6-9]\d{9}$/;
        const clean = value.replace(/\D/g, '');
        if (!value.trim()) return 'Contact number is required';
        if (clean.length !== 10 || !phoneRegex.test(clean)) {
          return 'Enter valid 10-digit Indian mobile number';
        }
        return null;
      }
      case 'citizenAcardno': {
        const clean = value.replace(/\D/g, '');
        if (!value.trim()) return 'Aadhaar number is required';
        if (clean.length !== 12) {
          return 'Aadhaar must be exactly 12 digits';
        }
        return null;
      }
      case 'citizenName':
        if (!value.trim()) return 'Full Name is required';
        if (value.trim().length < 3) return 'Name should be at least 3 characters';
        return null;
      case 'citizenDob':
        if (!value.trim()) return 'Date of Birth is required';
        return null;
      case 'citizenGender':
        if (!value) return 'Please select gender';
        return null;
      case 'citizenAddress':
        if (!value.trim()) return 'Address is required';
        return null;
      case 'citizenCity':
        if (!value.trim()) return 'City is required';
        return null;
      default:
        return null;
    }
  };

  const validateAll = (): boolean => {
    const newErrors: CitizenFormErrors = {};
    (Object.keys(formData) as (keyof CitizenFormData)[]).forEach(key => {
      const err = validateField(key, formData[key] ?? '');
      if (err) newErrors[key] = err;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof CitizenFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    const error = validateField(field, value);
    setErrors(prev => {
      const next = { ...prev };
      if (error) {
        next[field] = error;
      } else {
        delete next[field];
      }
      return next;
    });
  };

  // Directly process Aadhaar OCR via backend with Gemini AI and auto-populate form
  const handleAadhaarUpload = async (
    front: File | Blob | null,
    back: File | Blob | null
  ) => {
    if (isAiScanning) return; // Prevent concurrent requests while extraction is running
    if (!front && !back) return;

    setIsAiScanning(true);
    setFeedback({
      type: 'ai-scanning',
      message: 'Gemini AI is analyzing Aadhaar image(s) and extracting details. Please wait...'
    });

    const uploadFormData = new FormData();
    if (front) uploadFormData.append('frontCard', front);
    if (back) uploadFormData.append('backCard', back);

    try {
      const res = await axios.post(`${backendUrl}/customer/extract-aadhaar`, uploadFormData);
      const ai = res.data?.data || res.data;
      if (!ai) throw new Error('No data received from AI extraction');

      const addr = ai.citizenAddress || ai.address;
      const extracted: Partial<CitizenFormData> = {
        citizenName: ai.citizenName || ai.fullName || '',
        citizenDob: formatDobForInput(ai.citizenDob || ai.dob),
        citizenGender: ai.citizenGender || ai.gender || '',
        citizenAcardno: String(ai.citizenAcardno || ai.aadhaarNumber || '').replace(/\D/g, '').slice(0, 12),
        citizenAddress: typeof addr === 'object' ? addr?.fullAddress || '' : addr || '',
        citizenCity: typeof addr === 'object' ? addr?.city || '' : ai.citizenCity || ''
      };

      // Filter non-empty fields to update form data and AI badges
      const populated = Object.fromEntries(
        Object.entries(extracted).filter(([_, val]) => Boolean(val))
      );

      setFormData(prev => ({ ...prev, ...populated }));

      // Clear any previous validation errors for successfully populated fields
      setErrors(prev => {
        const next = { ...prev };
        Object.keys(populated).forEach(k => delete next[k as keyof CitizenFormData]);
        return next;
      });

      if (extracted.citizenAcardno) setIsAadhaarMasked(true);
      if (ai.confidenceScore) setConfidenceScore(ai.confidenceScore);

      setFeedback({
        type: 'success',
        message: '✨ Aadhaar details verified & extracted automatically by Gemini AI!'
      });
    } catch (err: any) {
      console.error('OCR Extraction Error:', err);
      setFeedback({
        type: 'error',
        message: err.response?.data?.message || err.message || 'Could not extract OCR details from image. Please enter manually.'
      });
    } finally {
      setIsAiScanning(false);
    }
  };

  // Upload handlers
  const handleFrontFile = (file: File) => {
    if (isAiScanning) return;
    setFrontFile(file);
    const url = URL.createObjectURL(file);
    setFrontPreview(url);
    handleAadhaarUpload(file, backFile);
  };

  const handleBackFile = (file: File) => {
    if (isAiScanning) return;
    setBackFile(file);
    const url = URL.createObjectURL(file);
    setBackPreview(url);
    handleAadhaarUpload(frontFile, file);
  };

  // Fetch Citizen by Email

  useEffect(() => {
    handleFetchCitizen()
  }, [])
  
  const handleFetchCitizen = async () => {
    try {
      const res = await axios.post(`${backendUrl}/customer/find`, {
        citizenMail: formData.citizenMail
      });

      const citizen = res.data?.citizen || res.data?.record || res.data?.data;
      if (citizen) {
        setFormData({
          citizenMail: citizen.citizenMail ||"",
          citizenAcardno: citizen.citizenAcardno || '',
          citizenName: citizen.citizenName || '',
          citizenDob: citizen.citizenDob || '',
          citizenGender: citizen.citizenGender || 'Male',
          citizenAddress: citizen.citizenAddress || '',
          citizenCity: citizen.citizenCity || '',
          citizenContact: citizen.citizenContact || ''
        });

        setIsFetchedMode(true);
        setErrors({});
        setFeedback({ type: 'idle', message: '' });
      } else {
        setIsFetchedMode(false);
      }
    } catch (err: any) {
      setIsFetchedMode(false);
    }
  };

  // Submit / Register (Upload Data)
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAll()) {
      setFeedback({
        type: 'error',
        message: 'Please review and resolve the highlighted errors in the form.'
      });
      return;
    }

    setFeedback({ type: 'loading', message: 'Submitting customer registration to database...' });

    try {
      const res = await axios.post(`${backendUrl}/customer/signup`, formData);
      if (res.data && res.data.status === false) {
        throw new Error(res.data.msg || res.data.message || 'Registration failed');
      }

      setIsRegistrationComplete(true);
      setFeedback({
        type: 'success',
        message: res.data?.msg || res.data?.message || '🎉 Customer Registration completed successfully! Redirecting to Dashboard...'
      });
      if (formData.citizenMail) {
        localStorage.setItem('user_email', formData.citizenMail);
        localStorage.setItem('user_type', 'Customer');
      }
      setTimeout(() => {
        navigate('/customer/dashboard');
      }, 1500);
    } catch (err: any) {
      setFeedback({
        type: 'error',
        message: err.response?.data?.msg || err.response?.data?.message || err.message || 'Registration failed. Check backend connection.'
      });
    }
  };

  // Modify / Update Record
  const handleModifySubmit = async () => {
    if (!validateAll()) {
      setFeedback({
        type: 'error',
        message: 'Please fix the errors before updating.'
      });
      return;
    }

    setFeedback({ type: 'loading', message: 'Updating customer record in database...' });

    try {
      const res = await axios.post(`${backendUrl}/customer/update`, formData);
      if (res.data && (res.data.status === false || res.data.success === false)) {
        throw new Error(res.data.message || res.data.msg || 'Failed to update record');
      }

      setFeedback({
        type: 'success',
        message: res.data?.message || '✅ Customer record updated successfully in database!'
      });
    } catch (err: any) {
      setFeedback({
        type: 'error',
        message: err.response?.data?.message || err.response?.data?.msg || err.message || 'Failed to update customer record.'
      });
    }
  };

  // Reset Form (preserves the customer's email)
  const handleResetForm = () => {
    const activeEmail = location.state?.email || localStorage.getItem('user_email') || formData.citizenMail || '';
    setFormData({
      ...initialCitizenData,
      citizenMail: activeEmail,
    });
    setErrors({});
    setFrontPreview(null);
    setBackPreview(null);
    setFrontFile(null);
    setBackFile(null);
    setIsFetchedMode(false);
    setIsRegistrationComplete(false);
    setConfidenceScore(null);
    setIsAadhaarMasked(false);
    setIsAadhaarFocused(false);
    setIsAadhaarManuallyUnlocked(false);
    setIsNameManuallyUnlocked(false);
    setIsDobManuallyUnlocked(false);
    setFeedback({ type: 'idle', message: '' });
  };

  // Formats raw digits into spaced Aadhaar format: "1234 5678 9012"
  const formatAadhaarDigits = (digits: string): string => {
    const clean = digits.replace(/\D/g, '').slice(0, 12);
    const parts: string[] = [];
    for (let i = 0; i < clean.length; i += 4) {
      parts.push(clean.slice(i, i + 4));
    }
    return parts.join(' ');
  };

  // Masked or formatted display helper
  const getDisplayAadhaar = () => {
    const clean = formData.citizenAcardno.replace(/\D/g, '');
    if (!clean) return '';
    if (isAadhaarMasked && clean.length === 12 && !isAadhaarFocused) {
      return `XXXX-XXXX-${clean.slice(8)}`;
    }
    return formatAadhaarDigits(clean);
  };

  // Check if front Aadhaar card is uploaded
  const isFrontUploaded = Boolean(frontPreview || frontFile);

  // Field lock states (only lock if value actually exists from front card and not manually unlocked)
  const isAadhaarLocked = Boolean(
    isFrontUploaded &&
    formData.citizenAcardno &&
    formData.citizenAcardno.length === 12 &&
    !isAadhaarManuallyUnlocked
  );
  const isNameLocked = Boolean(isFrontUploaded && formData.citizenName && !isNameManuallyUnlocked);
  const isDobLocked = Boolean(isFrontUploaded && formData.citizenDob && !isDobManuallyUnlocked);

  const hasValidationErrors = Object.values(errors).some(msg => Boolean(msg));

  const isFormValid = Boolean(
    formData.citizenMail?.trim() &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.citizenMail.trim()) &&
    formData.citizenName.trim().length >= 3 &&
    formData.citizenDob.trim() &&
    Boolean(formData.citizenGender) &&
    formData.citizenAddress.trim() &&
    formData.citizenCity.trim() &&
    /^[6-9]\d{9}$/.test(formData.citizenContact.replace(/\D/g, '')) &&
    formData.citizenAcardno.replace(/\D/g, '').length === 12 &&
    !hasValidationErrors
  );

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 space-y-6">
      
      {/* Top Banner / Mode Switcher / Title */}
      <div className={`p-4 sm:p-6 rounded-2xl border transition-all ${
        isDarkMode ? 'glass-card-dark' : 'glass-card-light'
      }`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-1">
            {isFetchedMode && (
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30 mb-1">
                Existing Customer Record Loaded
              </span>
            )}
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
              Customer Registration & Identity Verification
            </h1>
            <p className="text-xs sm:text-sm opacity-70">
              Upload Aadhaar Card on the left for instant AI data extraction. Review and complete registration on the right.
            </p>
          </div>
        </div>

        {/* Top Wireframe Row: Email ID + Fetch Button */}
        <div className="mt-5 pt-4 border-t border-inherit">
          <div className="max-w-xl flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                value={formData.citizenMail}
                onChange={e => handleInputChange('citizenMail', e.target.value)}
                readOnly={Boolean(formData.citizenMail)}
                placeholder="Enter Email Id to check existing customer..."
                className={`w-full pl-9 pr-4 py-2 rounded-xl text-sm transition-all focus:outline-none ${
                  isDarkMode ? 'input-dark' : 'input-light'
                } ${formData.citizenMail ? 'cursor-not-allowed opacity-80' : ''} ${errors.citizenMail ? 'border-red-500 focus:border-red-500' : ''}`}
              />
            </div>
            {(formData.citizenMail || formData.citizenName || frontPreview) && (
              <button
                type="button"
                onClick={handleResetForm}
                className={`flex items-center justify-center gap-1 px-3 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                  isDarkMode
                    ? 'border-[#28332E] bg-[#202623] hover:bg-[#28332E] text-[#E2E8E4]'
                    : 'border-[#D2DED6] bg-white hover:bg-[#EAF3ED] text-[#111614]'
                }`}
                title="Reset all fields"
              >
                <RotateCcw className="w-3.5 h-3.5 opacity-60" />
                Reset
              </button>
            )}
          </div>
          {errors.citizenMail && (
            <p className="mt-1 text-xs text-red-500 font-medium pl-1">{errors.citizenMail}</p>
          )}
        </div>
      </div>

      {/* Scroll Target for Error / Message Feedback */}
      <div ref={feedbackAnchorRef} className="scroll-mt-28" />

      {/* Action / Notification Feedback Banner */}
      {feedback.message && (
        <div
          className={`p-3.5 rounded-xl border flex items-center gap-3 transition-all animate-fade-in ${
            feedback.type === 'loading' || feedback.type === 'ai-scanning'
              ? 'bg-blue-500/10 border-blue-500/30 text-blue-700 dark:text-blue-300'
              : feedback.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
              : 'bg-red-500/10 border-red-500/30 text-red-700 dark:text-red-300'
          }`}
        >
          {feedback.type === 'loading' || feedback.type === 'ai-scanning' ? (
            <RefreshCw className={`w-4 h-4 animate-spin shrink-0 ${isDarkMode ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
          ) : feedback.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
          )}
          <span className="text-xs sm:text-sm font-medium flex-1">{feedback.message}</span>
          <button
            onClick={() => setFeedback({ type: 'idle', message: '' })}
            className="p-1 opacity-60 hover:opacity-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Split-Screen Architecture */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* ======================================================== */}
        {/* LEFT PANEL: Aadhaar Capture & AI Scanner (Wireframe Left) */}
        {/* ======================================================== */}
        <div className="lg:col-span-5 space-y-4">
          <div className={`p-5 rounded-2xl border transition-all ${
            isDarkMode ? 'glass-card-dark' : 'glass-card-light'
          }`}>
            
            {/* Header of Upload Aadhaar Card container */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-inherit">
              <div className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                  isDarkMode ? 'bg-[#202623] text-[#5E9E74]' : 'bg-[#EAF3ED] text-[#2A6756]'
                }`}>
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold tracking-wide">Upload Aadhaar Card</h2>
                  <p className="text-[11px] opacity-60">Front & Back sides for instant Gemini OCR</p>
                </div>
              </div>

              {confidenceScore && (
                <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border ${
                  isDarkMode
                    ? 'bg-[#5E9E74]/15 text-[#5E9E74] border-[#5E9E74]/30'
                    : 'bg-[#2A6756]/10 text-[#2A6756] border-[#2A6756]/20'
                }`}>
                  AI OCR {(confidenceScore * 100).toFixed(0)}%
                </span>
              )}
            </div>

            {/* Two Upload Boxes matching wireframe */}
            <div className="space-y-4">
              {/* Front Side Upload */}
              <AadhaarScannerCard
                side="front"
                title="Front Side"
                subtitle="Photo, Name, DOB, Aadhaar Number"
                previewUrl={frontPreview}
                isScanning={isAiScanning}
                disabled={isAiScanning}
                confidenceScore={confidenceScore}
                onFileSelect={handleFrontFile}
                onRemove={() => {
                  if (isAiScanning) return;
                  setFrontPreview(null);
                  setFrontFile(null);
                }}
                isDark={isDarkMode}
              />

              {/* Back Side Upload */}
              <AadhaarScannerCard
                side="back"
                title="Back Side"
                subtitle="Full Residential Address, C/O, City, PIN"
                previewUrl={backPreview}
                isScanning={isAiScanning}
                disabled={isAiScanning}
                confidenceScore={confidenceScore}
                onFileSelect={handleBackFile}
                onRemove={() => {
                  if (isAiScanning) return;
                  setBackPreview(null);
                  setBackFile(null);
                }}
                isDark={isDarkMode}
              />
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* RIGHT PANEL: Smart Profile Preview & Final Form (Wireframe Right) */}
        {/* ======================================================== */}
        <div className="lg:col-span-7 space-y-4">
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            
            {/* ---------------------------------------------------- */}
            {/* Wireframe Box 1: Identity & Demographics */}
            {/* ---------------------------------------------------- */}
            <div className={`p-5 rounded-2xl border transition-all ${
              isDarkMode ? 'glass-card-dark' : 'glass-card-light'
            }`}>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-inherit">
                <div className="flex items-center gap-2">
                  <User className={`w-4 h-4 ${isDarkMode ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                  <h3 className="text-sm font-bold tracking-wide">Identity Details</h3>
                </div>
              </div>

              <div className="space-y-4">
                {/* Aadhaar Card Number (citizenAcardno) */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-semibold flex items-center gap-1">
                      Aadhaar Card Number
                      <span className="text-red-500">*</span>
                      {isAadhaarLocked && (
                        <span className="flex items-center gap-1 ml-1">
                          <span className="text-[10px] text-amber-600 dark:text-amber-400 font-normal">🔒 Locked (Front Card)</span>
                          <button
                            type="button"
                            onClick={() => {
                              setIsAadhaarManuallyUnlocked(true);
                              setIsAadhaarMasked(false);
                            }}
                            className={`text-[10px] ${isDarkMode ? 'text-[#5E9E74]' : 'text-[#2A6756]'} hover:underline font-semibold`}
                          >
                            Edit
                          </button>
                        </span>
                      )}
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsAadhaarMasked(!isAadhaarMasked)}
                      className={`flex items-center gap-1 text-[11px] opacity-70 hover:opacity-100 ${isDarkMode ? 'hover:text-[#5E9E74]' : 'hover:text-[#2A6756]'} transition-colors`}
                    >
                      {isAadhaarMasked ? (
                        <>
                          <Eye className="w-3 h-3" /> Show Unmasked
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3 h-3" /> Mask Digits
                        </>
                      )}
                    </button>
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      readOnly={isAadhaarLocked}
                      value={isAadhaarFocused ? formatAadhaarDigits(formData.citizenAcardno) : getDisplayAadhaar()}
                      onFocus={() => {
                        setIsAadhaarFocused(true);
                        if (!isAadhaarLocked && isAadhaarMasked) {
                          setIsAadhaarMasked(false);
                        }
                      }}
                      onBlur={() => {
                        setIsAadhaarFocused(false);
                      }}
                      onChange={e => {
                        if (isAadhaarLocked) return;
                        const clean = e.target.value.replace(/\D/g, '').slice(0, 12);
                        handleInputChange('citizenAcardno', clean);
                      }}
                      placeholder="1234 5678 9012 (12 digits)"
                      maxLength={14}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-mono tracking-wider transition-all focus:outline-none ${
                        isAadhaarLocked
                          ? isDarkMode
                            ? 'bg-[#202623] border-[#28332E] text-[#9AAEA3] cursor-not-allowed select-none'
                            : 'bg-neutral-100 border-[#D2DED6] text-neutral-600 cursor-not-allowed select-none'
                          : isDarkMode ? 'input-dark' : 'input-light'
                      } ${errors.citizenAcardno ? 'border-red-500' : ''}`}
                    />
                    {formData.citizenAcardno && formData.citizenAcardno.replace(/\D/g, '').length === 12 && (
                      <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-emerald-500">
                        <Check className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  {errors.citizenAcardno && (
                    <p className="mt-1 text-xs text-red-500 font-medium">{errors.citizenAcardno}</p>
                  )}
                </div>

                {/* Name & DOB side-by-side (matching wireframe layout) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Full Name
                      <span className="text-red-500">*</span>
                      {isNameLocked && (
                        <span className="flex items-center gap-1 ml-1">
                          <span className="text-[10px] text-amber-600 dark:text-amber-400 font-normal">🔒 Locked</span>
                          <button
                            type="button"
                            onClick={() => setIsNameManuallyUnlocked(true)}
                            className={`text-[10px] ${isDarkMode ? 'text-[#5E9E74]' : 'text-[#2A6756]'} hover:underline font-semibold`}
                          >
                            Edit
                          </button>
                        </span>
                      )}
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        readOnly={isNameLocked}
                        value={formData.citizenName}
                        onChange={e => {
                          if (isNameLocked) return;
                          handleInputChange('citizenName', e.target.value);
                        }}
                        placeholder="Customer's Full Name"
                        className={`w-full px-3.5 py-2.5 rounded-xl text-sm transition-all focus:outline-none ${
                          isNameLocked
                            ? isDarkMode
                              ? 'bg-[#202623] border-[#28332E] text-[#9AAEA3] cursor-not-allowed select-none'
                              : 'bg-neutral-100 border-[#D2DED6] text-neutral-600 cursor-not-allowed select-none'
                            : isDarkMode ? 'input-dark' : 'input-light'
                        } ${errors.citizenName ? 'border-red-500' : ''}`}
                      />
                    </div>
                    {errors.citizenName && (
                      <p className="mt-1 text-xs text-red-500 font-medium">{errors.citizenName}</p>
                    )}
                  </div>

                  {/* DOB */}
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Date of Birth (DOB)
                      <span className="text-red-500">*</span>
                      {isDobLocked && (
                        <span className="flex items-center gap-1 ml-1">
                          <span className="text-[10px] text-amber-600 dark:text-amber-400 font-normal">🔒 Locked</span>
                          <button
                            type="button"
                            onClick={() => setIsDobManuallyUnlocked(true)}
                            className={`text-[10px] ${isDarkMode ? 'text-[#5E9E74]' : 'text-[#2A6756]'} hover:underline font-semibold`}
                          >
                            Edit
                          </button>
                        </span>
                      )}
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        readOnly={isDobLocked}
                        value={formData.citizenDob}
                        onChange={e => {
                          if (isDobLocked) return;
                          handleInputChange('citizenDob', e.target.value);
                        }}
                        placeholder="YYYY-MM-DD or DD/MM/YYYY"
                        className={`w-full px-3.5 py-2.5 rounded-xl text-sm transition-all focus:outline-none ${
                          isDobLocked
                            ? isDarkMode
                              ? 'bg-[#202623] border-[#28332E] text-[#9AAEA3] cursor-not-allowed select-none'
                              : 'bg-neutral-100 border-[#D2DED6] text-neutral-600 cursor-not-allowed select-none'
                            : isDarkMode ? 'input-dark' : 'input-light'
                        } ${errors.citizenDob ? 'border-red-500' : ''}`}
                      />
                    </div>
                    {errors.citizenDob && (
                      <p className="mt-1 text-xs text-red-500 font-medium">{errors.citizenDob}</p>
                    )}
                  </div>
                </div>

                {/* Gender */}
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Gender
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Male', 'Female', 'Other'].map(gen => (
                      <button
                        key={gen}
                        type="button"
                        onClick={() => handleInputChange('citizenGender', gen)}
                        className={`py-2 px-3 rounded-xl text-xs font-medium border text-center transition-all cursor-pointer ${
                          formData.citizenGender === gen
                            ? isDarkMode
                              ? 'border-[#5E9E74] bg-[#5E9E74]/20 text-[#5E9E74] font-semibold shadow-sm'
                              : 'border-[#2A6756] bg-[#2A6756]/15 text-[#2A6756] font-semibold shadow-sm'
                            : isDarkMode
                            ? 'border-[#28332E] bg-[#202623] hover:bg-[#28332E] text-[#E2E8E4]'
                            : 'border-[#D2DED6] bg-white hover:bg-[#EAF3ED] text-[#111614]'
                        }`}
                      >
                        {gen}
                      </button>
                    ))}
                  </div>
                  {errors.citizenGender && (
                    <p className="mt-1 text-xs text-red-500 font-medium">{errors.citizenGender}</p>
                  )}
                </div>
              </div>
            </div>

            {/* ---------------------------------------------------- */}
            {/* Wireframe Box 2: Address, City, Contact Number */}
            {/* ---------------------------------------------------- */}
            <div className={`p-5 rounded-2xl border transition-all ${
              isDarkMode ? 'glass-card-dark' : 'glass-card-light'
            }`}>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-inherit">
                <div className="flex items-center gap-2">
                  <MapPin className={`w-4 h-4 ${isDarkMode ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                  <h3 className="text-sm font-bold tracking-wide">Location & Contact</h3>
                </div>
              </div>

              <div className="space-y-4">
                {/* Address */}
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Address
                    <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={2}
                    value={formData.citizenAddress}
                    onChange={e => handleInputChange('citizenAddress', e.target.value)}
                    placeholder="House/Street No., Colony/Area, Landmark..."
                    className={`w-full px-3.5 py-2 rounded-xl text-sm transition-all focus:outline-none resize-none ${
                      isDarkMode ? 'input-dark' : 'input-light'
                    } ${errors.citizenAddress ? 'border-red-500' : ''}`}
                  />
                  {errors.citizenAddress && (
                    <p className="mt-1 text-xs text-red-500 font-medium">{errors.citizenAddress}</p>
                  )}
                </div>

                {/* City */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-semibold">
                      City
                      <span className="text-red-500">*</span>
                    </label>
                  </div>
                  <input
                    type="text"
                    value={formData.citizenCity}
                    onChange={e => handleInputChange('citizenCity', e.target.value)}
                    placeholder="City name (e.g. Bathinda, Chandigarh)"
                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm transition-all focus:outline-none ${
                      isDarkMode ? 'input-dark' : 'input-light'
                    } ${errors.citizenCity ? 'border-red-500' : ''}`}
                  />
                  {/* City Quick Pills */}
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {POPULAR_CITIES.slice(0, 5).map(c => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => handleInputChange('citizenCity', c)}
                        className={`text-[10px] px-2 py-0.5 rounded-md border transition-colors cursor-pointer ${
                          formData.citizenCity === c
                            ? isDarkMode
                              ? 'bg-[#5E9E74]/20 border-[#5E9E74] text-[#5E9E74] font-semibold'
                              : 'bg-[#2A6756]/15 border-[#2A6756] text-[#2A6756] font-semibold'
                            : isDarkMode
                            ? 'border-[#28332E] bg-[#202623] hover:bg-[#28332E] text-[#E2E8E4]'
                            : 'border-[#D2DED6] bg-white hover:bg-[#EAF3ED] text-[#111614]'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                  {errors.citizenCity && (
                    <p className="mt-1 text-xs text-red-500 font-medium">{errors.citizenCity}</p>
                  )}
                </div>

                {/* Contact & Email Information */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Email ID */}
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Email ID
                      <span className="text-red-500">*</span>
                      <span className="ml-1 text-[10px] opacity-60">(Required for login)</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="email"
                        value={formData.citizenMail}
                        onChange={e => handleInputChange('citizenMail', e.target.value)}
                        readOnly={Boolean(formData.citizenMail)}
                        placeholder="customer@example.com"
                        className={`w-full pl-9 pr-4 py-2.5 rounded-xl text-sm transition-all focus:outline-none ${
                          isDarkMode ? 'input-dark' : 'input-light'
                        } ${formData.citizenMail ? 'cursor-not-allowed opacity-80' : ''} ${errors.citizenMail ? 'border-red-500' : ''}`}
                      />
                    </div>
                    {formData.citizenMail && (
                      <p className={`mt-1 text-[11px] font-medium ${isDarkMode ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`}>
                        🔒 Email is linked to your account and cannot be changed.
                      </p>
                    )}
                    {errors.citizenMail && (
                      <p className="mt-1 text-xs text-red-500 font-medium">{errors.citizenMail}</p>
                    )}
                  </div>

                  {/* Contact Number */}
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Contact Number
                      <span className="text-red-500">*</span>
                      <span className="ml-1 text-[10px] opacity-60">(10-digit Indian Mobile)</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-xs font-semibold text-neutral-400">
                        🇮🇳 +91
                      </div>
                      <input
                        type="tel"
                        value={formData.citizenContact}
                        onChange={e => {
                          const clean = e.target.value.replace(/\D/g, '').slice(0, 10);
                          handleInputChange('citizenContact', clean);
                        }}
                        placeholder="98765 43210"
                        maxLength={10}
                        className={`w-full pl-14 pr-4 py-2.5 rounded-xl text-sm font-mono tracking-wider transition-all focus:outline-none ${
                          isDarkMode ? 'input-dark' : 'input-light'
                        } ${errors.citizenContact ? 'border-red-500' : ''}`}
                      />
                    </div>
                    {errors.citizenContact && (
                      <p className="mt-1 text-xs text-red-500 font-medium">{errors.citizenContact}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* ---------------------------------------------------- */}
            {/* Wireframe Bottom Actions: [Upload Data] & [Modify] */}
            {/* ---------------------------------------------------- */}
            <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-3 ${
              isDarkMode ? 'glass-card-dark' : 'glass-card-light'
            }`}>
              <div className="text-xs opacity-75 text-center sm:text-left">
                {isFetchedMode ? (
                  <p className="text-blue-500 dark:text-blue-400 font-medium">
                    ✏️ Editing existing customer. Click "Modify" to save updates.
                  </p>
                ) : isFormValid ? (
                  <p className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5 animate-fade-in">
                    <CheckCircle2 className="w-3.5 h-3.5" /> All details verified & ready to upload!
                  </p>
                ) : (
                  <p className="text-amber-700 dark:text-amber-400/80 font-medium">
                    Complete all required fields (*) with valid data to enable upload
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                {/* Modify button (matching wireframe) */}
                <button
                  type="button"
                  onClick={handleModifySubmit}
                  disabled={!isFetchedMode || feedback.type === 'loading'}
                  className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                    isFetchedMode
                      ? isDarkMode
                        ? 'border-[#5E9E74] text-[#5E9E74] hover:bg-[#5E9E74]/15 shadow-sm active:scale-95 cursor-pointer'
                        : 'border-[#2A6756] text-[#2A6756] hover:bg-[#2A6756]/15 shadow-sm active:scale-95 cursor-pointer'
                      : 'opacity-40 cursor-not-allowed border-neutral-400/30'
                  }`}
                  title={isFetchedMode ? 'Update existing customer record' : 'Fetch an existing record first to modify'}
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Modify
                </button>

                {/* Upload Data button (brightens when valid) */}
                <button
                  type="submit"
                  disabled={!isFormValid || feedback.type === 'loading' || isAiScanning}
                  className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs transition-all duration-300 active:scale-95 ${
                    isFormValid
                      ? isDarkMode
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312] font-semibold shadow-sm cursor-pointer'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white font-semibold shadow-sm cursor-pointer'
                      : isDarkMode
                      ? 'bg-[#202623] text-[#9AAEA3]/40 border border-[#28332E] cursor-not-allowed shadow-none'
                      : 'bg-neutral-200 text-neutral-400 border border-neutral-300 cursor-not-allowed shadow-none'
                  }`}
                >
                  {feedback.type === 'loading' ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : isFormValid ? (
                    <CheckCheck className="w-4 h-4 text-current" />
                  ) : (
                    <Save className="w-3.5 h-3.5 opacity-50" />
                  )}
                  <span>Upload Data</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Registration Success Modal */}
      {isRegistrationComplete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
          <div
            className={`w-full max-w-md p-6 rounded-2xl border shadow-2xl text-center space-y-4 ${
              isDarkMode
                ? 'bg-[#181C1A] border-[#28332E] text-[#E2E8E4]'
                : 'bg-white border-[#D2DED6] text-[#111614]'
            }`}
          >
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto shadow-sm">
              <CheckCheck className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-bold tracking-tight">Customer Registered!</h3>
              <p className="text-xs opacity-75">
                Aadhaar-verified customer profile successfully created in the system.
              </p>
            </div>

            {/* Profile Brief Summary */}
            <div
              className={`p-3.5 rounded-xl border text-left text-xs space-y-1.5 ${
                isDarkMode ? 'bg-[#111312] border-[#28332E]' : 'bg-[#F4F7F5] border-[#D2DED6]'
              }`}
            >
              <div className="flex justify-between">
                <span className="opacity-60">Full Name:</span>
                <span className="font-semibold">{formData.citizenName}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-60">Aadhaar No:</span>
                <span className="font-mono">{getDisplayAadhaar()}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-60">Email:</span>
                <span className="font-semibold">{formData.citizenMail}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-60">Contact:</span>
                <span className="font-mono">+91 {formData.citizenContact}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-60">City:</span>
                <span>{formData.citizenCity}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsRegistrationComplete(false);
                  navigate('/customer/dashboard');
                }}
                className={`flex-1 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                  isDarkMode
                    ? 'border-[#28332E] text-[#E2E8E4] hover:bg-[#202623]'
                    : 'border-[#D2DED6] text-[#111614] hover:bg-neutral-100'
                }`}
              >
                Go to Dashboard
              </button>
              <button
                type="button"
                onClick={handleResetForm}
                className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all shadow-sm ${
                  isDarkMode
                    ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                    : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                }`}
              >
                Register Another
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const CitizenRegistration = CustomerRegistration;
export default CustomerRegistration;
