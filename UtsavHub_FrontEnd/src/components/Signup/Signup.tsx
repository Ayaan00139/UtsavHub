import React, { useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../../config/api';
import { 
  UserPlus, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight,
  Tag
} from 'lucide-react';

interface SignupProps {
  isDarkMode?: boolean;
}

export const Signup: React.FC<SignupProps> = ({ isDarkMode: externalDarkMode }) => {
  const navigate = useNavigate();
  const outlet = useOutletContext<{ isDarkMode?: boolean }>();
  const isDark =
    externalDarkMode ??
    outlet?.isDarkMode ??
    (typeof window !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : true);

  // Form State
  const [emailId, setEmailId] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState<'Customer' | 'Vendor' | 'Admin'>('Customer');
  const [status] = useState<'Active' | 'Pending'>('Active');

  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form Submission Handler
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const trimmedEmail = emailId.trim();
    const trimmedPass = password.trim();

    if(!trimmedEmail)
    {
      setErrorMessage("Email is required to signup");
      return;  
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMessage('Please provide a valid email format (e.g. user@domain.com).');
      return;
    }

    if (!trimmedPass || trimmedPass.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }

    setIsSubmitting(true);

    const payload = {
      emailid: trimmedEmail,
      password: trimmedPass,
      utype: userType,
      status: status
    };

    try {
      const response = await axios.post(`${API_BASE_URL}/user/signup`, payload);

      if (response.data && response.data.status === true) {
        setSuccessMessage(response.data.msg || `Account created successfully as ${userType}!`);
        localStorage.setItem('user_email', payload.emailid);
        const lowerType = String(userType).toLowerCase();
        const isVendor = lowerType.includes('vendor');
        localStorage.setItem('user_type', isVendor ? 'Vendor' : 'Customer');
        navigate('/login', { state: { email: payload.emailid } });
      } else {
        setErrorMessage(response.data?.msg || 'Signup failed. Please verify your details and try again.');
      }
    } catch (err: any) {
      console.error('Signup error:', err);
      setErrorMessage(
        err.response?.data?.msg || err.response?.data?.message || err.message || 'Error connecting to server. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={`min-h-[calc(100vh-5rem)] flex flex-col justify-center relative overflow-hidden -mt-4 sm:-mt-8 px-4 sm:px-6 lg:px-8 py-8 sm:py-12 transition-colors duration-300 ${
        isDark ? 'bg-[#111312] text-[#E2E8E4]' : 'bg-[#F4F7F5] text-[#111614]'
      }`}
    >
      {/* Background ambient lighting */}
      <div
        className={`absolute top-1/4 -left-20 w-80 h-80 rounded-full blur-3xl pointer-events-none transition-opacity ${
          isDark ? 'bg-[#5E9E74]/10' : 'bg-[#2A6756]/10'
        }`}
      />
      <div
        className={`absolute bottom-1/4 -right-20 w-80 h-80 rounded-full blur-3xl pointer-events-none transition-opacity ${
          isDark ? 'bg-[#2A6756]/15' : 'bg-[#B8D5C4]/30'
        }`}
      />

      {/* Main Signup Container */}
      <div className="max-w-4xl mx-auto w-full relative z-10">
        
        {/* Top Header */}
        <div className="mb-6 flex items-center justify-between px-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#5E9E74] to-[#2A6756] p-0.5">
              <div
                className={`w-full h-full rounded-[6px] flex items-center justify-center ${
                  isDark ? 'bg-[#181C1A]' : 'bg-white'
                }`}
              >
                <Sparkles className="w-4 h-4 text-[#5E9E74]" />
              </div>
            </div>
            <div>
              <span
                className={`font-serif-luxury font-bold text-base tracking-wider ${
                  isDark ? 'text-white' : 'text-[#111614]'
                }`}
              >
                Utsav<span className={isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}>Hub</span>
              </span>
              <span
                className={`text-[10px] block font-sans ${
                  isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                }`}
              >
                Registration Portal
              </span>
            </div>
          </div>
        </div>

        {/* Split Card: Rectangular Pic on Left, Signup Form on Right */}
        <div
          className={`rounded-2xl border backdrop-blur-xl overflow-hidden transition-all duration-300 ${
            isDark
              ? 'border-[#28332E] bg-[#181C1A] shadow-subtle-dark hover:border-[#5E9E74]/50'
              : 'border-[#D2DED6] bg-white shadow-subtle-light hover:border-[#2A6756]/50'
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
            
            {/* LEFT COLUMN: Rectangular Pic */}
            <div
              className={`md:col-span-5 border-b md:border-b-0 md:border-r relative p-6 sm:p-8 flex flex-col justify-between overflow-hidden transition-colors ${
                isDark ? 'bg-[#141715] border-[#28332E]' : 'bg-[#F4F7F5] border-[#D2DED6]'
              }`}
            >
              {/* Background celebration visual */}
              <div className="absolute inset-0 z-0">
                <img
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80"
                  alt="Celebration Setup"
                  className="w-full h-full object-cover opacity-35 scale-105 hover:scale-110 transition-transform duration-700"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${
                    isDark
                      ? 'from-[#141715] via-[#141715]/80 to-transparent'
                      : 'from-[#F4F7F5] via-[#F4F7F5]/80 to-transparent'
                  }`}
                />
              </div>

              {/* Visual preview hero */}
              <div className="relative z-10">
                <h3
                  className={`mt-2 text-xl sm:text-2xl font-bold font-serif-luxury ${
                    isDark ? 'text-white' : 'text-[#111614]'
                  }`}
                >
                  Join the Grandest Celebration Network
                </h3>
                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                  }`}
                >
                  Whether you are planning a dream event or providing world-class vendor services, your journey starts here.
                </p>
              </div>

              {/* Perks list */}
              <div className="relative z-10 mt-8 space-y-2.5">
                <div
                  className={`flex items-center gap-2 text-xs ${
                    isDark ? 'text-[#E2E8E4]' : 'text-[#111614]'
                  }`}
                >
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                  <span>Instant OCR verification for quick onboarding</span>
                </div>
                <div
                  className={`flex items-center gap-2 text-xs ${
                    isDark ? 'text-[#E2E8E4]' : 'text-[#111614]'
                  }`}
                >
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                  <span>Access to hundreds of verified local vendors</span>
                </div>
                <div
                  className={`flex items-center gap-2 text-xs ${
                    isDark ? 'text-[#E2E8E4]' : 'text-[#111614]'
                  }`}
                >
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                  <span>Direct quote requests and bookmark favorites</span>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Signup Form */}
            <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
              
              <div className="mb-6">
                <h2
                  className={`text-2xl font-bold font-serif-luxury flex items-center gap-2 ${
                    isDark ? 'text-white' : 'text-[#111614]'
                  }`}
                >
                  <UserPlus className={`w-5 h-5 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                  Signup
                </h2>
                <p
                  className={`text-xs mt-1 ${
                    isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                  }`}
                >
                  Create your profile to start exploring or listing services.
                </p>
              </div>

              {/* Error Alert */}
              {errorMessage && (
                <div
                  className={`mb-4 p-3 rounded-xl border text-xs flex items-start gap-2.5 animate-fadeIn ${
                    isDark
                      ? 'bg-red-950/60 border-red-800/80 text-red-200'
                      : 'bg-red-50 border-red-200 text-red-800'
                  }`}
                >
                  <AlertCircle
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      isDark ? 'text-red-400' : 'text-red-600'
                    }`}
                  />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Success Alert */}
              {successMessage && (
                <div
                  className={`mb-4 p-3 rounded-xl border text-xs flex items-start gap-2.5 animate-fadeIn ${
                    isDark
                      ? 'bg-emerald-950/60 border-emerald-700/70 text-emerald-200'
                      : 'bg-emerald-50 border-emerald-300 text-emerald-900 shadow-sm'
                  }`}
                >
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      isDark ? 'text-emerald-400' : 'text-emerald-600'
                    }`}
                  />
                  <span>{successMessage}</span>
                </div>
              )}

              <form onSubmit={handleSignup} className="space-y-4">
                
                {/* 1. Email Id */}
                <div>
                  <label
                    className={`block text-xs font-semibold mb-1.5 uppercase tracking-wider ${
                      isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                    }`}
                  >
                    Email Id
                  </label>
                  <div className="relative">
                    <div
                      className={`absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none ${
                        isDark ? 'text-[#9AAEA3]/70' : 'text-[#4D6156]/70'
                      }`}
                    >
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      required
                      value={emailId}
                      onChange={(e) => {
                        setEmailId(e.target.value);
                        if (errorMessage) setErrorMessage('');
                      }}
                      placeholder="e.g. customer@example.com"
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#5E9E74] focus:ring-1 focus:ring-[#5E9E74] transition-colors ${
                        isDark
                          ? 'bg-[#111312] border-[#28332E] text-white placeholder-[#9AAEA3]/50'
                          : 'bg-white border-[#D2DED6] text-[#111614] placeholder-[#4D6156]/50'
                      }`}
                    />
                  </div>
                </div>

                {/* 2. Password */}
                <div>
                  <label
                    className={`block text-xs font-semibold mb-1.5 uppercase tracking-wider ${
                      isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                    }`}
                  >
                    Password
                  </label>
                  <div className="relative">
                    <div
                      className={`absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none ${
                        isDark ? 'text-[#9AAEA3]/70' : 'text-[#4D6156]/70'
                      }`}
                    >
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errorMessage) setErrorMessage('');
                      }}
                      placeholder="At least 6 characters"
                      className={`w-full pl-10 pr-11 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#5E9E74] focus:ring-1 focus:ring-[#5E9E74] transition-colors ${
                        isDark
                          ? 'bg-[#111312] border-[#28332E] text-white placeholder-[#9AAEA3]/50'
                          : 'bg-white border-[#D2DED6] text-[#111614] placeholder-[#4D6156]/50'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className={`absolute inset-y-0 right-0 pr-3.5 flex items-center transition-colors ${
                        isDark
                          ? 'text-[#9AAEA3]/70 hover:text-[#5E9E74]'
                          : 'text-[#4D6156]/70 hover:text-[#2A6756]'
                      }`}
                      title={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* 3. User Type */}
                <div>
                  <label
                    className={`block text-xs font-semibold mb-1.5 uppercase tracking-wider ${
                      isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                    }`}
                  >
                    User Type
                  </label>

                  <div className="relative">
                    <select
                      value={userType}
                      onChange={(e) => setUserType(e.target.value as 'Customer' | 'Vendor' | 'Admin')}
                      className={`w-full pl-3.5 pr-10 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#5E9E74] focus:ring-1 focus:ring-[#5E9E74] transition-colors appearance-none cursor-pointer ${
                        isDark
                          ? 'bg-[#111312] border-[#28332E] text-white'
                          : 'bg-white border-[#D2DED6] text-[#111614]'
                      }`}
                    >
                      <option
                        value="Customer"
                        className={isDark ? 'bg-[#181C1A] text-white' : 'bg-white text-[#111614]'}
                      >
                        Customer (Host Events & Find Vendors)
                      </option>
                      <option
                        value="Vendor"
                        className={isDark ? 'bg-[#181C1A] text-white' : 'bg-white text-[#111614]'}
                      >
                        Vendor (Offer Catering, Decor, Lights, Venues)
                      </option>
                    </select>

                    <div
                      className={`absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none ${
                        isDark ? 'text-[#9AAEA3]/70' : 'text-[#4D6156]/70'
                      }`}
                    >
                      <Tag className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-3 rounded-xl font-semibold text-sm shadow-sm transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 cursor-pointer ${
                      isDark
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                    }`}
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>{isSubmitting ? 'Creating Profile...' : 'Signup Now'}</span>
                  </button>
                </div>

              </form>

              {/* Link to Login */}
              <div
                className={`mt-6 pt-4 border-t flex items-center justify-between text-[11px] transition-colors ${
                  isDark ? 'border-[#28332E] text-[#9AAEA3]' : 'border-[#D2DED6] text-[#4D6156]'
                }`}
              >
                <span>Already registered?</span>
                <Link
                  to="/login"
                  className={`font-semibold hover:underline flex items-center gap-1 ${
                    isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
                  }`}
                >
                  Return to Login <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Signup;
