/**
 * Safe localStorage operations with error handling
 */
export const safeLocalStorage = {
  /**
   * Get an item from localStorage with error handling
   */
  get: (key: string): string | null => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return localStorage.getItem(key);
      }
      return null;
    } catch (error) {
      console.warn(`Failed to read from localStorage for key "${key}":`, error);
      return null;
    }
  },

  /**
   * Set an item in localStorage with error handling
   */
  set: (key: string, value: string): boolean => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(key, value);
        return true;
      }
      return false;
    } catch (error) {
      console.warn(`Failed to write to localStorage for key "${key}":`, error);
      // Handle quota exceeded error
      if (error instanceof Error && error.name === 'QuotaExceededError') {
        console.warn('LocalStorage quota exceeded. Consider clearing old data.');
        // Try to clear non-essential data
        try {
          localStorage.removeItem('testHistory');
          localStorage.setItem(key, value);
          return true;
        } catch (quotaError) {
          console.error('Failed to free up localStorage space:', quotaError);
        }
      }
      return false;
    }
  },

  /**
   * Remove an item from localStorage with error handling
   */
  remove: (key: string): boolean => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem(key);
        return true;
      }
      return false;
    } catch (error) {
      console.warn(`Failed to remove from localStorage for key "${key}":`, error);
      return false;
    }
  },

  /**
   * Clear all localStorage items with error handling
   */
  clear: (): boolean => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.clear();
        return true;
      }
      return false;
    } catch (error) {
      console.warn('Failed to clear localStorage:', error);
      return false;
    }
  },

  /**
   * Get all keys from localStorage with error handling
   */
  keys: (): string[] => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return Object.keys(localStorage);
      }
      return [];
    } catch (error) {
      console.warn('Failed to get localStorage keys:', error);
      return [];
    }
  },

  /**
   * Check if localStorage is available
   */
  isAvailable: (): boolean => {
    try {
      const test = '__test__';
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(test, test);
        localStorage.removeItem(test);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }
};

/**
 * Safe JSON parsing with fallback
 */
export const safeJSONParse = <T>(str: string | null, fallback: T): T => {
  if (!str) return fallback;

  try {
    return JSON.parse(str);
  } catch (error) {
    console.warn('Failed to parse JSON:', error);
    return fallback;
  }
};

/**
 * Safe JSON stringifying with fallback
 */
export const safeJSONStringify = (obj: any, fallback: string): string => {
  try {
    return JSON.stringify(obj);
  } catch (error) {
    console.warn('Failed to stringify JSON:', error);
    return fallback;
  }
};