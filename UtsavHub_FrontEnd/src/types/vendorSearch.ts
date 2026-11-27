/**
 * Vendor Search & Event-Service Mapping Types
 */

export interface VendorSearchResult {
  _id?: string;
  vendorMail: string;
  vendorName: string;
  vendorContact: string;
  vendorBusiness: string;
  vendorArea: string;
  vendorAddress: string;
  vendorCity: string;
  vendorEstd?: string;
  vendorCategory: string[];
  vendorWebsite?: string;
  vendorInsta?: string;
  vendorPic1?: string;
  vendorPic2?: string;
  dos?: string | Date;
  // Extra client-side presentation fields
  rating?: number;
  stars?: number;
  count?: number;
  avgRating?: number;
  ratingCount?: number;
  reviewCount?: number;
  startingPrice?: string;
  eventsSupported?: string[];
  isVerified?: boolean;
}

export interface SearchFilterState {
  city: string;
  event: string;
  service: string;
}

export interface EventOption {
  key: string;
  label: string;
  icon: string;
  services: string[];
}
