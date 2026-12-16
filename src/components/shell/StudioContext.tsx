'use client';

import { createContext, useContext, useState } from 'react';
import type { Currency } from '@/lib/catalog';

export interface InquiryPreset {
  kind: 'commission' | 'workshop' | 'collaboration';
  category: string;
  title?: string;
  city?: string;
  preferredDate?: string;
}

interface StudioContextValue {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  drawerPreset: InquiryPreset | null;
  openInquiry: (preset: InquiryPreset) => void;
  closeInquiry: () => void;
}

const StudioContext = createContext<StudioContextValue | null>(null);

export function StudioProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<Currency>('INR');
  const [drawerPreset, setDrawerPreset] = useState<InquiryPreset | null>(null);

  return (
    <StudioContext.Provider
      value={{
        currency,
        setCurrency,
        drawerPreset,
        openInquiry: (preset) => setDrawerPreset(preset),
        closeInquiry: () => setDrawerPreset(null)
      }}
    >
      {children}
    </StudioContext.Provider>
  );
}

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) throw new Error('useStudio must be used inside StudioProvider');
  return ctx;
}
