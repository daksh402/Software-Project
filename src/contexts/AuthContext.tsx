import { createContext, ReactNode } from 'react';
import { Session } from '@supabase/supabase-js';

export const AuthContextType = createContext<{
  session: Session | null;
  loading: boolean;
} | undefined>(undefined);

export function AuthContext({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
