// Product data extracted from e-commerce sites
export interface ProductData {
  name: string;
  link: string;
  source: string;
  image_url?: string;
  price: number;
  category: string;
  priority: "High" | "Medium" | "Low";
}

// Complete wishlist item (includes database fields)
export interface WishlistItem extends ProductData {
  id?: string;
  bought: boolean;
  created_at?: string;
  user_id?: string;
}

// Extension message types
export interface ExtensionMessage {
  action: string;
  data?: any;
}

// Supabase session type
export interface Session {
  access_token: string;
  refresh_token: string;
  expires_at: number;
  user: {
    id: string;
    email: string;
  };
}

// User preferences stored in extension
export interface UserPreferences {
  defaultCategory: string;
  defaultPriority: "High" | "Medium" | "Low";
  autoDetectCategory?: boolean;
  notifications?: boolean;
}

// Site configuration for content scripts
export interface SiteConfig {
  name: string;
  domain: string;
  selectors: {
    productName: string[];
    price: string[];
    image: string[];
    category?: string[];
  };
  urlPatterns: string[];
}

// Form data for the popup
export interface ProductFormData {
  name: string;
  price: number;
  category: string;
  priority: "High" | "Medium" | "Low";
  image_url?: string;
}

// API response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}

// Extension storage data structure
export interface ExtensionStorage {
  session?: Session;
  userPreferences?: UserPreferences;
  lastSync?: number;
  cachedCategories?: string[];
}

// Content script response types
export interface ContentScriptResponse {
  supported: boolean;
  site: string;
  productData?: ProductData;
}

// Background script message types
export interface BackgroundMessage {
  action: "setSession" | "clearSession" | "getSession" | "syncData";
  data?: any;
}

// Product categories (can be extended)
export type ProductCategory =
  | "Electronics"
  | "Clothing"
  | "Books"
  | "Home & Kitchen"
  | "Sports"
  | "Beauty"
  | "Health"
  | "Automotive"
  | "Food & Beverages"
  | "Toys & Games"
  | "Other";

// Priority levels
export type PriorityLevel = "High" | "Medium" | "Low";

// Supported e-commerce sites
export type SupportedSite =
  | "Amazon"
  | "Flipkart"
  | "Myntra"
  | "Ajio"
  | "Nykaa"
  | "Unknown";

// Error types
export interface ExtensionError {
  code: string;
  message: string;
  details?: any;
}

// Analytics event types (for future use)
export interface AnalyticsEvent {
  event: string;
  properties: Record<string, any>;
  timestamp: number;
}
