/**
 * Vendor Schema Definition
 * Form input tags and MongoDB fields:
 * [vendorMail, vendorName, vendorContact, vendorBusiness, vendorArea, vendorAddress, vendorCity, vendorEstd, vendorCategory, vendorWebsite, vendorInsta, vendorPic1, vendorPic2]
 */

export interface VendorFormData {
  vendorMail: string | null;
  vendorName: string | null;
  vendorContact: string | null;
  vendorBusiness: string | null;
  vendorArea: string | null;
  vendorAddress: string | null;
  vendorCity: string | null;
  vendorEstd: string | null;
  vendorCategory: string[];
  vendorWebsite: string | null;
  vendorInsta: string | null;
  vendorPic1: string | null;
  vendorPic2: string | null;
}

export interface VendorFiles {
  vendorPic1: File | null;
  vendorPic2: File | null;
}

export interface VendorCategory {
  id: string;
  name: string;
  emoji: string;
  popular?: boolean;
}

export type FormErrors = Partial<Record<keyof VendorFormData, string>>;

export interface FormActionFeedback {
  type: 'idle' | 'loading' | 'success' | 'error';
  message: string;
}
