// Extension storage data types
interface StorageData {
  session?: {
    access_token: string;
    refresh_token: string;
    expires_at: number;
    user: {
      id: string;
      email: string;
    };
  };
  userPreferences?: {
    defaultCategory: string;
    defaultPriority: "High" | "Medium" | "Low";
    autoDetectCategory?: boolean;
    notifications?: boolean;
  };
  lastSync?: number;
  cachedCategories?: string[];
  tempProductData?: any;
}

export const storage = {
  /**
   * Get a value from Chrome extension storage
   */
  async get<K extends keyof StorageData>(
    key: K
  ): Promise<StorageData[K] | null> {
    try {
      const result = await chrome.storage.local.get(key);
      return result[key] || null;
    } catch (error) {
      console.error(`Storage get error for key "${key}":`, error);
      return null;
    }
  },

  /**
   * Set a value in Chrome extension storage
   */
  async set<K extends keyof StorageData>(
    key: K,
    value: StorageData[K]
  ): Promise<void> {
    try {
      await chrome.storage.local.set({ [key]: value });
      console.log(`Storage set: ${key}`);
    } catch (error) {
      console.error(`Storage set error for key "${key}":`, error);
      throw error;
    }
  },

  /**
   * Remove a key from Chrome extension storage
   */
  async remove(key: keyof StorageData): Promise<void> {
    try {
      await chrome.storage.local.remove(key);
      console.log(`Storage removed: ${key}`);
    } catch (error) {
      console.error(`Storage remove error for key "${key}":`, error);
      throw error;
    }
  },

  /**
   * Clear all storage data
   */
  async clear(): Promise<void> {
    try {
      await chrome.storage.local.clear();
      console.log("Storage cleared");
    } catch (error) {
      console.error("Storage clear error:", error);
      throw error;
    }
  },

  /**
   * Get multiple keys at once
   */
  async getMultiple<K extends keyof StorageData>(
    keys: K[]
  ): Promise<Partial<Pick<StorageData, K>>> {
    try {
      const result = await chrome.storage.local.get(keys);
      return result;
    } catch (error) {
      console.error("Storage getMultiple error:", error);
      return {};
    }
  },

  /**
   * Set multiple values at once
   */
  async setMultiple(data: Partial<StorageData>): Promise<void> {
    try {
      await chrome.storage.local.set(data);
      console.log("Storage setMultiple:", Object.keys(data));
    } catch (error) {
      console.error("Storage setMultiple error:", error);
      throw error;
    }
  },

  /**
   * Check if a key exists
   */
  async has(key: keyof StorageData): Promise<boolean> {
    try {
      const result = await chrome.storage.local.get(key);
      return key in result;
    } catch (error) {
      console.error(`Storage has error for key "${key}":`, error);
      return false;
    }
  },

  /**
   * Get storage usage information
   */
  async getUsage(): Promise<{ bytesInUse: number; quotaBytes: number }> {
    try {
      const bytesInUse = await chrome.storage.local.getBytesInUse();
      const quotaBytes = chrome.storage.local.QUOTA_BYTES;
      return { bytesInUse, quotaBytes };
    } catch (error) {
      console.error("Storage getUsage error:", error);
      return { bytesInUse: 0, quotaBytes: 0 };
    }
  },

  /**
   * Listen for storage changes
   */
  addListener(
    callback: (
      changes: Record<string, chrome.storage.StorageChange>,
      areaName: string
    ) => void
  ): void {
    chrome.storage.onChanged.addListener(callback);
  },

  /**
   * Remove storage change listener
   */
  removeListener(
    callback: (
      changes: Record<string, chrome.storage.StorageChange>,
      areaName: string
    ) => void
  ): void {
    chrome.storage.onChanged.removeListener(callback);
  },

  /**
   * Utility: Store session with expiration check
   */
  async setSession(session: StorageData["session"]): Promise<void> {
    if (!session) {
      throw new Error("Invalid session data");
    }

    // Check if session is already expired
    if (session.expires_at && session.expires_at < Date.now() / 1000) {
      throw new Error("Session is already expired");
    }

    await this.set("session", session);
  },

  /**
   * Utility: Get session and check if it's valid
   */
  async getValidSession(): Promise<StorageData["session"] | null> {
    const session = await this.get("session");

    if (!session) {
      return null;
    }

    // Check if session is expired
    if (session.expires_at && session.expires_at < Date.now() / 1000) {
      await this.remove("session");
      return null;
    }

    return session;
  },

  /**
   * Utility: Initialize default preferences
   */
  async initializePreferences(): Promise<void> {
    const existingPrefs = await this.get("userPreferences");

    if (!existingPrefs) {
      const defaultPrefs: StorageData["userPreferences"] = {
        defaultCategory: "Electronics",
        defaultPriority: "Medium",
        autoDetectCategory: true,
        notifications: true,
      };

      await this.set("userPreferences", defaultPrefs);
    }
  },

  /**
   * Utility: Cache product data temporarily
   */
  async cacheProductData(data: any, ttlMinutes: number = 10): Promise<void> {
    const cacheData = {
      data,
      expires: Date.now() + ttlMinutes * 60 * 1000,
    };

    await this.set("tempProductData", cacheData);
  },

  /**
   * Utility: Get cached product data if not expired
   */
  async getCachedProductData(): Promise<any | null> {
    const cached = await this.get("tempProductData");

    if (!cached || !cached.expires || cached.expires < Date.now()) {
      await this.remove("tempProductData");
      return null;
    }

    return cached.data;
  },
};

// Export types for use in other files
export type { StorageData };
