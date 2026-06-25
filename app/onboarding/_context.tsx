import { createContext, useContext, useState, type ReactNode } from 'react';

type OnboardingData = {
  preferredName: string;
  checkinTime: string;
};

type OnboardingContextValue = {
  data: OnboardingData;
  setPreferredName: (name: string) => void;
  setCheckinTime: (time: string) => void;
};

const defaultData: OnboardingData = { preferredName: '', checkinTime: '08:00' };

const OnboardingContext = createContext<OnboardingContextValue | undefined>(undefined);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<OnboardingData>(defaultData);

  const setPreferredName = (preferredName: string) => setData((prev) => ({ ...prev, preferredName }));
  const setCheckinTime = (checkinTime: string) => setData((prev) => ({ ...prev, checkinTime }));

  return (
    <OnboardingContext.Provider value={{ data, setPreferredName, setCheckinTime }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboardingData() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) {
    throw new Error('useOnboardingData must be used within an OnboardingProvider');
  }
  return ctx;
}
