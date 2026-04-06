import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  name: string;
  avatar: string;
  isPro: boolean;
}

interface AppState {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  user: User | null;
  login: (name: string) => void;
  logout: () => void;
  wallet: {
    balance: number;
    currency: string;
  };
  setBalance: (amount: number) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'dark', // Default to dark for premium feel
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      
      user: null, // Default to guest for "Binance-style" access
      
      login: (name) => set({ 
        user: { 
          name, 
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
          isPro: true 
        } 
      }),
      
      logout: () => set({ user: null }),

      wallet: {
        balance: 15420.50,
        currency: 'USD',
      },
      setBalance: (amount) => set((state) => ({ 
        wallet: { ...state.wallet, balance: amount } 
      })),
    }),
    {
      name: 'payna-exchange-storage', // Updated name for PayNa
    }
  )
);
