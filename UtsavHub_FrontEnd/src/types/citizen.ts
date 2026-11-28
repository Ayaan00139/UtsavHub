/**
 * Citizen / Customer Schema & OCR Types
 * Aligned with wireframe `citizen.tsx` and Gemini 3.8 Flash Lite OCR output.
 */

export interface CitizenFormData {
  citizenMail?: string;
  citizenAcardno: string;      // 12-digit Aadhaar number (or masked display XXXX-XXXX-1234)
  citizenName: string;         // Full Name extracted or entered
  citizenDob: string;          // Date of Birth (YYYY-MM-DD or DD/MM/YYYY)
  citizenGender: string;       // Male, Female, Other
  citizenAddress: string;      // Street / Full Address
  citizenCity: string;         // City / District
  citizenContact: string;      // 10-digit Indian Mobile Number
}

export interface AadhaarOcrAddress {
  fullAddress?: string | null;
  city?: string | null;
  state?: string | null;
  pincode?: string | null;
}

export interface AadhaarOcrResponse {
  fullName?: string | null;
  dob?: string | null;
  gender?: 'Male' | 'Female' | 'Other' | null;
  aadhaarNumber?: string | null;
  address?: AadhaarOcrAddress | null;
  confidenceScore?: number;
}

export type CitizenFormErrors = Partial<Record<keyof CitizenFormData, string>>;
export type CustomerFormData = CitizenFormData;
export type CustomerFormErrors = CitizenFormErrors;

export interface FormActionFeedback {
  type: 'idle' | 'loading' | 'success' | 'error' | 'ai-scanning';
  message: string;
  details?: string;
}

export type AiFilledFields = Partial<Record<keyof CitizenFormData, boolean>>;

export const POPULAR_CITIES = [
  'Bathinda',
  'Chandigarh',
  'Ludhiana',
  'Amritsar',
  'Jalandhar',
  'Patiala',
  'Mohali',
  'Delhi NCR',
  'Jaipur',
  'Shimla'
];
