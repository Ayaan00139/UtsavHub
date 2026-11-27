let accessMemToken: string | null = null; 
const listeners = new Set<() => void>();

export const tokenStore = {
  saveToken: (token: string): void => {
    accessMemToken = token;
    listeners.forEach((fn) => {
      try {
        fn();
      } catch (err) {
        console.error('tokenStore listener error:', err);
      }
    });
  },
  getToken: (): string | null => {
    return accessMemToken;
  },
  clearToken: (): void => {
    accessMemToken = null;
    listeners.forEach((fn) => {
      try {
        fn();
      } catch (err) {
        console.error('tokenStore listener error:', err);
      }
    });
  },
  subscribe: (listener: () => void): (() => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }
};
