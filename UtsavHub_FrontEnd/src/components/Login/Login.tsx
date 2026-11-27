import React, { useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import axios from 'axios';
import { tokenStore } from '../tokenStore'; 
import { API_BASE_URL } from '../../config/api'; 
import { 
  LogIn, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight,
  CheckCircle2, 
  AlertCircle
} from 'lucide-react';

interface LoginProps {
  isDarkMode?: boolean;
}

export const Login: React.FC<LoginProps> = ({ isDarkMode: externalDarkMode }) => {
  const navigate = useNavigate();
  const outlet = useOutletContext<{ isDarkMode?: boolean }>();
  const isDark =
    externalDarkMode ??
    outlet?.isDarkMode ??
    (typeof window !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : true);

  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successInfo, setSuccessInfo] = useState<{ userType: string; email: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Login handler
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessInfo(null);

    const trimmedEmail = email.trim();
    const trimmedPass = password.trim();

    if(!trimmedEmail)
    {
      setErrorMessage("Email is required to login");
      return;
    }

    if (!trimmedEmail || !trimmedPass) {
      setErrorMessage('Please enter both Email ID and Password.');
      return;
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMessage('Invalid Email format. Please provide a valid email ID.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Send login request to server
      const response = await axios.post(`${API_BASE_URL}/user/login`, {
        emailid: trimmedEmail,
        password: trimmedPass
      },{withCredentials:true});

      // Check boolean status from server
      if (response.data && response.data.status === true) {
        const rawType = response.data.utype || response.data.record?.utype || 'Customer';
        const detectedType = String(rawType).toLowerCase() === 'citizen' ? 'Customer' : rawType;
        const isVendor = String(detectedType).toLowerCase().includes('vendor');

        tokenStore.saveToken(response.data.accessToken);
        localStorage.setItem('user_email', trimmedEmail);
        localStorage.setItem('user_type', isVendor ? 'Vendor' : 'Customer');

        setSuccessInfo({ userType: detectedType, email: trimmedEmail });
        const hasProfile = Boolean(response.data.hasProfile);

        if (!hasProfile) {
          // Redirect to registration page if profile doesn't exist
          if (isVendor) {
            navigate('/vendor', { state: { email: trimmedEmail, allowedViaButton: true } });
          } else {
            navigate('/customer', { state: { email: trimmedEmail, allowedViaButton: true } });
          }
        } else {
          // Profile exists -> redirect to Dashboard
          if (isVendor) {
            navigate('/vendor/dashboard', { state: { allowedViaButton: true } });
          } else {
            navigate('/customer/dashboard', { state: { allowedViaButton: true } });
          }
        }
      } else {
        setErrorMessage(response.data?.msg || 'Invalid Email ID or Password.');
      }
    } catch (err: any) {
      console.error('Login error:', err);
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

      {/* Main Card */}
      <div className="max-w-4xl mx-auto w-full relative z-10">
        <div
          className={`rounded-2xl border backdrop-blur-xl overflow-hidden transition-all duration-300 ${
            isDark
              ? 'border-[#28332E] bg-[#181C1A] shadow-subtle-dark hover:border-[#5E9E74]/50'
              : 'border-[#D2DED6] bg-white shadow-subtle-light hover:border-[#2A6756]/50'
          }`}
        >
          
          {/* Card Top Bar */}
          <div
            className={`px-6 py-4 border-b flex items-center justify-between transition-colors ${
              isDark ? 'bg-[#141715] border-[#28332E]' : 'bg-[#F4F7F5] border-[#D2DED6]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#5E9E74] to-[#2A6756] p-0.5">
                <div
                  className={`w-full h-full rounded-[6px] flex items-center justify-center ${
                    isDark ? 'bg-[#181C1A]' : 'bg-white'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-[#5E9E74]" />
                </div>
              </div>
              <span
                className={`font-serif-luxury font-bold text-sm sm:text-base tracking-wider ${
                  isDark ? 'text-white' : 'text-[#111614]'
                }`}
              >
                Utsav<span className={isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}>Hub</span> Portal
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                  isDark
                    ? 'bg-[#202623] text-[#5E9E74] border-[#28332E]'
                    : 'bg-[#EAF3ED] text-[#2A6756] border-[#D2DED6]'
                }`}
              >
                <ShieldCheck className="w-3 h-3 text-[#5E9E74]" />
                Secure Access
              </span>
            </div>
          </div>

          {/* Card Body: Split Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 p-6 sm:p-10 items-center">
            
            {/* LEFT COLUMN: Circular Pic */}
            <div
              className={`md:col-span-5 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r pb-8 md:pb-0 md:pr-8 transition-colors ${
                isDark ? 'border-[#28332E]' : 'border-[#D2DED6]'
              }`}
            >
              <div className="relative group">
                {/* Circular ambient aura */}
                <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-[#5E9E74]/20 to-[#2A6756]/20 blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Circular Pic Frame */}
                <div
                  className={`relative w-44 h-44 sm:w-52 sm:h-52 rounded-full border-4 flex flex-col items-center justify-center overflow-hidden shadow-2xl transition-all duration-300 group-hover:scale-105 ${
                    isDark ? 'border-[#28332E] bg-[#202623]' : 'border-[#D2DED6] bg-[#EAF3ED]'
                  }`}
                >
                  <img
                    src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80"
                    alt="Celebration & Event Hub"
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-95 group-hover:scale-110 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>
              </div>

              <h3
                className={`mt-5 font-serif-luxury text-lg font-bold ${
                  isDark ? 'text-white' : 'text-[#111614]'
                }`}
              >
                Welcome Back!
              </h3>
              <p
                className={`mt-1 text-xs max-w-[220px] ${
                  isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                }`}
              >
                Connect with top vendors and manage your celebrations.
              </p>
            </div>

            {/* RIGHT COLUMN: Login Form */}
            <div className="md:col-span-7">
              <div className="mb-6">
                <h2
                  className={`text-2xl font-bold font-serif-luxury flex items-center gap-2 ${
                    isDark ? 'text-white' : 'text-[#111614]'
                  }`}
                >
                  <LogIn className={`w-5 h-5 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                  Login
                </h2>
                <p
                  className={`text-xs mt-1 ${
                    isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                  }`}
                >
                  Enter your credentials to access your personalized portal.
                </p>
              </div>

              {/* Error Message Box */}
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
                  <div>
                    <span className="font-semibold block">Authentication Error</span>
                    <span>{errorMessage}</span>
                  </div>
                </div>
              )}

              {/* Success Info Box */}
              {successInfo && (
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
                  <div>
                    <span className="font-semibold block">Valid Login Confirmed!</span>
                    <span>User Type detected: <strong className={isDark ? 'text-emerald-100' : 'text-emerald-950'}>{successInfo.userType}</strong></span>
                  </div>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                {/* Email ID Field */}
                <div>
                  <label
                    className={`block text-xs font-semibold mb-1.5 uppercase tracking-wider ${
                      isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                    }`}
                  >
                    Email ID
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
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorMessage) setErrorMessage('');
                      }}
                      placeholder="e.g. customer@utsav.com"
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#5E9E74] focus:ring-1 focus:ring-[#5E9E74] transition-colors ${
                        isDark
                          ? 'bg-[#111312] border-[#28332E] text-white placeholder-[#9AAEA3]/50'
                          : 'bg-white border-[#D2DED6] text-[#111614] placeholder-[#4D6156]/50'
                      }`}
                    />
                  </div>
                </div>

                {/* Password Field */}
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
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errorMessage) setErrorMessage('');
                      }}
                      placeholder="••••••••"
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

                {/* Actions: Login Button & Forgot Password */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  {/* Login Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full sm:w-auto px-7 py-2.5 rounded-xl font-semibold text-sm shadow-sm transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 cursor-pointer ${
                      isDark
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                    }`}
                  >
                    <LogIn className="w-4 h-4" />
                    <span>{isSubmitting ? 'Logging in...' : 'Login'}</span>
                  </button>

                  {/* Forgot Password Link */}
                  <Link
                    to="/forgotpassword"
                    state={{ allowedViaButton: true }}
                    className={`text-xs underline underline-offset-4 transition-colors font-medium ${
                      isDark ? 'text-[#9AAEA3] hover:text-[#5E9E74]' : 'text-[#4D6156] hover:text-[#2A6756]'
                    }`}
                  >
                    Forgot Password?
                  </Link>
                </div>
              </form>

              {/* Link to Signup */}
              <div
                className={`mt-6 pt-4 border-t flex items-center justify-between text-[11px] transition-colors ${
                  isDark ? 'border-[#28332E] text-[#9AAEA3]' : 'border-[#D2DED6] text-[#4D6156]'
                }`}
              >
                <span>Don't have an account yet?</span>
                <Link
                  to="/signup"
                  className={`font-semibold hover:underline flex items-center gap-1 ${
                    isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'
                  }`}
                >
                  Create one on Signup <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
