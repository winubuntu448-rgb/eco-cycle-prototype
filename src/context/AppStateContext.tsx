import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type {
  MaterialReturnRecord,
  ProjectBranding,
  RegisteredAccount,
  Step1RegistrationData,
} from '../types/app';

interface AppStateContextValue {
  branding: ProjectBranding;
  updateBranding: (next: ProjectBranding) => void;
  pendingStep1: Step1RegistrationData | null;
  setPendingStep1: (data: Step1RegistrationData | null) => void;
  registeredAccount: RegisteredAccount | null;
  saveRegisteredAccount: (account: RegisteredAccount) => void;
  clearRegisteredAccount: () => void;
  materialReturns: MaterialReturnRecord[];
  addMaterialReturn: (record: MaterialReturnRecord) => void;
}

const STORAGE_KEYS = {
  branding: 'jamila_cycle_branding_v2',
  account: 'eco_proto_account_v1',
  returns: 'eco_proto_returns_v1',
  pendingStep1: 'eco_proto_step1_v1',
};

const DEFAULT_BRANDING: ProjectBranding = {
  name: 'جميلة سيكل',
  tagline: 'نسترجع اليوم... لبيئة أجمل غداً — منصة رقمية لجمع وتثمين المواد القابلة لإعادة التدوير',
};

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [branding, setBranding] = useState<ProjectBranding>(() =>
    readStorage<ProjectBranding>(STORAGE_KEYS.branding, DEFAULT_BRANDING),
  );
  const [pendingStep1, setPendingStep1State] = useState<Step1RegistrationData | null>(() =>
    readStorage<Step1RegistrationData | null>(STORAGE_KEYS.pendingStep1, null),
  );
  const [registeredAccount, setRegisteredAccount] = useState<RegisteredAccount | null>(() =>
    readStorage<RegisteredAccount | null>(STORAGE_KEYS.account, null),
  );
  const [materialReturns, setMaterialReturns] = useState<MaterialReturnRecord[]>(() =>
    readStorage<MaterialReturnRecord[]>(STORAGE_KEYS.returns, []),
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.branding, JSON.stringify(branding));
    } catch {
      // Ignore storage quota errors
    }
  }, [branding]);

  const updateBranding = (next: ProjectBranding) => {
    setBranding({
      name: next.name.trim() || DEFAULT_BRANDING.name,
      tagline: next.tagline.trim() || DEFAULT_BRANDING.tagline,
    });
  };

  const setPendingStep1 = (data: Step1RegistrationData | null) => {
    setPendingStep1State(data);
    try {
      if (data) {
        localStorage.setItem(STORAGE_KEYS.pendingStep1, JSON.stringify(data));
      } else {
        localStorage.removeItem(STORAGE_KEYS.pendingStep1);
      }
    } catch {
      // Ignore storage errors
    }
  };

  const saveRegisteredAccount = (account: RegisteredAccount) => {
    setRegisteredAccount(account);
    setPendingStep1(null);
    try {
      localStorage.setItem(STORAGE_KEYS.account, JSON.stringify(account));
    } catch {
      // Ignore storage errors
    }
  };

  const clearRegisteredAccount = () => {
    setRegisteredAccount(null);
    try {
      localStorage.removeItem(STORAGE_KEYS.account);
    } catch {
      // Ignore storage errors
    }
  };

  const addMaterialReturn = (record: MaterialReturnRecord) => {
    setMaterialReturns((prev) => {
      const updated = [record, ...prev];
      try {
        localStorage.setItem(STORAGE_KEYS.returns, JSON.stringify(updated));
      } catch {
        // Ignore storage quota errors for large base64 images
      }
      return updated;
    });
  };

  return (
    <AppStateContext.Provider
      value={{
        branding,
        updateBranding,
        pendingStep1,
        setPendingStep1,
        registeredAccount,
        saveRegisteredAccount,
        clearRegisteredAccount,
        materialReturns,
        addMaterialReturn,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return ctx;
}
