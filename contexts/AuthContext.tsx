import type { AuthError, Session, User } from '@supabase/supabase-js';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { supabase } from '../lib/supabase';

export type Profile = {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
};

type AuthContextValue = {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  isGuest: boolean;
  enterAsGuest: () => void;
  clearGuest: () => void;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (
    email: string,
    password: string,
    displayName: string,
  ) => Promise<{ error: string | null; needsEmailConfirm: boolean }>;
  resetPassword: (email: string) => Promise<{ error: string | null }>;
  resendConfirmation: (email: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

/** Trim + lowercase so sign-up / sign-in hit the same Auth user. */
export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

async function fetchProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, display_name, avatar_url')
    .eq('id', userId)
    .maybeSingle();

  if (error) {
    console.warn('[auth] profiles okunamadı:', error.message);
    return null;
  }
  return data;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isGuest, setIsGuest] = useState(false);

  const refreshProfile = useCallback(async () => {
    const userId = (await supabase.auth.getSession()).data.session?.user?.id;
    if (!userId) {
      setProfile(null);
      return;
    }
    const next = await fetchProfile(userId);
    setProfile(next);
  }, []);

  useEffect(() => {
    let mounted = true;

    void supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session);
      setLoading(false);
      if (data.session?.user) {
        void fetchProfile(data.session.user.id).then((p) => {
          if (mounted) setProfile(p);
        });
      }
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next);
      if (next?.user) {
        setIsGuest(false);
        void fetchProfile(next.user.id).then((p) => {
          if (mounted) setProfile(p);
        });
      } else {
        setProfile(null);
      }
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const normalized = normalizeEmail(email);
    if (!normalized) {
      return { error: 'Geçerli bir e-posta gir.' };
    }
    const { error } = await supabase.auth.signInWithPassword({
      email: normalized,
      password,
    });
    if (error) return { error: mapAuthError(error) };
    setIsGuest(false);
    return { error: null };
  }, []);

  const signUp = useCallback(
    async (email: string, password: string, displayName: string) => {
      const normalized = normalizeEmail(email);
      if (!normalized) {
        return { error: 'Geçerli bir e-posta gir.', needsEmailConfirm: false };
      }
      const { data, error } = await supabase.auth.signUp({
        email: normalized,
        password,
        options: {
          data: { display_name: displayName.trim() },
        },
      });
      if (error) {
        return { error: mapAuthError(error), needsEmailConfirm: false };
      }
      // Confirm email ON → session null until the link is clicked.
      const needsEmailConfirm = !data.session;
      if (data.session) {
        setIsGuest(false);
        void fetchProfile(data.session.user.id).then(setProfile);
      }
      return { error: null, needsEmailConfirm };
    },
    [],
  );

  const resetPassword = useCallback(async (email: string) => {
    const normalized = normalizeEmail(email);
    if (!normalized) {
      return { error: 'Geçerli bir e-posta gir.' };
    }
    const { error } = await supabase.auth.resetPasswordForEmail(normalized);
    if (error) return { error: mapAuthError(error) };
    return { error: null };
  }, []);

  const resendConfirmation = useCallback(async (email: string) => {
    const normalized = normalizeEmail(email);
    if (!normalized) {
      return { error: 'Geçerli bir e-posta gir.' };
    }
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email: normalized,
    });
    if (error) return { error: mapAuthError(error) };
    return { error: null };
  }, []);

  const signOut = useCallback(async () => {
    setIsGuest(false);
    await supabase.auth.signOut();
    setProfile(null);
  }, []);

  const enterAsGuest = useCallback(() => {
    setIsGuest(true);
  }, []);

  const clearGuest = useCallback(() => {
    setIsGuest(false);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user: session?.user ?? null,
      profile,
      loading,
      isGuest,
      enterAsGuest,
      clearGuest,
      signIn,
      signUp,
      resetPassword,
      resendConfirmation,
      signOut,
      refreshProfile,
    }),
    [
      session,
      profile,
      loading,
      isGuest,
      enterAsGuest,
      clearGuest,
      signIn,
      signUp,
      resetPassword,
      resendConfirmation,
      signOut,
      refreshProfile,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}

/**
 * Map Supabase Auth errors to Turkish UI copy.
 * Order matters: specific phrases/codes before broad "email" / "password" matches.
 * Bug that Serdar hit: "Email not confirmed" matched includes('email') →
 * "Geçerli bir e-posta gir." (wrong).
 */
function mapAuthError(error: AuthError | { message: string; code?: string }): string {
  const message = error.message ?? '';
  const code = (error.code ?? '').toLowerCase();
  const lower = message.toLowerCase();

  if (
    code === 'email_not_confirmed' ||
    lower.includes('email not confirmed') ||
    lower.includes('email_not_confirmed') ||
    (lower.includes('not confirmed') && lower.includes('email'))
  ) {
    return 'E-postanı doğrula. Gelen kutundaki bağlantıya tıkla, sonra tekrar giriş yap.';
  }

  if (
    code === 'invalid_credentials' ||
    lower.includes('invalid login credentials') ||
    lower.includes('invalid credentials')
  ) {
    return 'E-posta veya şifre hatalı.';
  }

  if (
    code === 'user_already_registered' ||
    lower.includes('user already registered') ||
    lower.includes('already been registered')
  ) {
    return 'Bu e-posta zaten kayıtlı. Giriş yapmayı dene.';
  }

  if (
    code === 'weak_password' ||
    lower.includes('password should be at least') ||
    lower.includes('password is too short') ||
    lower === 'signup requires a valid password'
  ) {
    return 'Şifre en az 6 karakter olmalı.';
  }

  if (
    code === 'validation_failed' ||
    code === 'invalid_email' ||
    lower.includes('unable to validate email') ||
    lower.includes('invalid email') ||
    (lower.includes('email address') && lower.includes('invalid'))
  ) {
    return 'Geçerli bir e-posta gir.';
  }

  if (lower.includes('network') || lower.includes('fetch')) {
    return 'Bağlantı hatası. İnterneti kontrol et.';
  }

  // Do NOT fall back to includes('email') / includes('password') —
  // those swallow unrelated Auth messages (e.g. confirmation).
  return message || 'Bir hata oluştu. Tekrar dene.';
}
