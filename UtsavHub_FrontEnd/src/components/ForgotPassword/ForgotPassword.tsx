import React, { useState, useEffect } from 'react';
import { Link, useSearchParams, useOutletContext } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../../config/api';
import { 
  KeyRound, 
  Mail, 
  Sparkles, 
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Lock
} from 'lucide-react';

interface ForgotPasswordProps {
  isDarkMode?: boolean;
}

export const ForgotPassword: React.FC<ForgotPasswordProps> = ({ isDarkMode: externalDarkMode }) => {
  const outlet = useOutletContext<{ isDarkMode?: boolean }>();
  const isDark =
    externalDarkMode ??
    outlet?.isDarkMode ??
    (typeof window !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : true);

  const [searchParams] = useSearchParams();

  // Pre-fill email from URL query param (/forgotpassword?email=user@example.com) or fallback to localStorage
  const emailFromUrl =
    searchParams.get('email') ||
    (typeof window !== 'undefined' ? localStorage.getItem('user_email') || '' : '');

  const [email, setEmail] = useState(emailFromUrl);

  useEffect(() => {
    const paramEmail = searchParams.get('email');
    if (paramEmail) {
      setEmail(paramEmail);
    }
  }, [searchParams]);

  const [otp, setOtp] = useState('');
  const [showOtpField, setShowOtpField] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [verifiedEmail, setVerifiedEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isPasswordUpdated, setIsPasswordUpdated] = useState(false);
  const [passwordUpdatedMsg, setPasswordUpdatedMsg] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [infoMessage, setInfoMessage] = useState('');

  async function handleGenerateOtp(){
    setErrorMessage('');
    setInfoMessage('');
    if (!email.trim()) {
      setErrorMessage("Please enter your registered email.");
      return;
    }
    setIsGenerating(true);
    try {
      const res = await axios.post(`${API_BASE_URL}/user/otp`, { email: email.trim() });
      if (res.data && res.data.status === false) {
        setErrorMessage(res.data.msg || "Failed to send OTP. Please try again.");
        return;
      }
      setIsOtpSent(true);
      setShowOtpField(true);
      setInfoMessage("OTP sent to your email. Please check your inbox.");
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.response?.data?.msg || "Failed to send OTP. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  async function handleVerifyOtp(){
    setErrorMessage('');
    if(!otp.trim()) {
      setErrorMessage("Please enter the OTP");
      return;
    }
    try {
      const res = await axios.post(`${API_BASE_URL}/user/verify-otp`, {
        email: email.trim(),
        otp: otp.trim()
      });
      if (res.data && res.data.status === true) {
        setVerifiedEmail(email.trim());
        setIsOtpVerified(true);
        setInfoMessage('');
      } else {
        setErrorMessage(res.data?.msg || "Invalid OTP");
      }
    } catch (error: any) {
      console.error(error);
      setErrorMessage(error.response?.data?.msg || "Failed to verify OTP.");
    }
  }

  async function handleChangePassword(){
    setErrorMessage('');
    if(!newPassword.trim() || !confirmPassword.trim()) {
      setErrorMessage("Please fill both password fields.");
      return;
    }

    if(newPassword.trim().length < 6) {
      setErrorMessage("Password must be at least 6 characters long.");
      return;
    }

    if(newPassword.trim() !== confirmPassword.trim())
    {
      setErrorMessage("Passwords do not match.");
      return;
    }

    try {
      const res = await axios.post(`${API_BASE_URL}/user/reset-password`, {
        emailid: verifiedEmail || email,
        newPassword: newPassword.trim()
      });

      if (res.data && res.data.status === true) {
        setIsPasswordUpdated(true);
        setPasswordUpdatedMsg(res.data.msg || "Password Updated Successfully!");
      } else {
        setErrorMessage(res.data?.msg || "Failed to update password.");
      }
    } catch (err: any) {
      console.error("Change password error:", err);
      setErrorMessage(err.response?.data?.msg || err.message || "Failed to update password.");
    }
  }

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

      <div className="max-w-md mx-auto w-full relative z-10">
        
        {/* Top brand mark */}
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
                Password Recovery
              </span>
            </div>
          </div>

          <Link
            to="/login"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all shadow-sm ${
              isDark
                ? 'border-[#28332E] bg-[#181C1A] hover:bg-[#202623] text-[#E2E8E4]'
                : 'border-[#D2DED6] bg-white hover:bg-[#EAF3ED] text-[#2A6756]'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#5E9E74]" />
            <span>Back to Login</span>
          </Link>
        </div>

        {/* Card */}
        <div
          className={`rounded-2xl border transition-all duration-300 p-6 sm:p-8 backdrop-blur-xl ${
            isDark
              ? 'border-[#28332E] bg-[#181C1A] shadow-subtle-dark hover:border-[#5E9E74]/50'
              : 'border-[#D2DED6] bg-white shadow-subtle-light hover:border-[#2A6756]/50'
          }`}
        >
          
          <div className="mb-6 text-center">
            <div
              className={`w-12 h-12 rounded-xl border flex items-center justify-center mx-auto mb-3 transition-colors ${
                isDark
                  ? 'bg-[#202623] border-[#28332E] text-[#5E9E74]'
                  : 'bg-[#EAF3ED] border-[#D2DED6] text-[#2A6756]'
              }`}
            >
              <KeyRound className="w-6 h-6" />
            </div>
            <h2
              className={`text-2xl font-bold font-serif-luxury ${
                isDark ? 'text-white' : 'text-[#111614]'
              }`}
            >
              {isPasswordUpdated
                ? 'Success'
                : isOtpVerified
                ? 'Change Password'
                : 'Forgot Password'}
            </h2>
            <p
              className={`text-xs mt-1 ${
                isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
              }`}
            >
              {isPasswordUpdated
                ? 'Password update confirmed.'
                : isOtpVerified
                ? 'Enter your new password below.'
                : 'Enter your registered email to generate an OTP.'}
            </p>
          </div>

          {/* Status field at top */}
          {!isOtpVerified && isGenerating && (
            <div
              className={`mb-4 p-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 animate-pulse shadow-sm ${
                isDark
                  ? 'bg-[#202623] border-[#5E9E74]/50 text-[#5E9E74]'
                  : 'bg-[#EAF3ED] border-[#2A6756]/40 text-[#2A6756]'
              }`}
            >
              <Sparkles className="w-4 h-4 animate-spin text-[#5E9E74]" />
              <span>Generating OTP...</span>
            </div>
          )}

          {!isOtpVerified ? (
            <div className="space-y-4">
              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-950/60 border border-red-800/80 text-red-200 text-xs flex items-start gap-2.5 animate-fadeIn">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {infoMessage && (
                <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-800/80 text-emerald-200 text-xs flex items-start gap-2.5 animate-fadeIn">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{infoMessage}</span>
                </div>
              )}
              
              {/* Email Field */}
              <div>
                <label
                  className={`block text-xs font-semibold mb-1.5 uppercase tracking-wider ${
                    isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                  }`}
                >
                  Registered Email ID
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
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (isOtpSent) {
                        setIsOtpSent(false);
                        setShowOtpField(false);
                        setOtp('');
                        setInfoMessage('');
                      }
                      if (errorMessage) setErrorMessage('');
                    }}
                    disabled={isGenerating || isOtpVerified}
                    placeholder="Enter your registered email"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none transition-colors ${
                      isDark
                        ? 'bg-[#111312] border-[#28332E] text-white placeholder-[#9AAEA3]/50 focus:border-[#5E9E74] focus:ring-1 focus:ring-[#5E9E74]'
                        : 'bg-white border-[#D2DED6] text-[#111614] placeholder-[#4D6156]/50 focus:border-[#2A6756] focus:ring-1 focus:ring-[#2A6756]'
                    } ${isGenerating || isOtpVerified ? 'opacity-70 cursor-not-allowed' : ''}`}
                  />
                </div>
                <p className={`text-[10px] mt-1.5 flex items-center gap-1 ${isDark ? 'text-[#9AAEA3]/70' : 'text-[#4D6156]/80'}`}>
                  <span>Enter the email associated with your account to generate an OTP.</span>
                </p>
              </div>

              {/* Generate OTP Button */}
              <button
                type="button"
                onClick={handleGenerateOtp}
                disabled={isGenerating || isOtpSent || !email.trim()}
                className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  isGenerating || isOtpSent || !email.trim()
                    ? isDark
                      ? 'bg-[#202623] text-[#9AAEA3]/50 border border-[#28332E] cursor-not-allowed opacity-60'
                      : 'bg-neutral-200 text-neutral-400 border border-neutral-300 cursor-not-allowed opacity-60'
                    : isDark
                    ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312] shadow-sm active:scale-95'
                    : 'bg-[#2A6756] hover:bg-[#205144] text-white shadow-sm active:scale-95'
                }`}
              >
                {isGenerating ? 'Generating OTP...' : isOtpSent ? 'OTP Sent' : 'Generate OTP'}
              </button>

              {/* Conditional OTP Field and Button */}
              {showOtpField && (
                <div className="space-y-4 pt-2">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        className={`block text-xs font-semibold uppercase tracking-wider ${
                          isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                        }`}
                      >
                        Enter OTP
                      </label>
                      <button
                        type="button"
                        onClick={handleGenerateOtp}
                        disabled={isGenerating}
                        className={`text-[11px] font-semibold underline cursor-pointer transition-colors ${
                          isDark
                            ? 'text-[#5E9E74] hover:text-[#6EB586]'
                            : 'text-[#2A6756] hover:text-[#205144]'
                        }`}
                      >
                        Resend OTP
                      </button>
                    </div>
                    <input
                      type="text"
                      value={otp}
                      onChange={(e) => {
                        setOtp(e.target.value);
                        if (errorMessage) setErrorMessage('');
                      }}
                      placeholder="Enter 6-digit OTP"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#5E9E74] focus:ring-1 focus:ring-[#5E9E74] transition-colors ${
                        isDark
                          ? 'bg-[#111312] border-[#28332E] text-white placeholder-[#9AAEA3]/50'
                          : 'bg-white border-[#D2DED6] text-[#111614] placeholder-[#4D6156]/50'
                      }`}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleVerifyOtp}
                    className={`w-full py-2.5 rounded-xl font-semibold text-sm shadow-sm transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer ${
                      isDark
                        ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                        : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                    }`}
                  >
                    Verify OTP
                  </button>
                </div>
              )}

            </div>
          ) : isPasswordUpdated ? (
            /* Password Updated Success State */
            <div className="text-center py-4 space-y-4 animate-fadeIn">
              <div
                className={`w-14 h-14 rounded-2xl mx-auto flex items-center justify-center border shadow-md transition-colors ${
                  isDark
                    ? 'bg-emerald-950/80 border-emerald-600 text-emerald-400'
                    : 'bg-emerald-100 border-emerald-400 text-emerald-700'
                }`}
              >
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h3
                  className={`text-lg font-bold font-serif-luxury ${
                    isDark ? 'text-white' : 'text-[#111614]'
                  }`}
                >
                  Password Updated!
                </h3>
                <p
                  className={`text-xs mt-1 max-w-xs mx-auto ${
                    isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                  }`}
                >
                  {passwordUpdatedMsg || 'Your password has been changed successfully. You can now log in.'}
                </p>
              </div>
              <Link
                to="/login"
                className={`inline-flex items-center justify-center w-full py-2.5 rounded-xl font-semibold text-sm shadow-sm transition-all cursor-pointer ${
                  isDark
                    ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                    : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                }`}
              >
                Go to Login →
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              
              {/* Error Alert */}
              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-950/60 border border-red-800/80 text-red-200 text-xs flex items-start gap-2.5 animate-fadeIn">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Verified Account Indicator */}
              <div
                className={`p-3 rounded-xl border text-xs flex items-center justify-between ${
                  isDark
                    ? 'bg-[#202623] border-[#28332E] text-[#E2E8E4]'
                    : 'bg-[#EAF3ED] border-[#D2DED6] text-[#2A6756]'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <Lock className={`w-3.5 h-3.5 shrink-0 ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`} />
                  <span className="font-medium">Account:</span>
                  <span className={`font-semibold truncate ${isDark ? 'text-white' : 'text-[#111614]'}`}>
                    {verifiedEmail || email}
                  </span>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shrink-0">
                  Verified
                </span>
              </div>

              {/* New Password Field */}
              <div>
                <label
                  className={`block text-xs font-semibold mb-1.5 uppercase tracking-wider ${
                    isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                  }`}
                >
                  New Password
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  placeholder="At least 6 characters"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#5E9E74] focus:ring-1 focus:ring-[#5E9E74] transition-colors ${
                    isDark
                      ? 'bg-[#111312] border-[#28332E] text-white placeholder-[#9AAEA3]/50'
                      : 'bg-white border-[#D2DED6] text-[#111614] placeholder-[#4D6156]/50'
                  }`}
                />
              </div>

              {/* Confirm Password Field */}
              <div>
                <label
                  className={`block text-xs font-semibold mb-1.5 uppercase tracking-wider ${
                    isDark ? 'text-[#9AAEA3]' : 'text-[#4D6156]'
                  }`}
                >
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  placeholder="Confirm new password"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#5E9E74] focus:ring-1 focus:ring-[#5E9E74] transition-colors ${
                    isDark
                      ? 'bg-[#111312] border-[#28332E] text-white placeholder-[#9AAEA3]/50'
                      : 'bg-white border-[#D2DED6] text-[#111614] placeholder-[#4D6156]/50'
                  }`}
                />
              </div>

              {/* Change Pass Button */}
              <button
                type="button"
                onClick={handleChangePassword}
                className={`w-full py-2.5 rounded-xl font-semibold text-sm shadow-sm transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer ${
                  isDark
                    ? 'bg-[#5E9E74] hover:bg-[#6EB586] text-[#111312]'
                    : 'bg-[#2A6756] hover:bg-[#205144] text-white'
                }`}
              >
                Change Pass
              </button>

            </div>
          )}

          <div
            className={`mt-6 pt-4 border-t text-center text-xs transition-colors ${
              isDark
                ? 'border-[#28332E] text-[#9AAEA3]'
                : 'border-[#D2DED6] text-[#4D6156]'
            }`}
          >
            <span>Remembered your password? </span>
            <Link to="/login" className={`font-semibold hover:underline ${isDark ? 'text-[#5E9E74]' : 'text-[#2A6756]'}`}>
              Login here
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ForgotPassword;
