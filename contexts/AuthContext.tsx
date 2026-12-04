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

/** Structured auth result so UI can show Turkish copy + raw API debug. */
export type AuthActionResult = {
  error: string | null;
  /** True when GoTrue rejected sign-in because email is unconfirmed. */
  needsEmailConfirm?: boolean;
  /** Raw Supabase Auth fields for on-device debugging / screenshots. */
  debug?: {
    message: string;
    code: string;
    status: number | null;
  } | null;
};

type AuthContextValue = {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  isGuest: boolean;
  enterAsGuest: () => void;
  clearGuest: () => void;
  signIn: (email: string, password: string) => Promise<AuthActionResult>;
  signUp: (
    email: string,
    password: string,
    displayName: string,
  ) => Promise<AuthActionResult & { needsEmailConfirm: boolean }>;
  resetPassword: (email: string) => Promise<AuthActionResult>;
  resendConfirmation: (email: string) => Promise<AuthActionResult>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

/** Trim + lowercase so sign-up / sign-in hit the same Auth user. */
export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function emptyEmailResult(): AuthActionResult {
  return {
    error: 'Geçerli bir e-posta gir.',
    debug: { message: 'empty_email_after_normalize', code: 'local_empty_email', status: null },
  };
}

function fromAuthError(error: AuthError): AuthActionResult {
  const mapped = mapAuthError(error);
  return {
    error: mapped.message,
    needsEmailConfirm: mapped.needsEmailConfirm,
    debug: {
      message: error.message ?? '',
      code: error.code ?? '',
      status: typeof error.status === 'number' ? error.status : null,
    },
  };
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
    if (!normalized) return emptyEmailResult();

    const { error } = await supabase.auth.signInWithPassword({
      email: normalized,
      password,
    });
    if (error) {
      console.warn('[auth] signIn error', error.message, error.code, error.status);
      return fromAuthError(error);
    }
    setIsGuest(false);
    return { error: null, debug: null };
  }, []);

  const signUp = useCallback(
    async (email: string, password: string, displayName: string) => {
      const normalized = normalizeEmail(email);
      if (!normalized) {
        return { ...emptyEmailResult(), needsEmailConfirm: false };
      }
      const { data, error } = await supabase.auth.signUp({
        email: normalized,
        password,
        options: {
          data: { display_name: displayName.trim() },
        },
      });
      if (error) {
        console.warn('[auth] signUp error', error.message, error.code, error.status);
        return { ...fromAuthError(error), needsEmailConfirm: false };
      }
      // Confirm email ON → session null until the link is clicked.
      const needsEmailConfirm = !data.session;
      if (data.session) {
        setIsGuest(false);
        void fetchProfile(data.session.user.id).then(setProfile);
      }
      return { error: null, needsEmailConfirm, debug: null };
    },
    [],
  );

  const resetPassword = useCallback(async (email: string) => {
    const normalized = normalizeEmail(email);
    if (!normalized) return emptyEmailResult();
    // Email-only recovery for now (no in-app set-password screen yet).
    // Supabase sends the project’s recovery template; Expo deep-link update is a later step.
    const { error } = await supabase.auth.resetPasswordForEmail(normalized);
    if (error) {
      console.warn('[auth] resetPassword error', error.message, error.code, error.status);
      return fromAuthError(error);
    }
    return { error: null, debug: null };
  }, []);

  const resendConfirmation = useCallback(async (email: string) => {
    const normalized = normalizeEmail(email);
    if (!normalized) return emptyEmailResult();
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email: normalized,
    });
    if (error) {
      console.warn('[auth] resendConfirmation error', error.message, error.code, error.status);
      return fromAuthError(error);
    }
    return { error: null, debug: null };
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

type MappedAuthError = {
  message: string;
  needsEmailConfirm: boolean;
};

/**
 * Map Supabase Auth errors → Turkish UI.
 *
 * Evidence / rules (branch on `error.code` first — Supabase docs):
 * - `email_not_confirmed` → confirm copy (NOT “geçersiz e-posta”)
 * - NEVER use broad `includes('email')` or `includes('invalid email')`
 *   → “Invalid email or password” would falsely become “Geçerli bir e-posta gir.”
 * - NEVER map all `validation_failed` to invalid-email; that code is shared.
 */
export function mapAuthError(
  error: AuthError | { message?: string; code?: string; status?: number },
): MappedAuthError {
  const message = error.message ?? '';
  const code = (error.code ?? '').toLowerCase();
  const lower = message.toLowerCase();

  // --- Unconfirmed email (Serdar’s flow when Confirm email is ON) ---
  if (
    code === 'email_not_confirmed' ||
    lower === 'email not confirmed' ||
    lower.includes('email not confirmed') ||
    lower.includes('email_not_confirmed') ||
    (lower.includes('not confirmed') && lower.includes('email'))
  ) {
    return {
      message:
        'E-postanı doğrula. Gelen kutundaki bağlantıya tıkla, sonra tekrar giriş yap.',
      needsEmailConfirm: true,
    };
  }

  // --- Credentials ---
  if (
    code === 'invalid_credentials' ||
    lower.includes('invalid login credentials') ||
    lower.includes('invalid credentials') ||
    // Some stacks still say this; must NOT match via includes('invalid email').
    lower === 'invalid email or password' ||
    lower.includes('invalid email or password')
  ) {
    return {
      message: 'E-posta veya şifre hatalı.',
      needsEmailConfirm: false,
    };
  }

  // --- Already registered ---
  if (
    code === 'user_already_registered' ||
    code === 'user_already_exists' ||
    code === 'email_exists' ||
    lower.includes('user already registered') ||
    lower.includes('already been registered') ||
    lower.includes('email address already')
  ) {
    return {
      message: 'Bu e-posta zaten kayıtlı. Giriş yapmayı dene.',
      needsEmailConfirm: false,
    };
  }

  // --- Weak password ---
  if (
    code === 'weak_password' ||
    lower.includes('password should be at least') ||
    lower.includes('password is too short') ||
    lower === 'signup requires a valid password'
  ) {
    return {
      message: 'Şifre en az 6 karakter olmalı.',
      needsEmailConfirm: false,
    };
  }

  // --- Truly invalid email format only (narrow) ---
  if (
    code === 'email_address_invalid' ||
    code === 'invalid_email' ||
    lower.includes('unable to validate email address') ||
    lower.includes('email address is invalid') ||
    lower === 'invalid email' ||
    lower === 'please enter a valid email'
  ) {
    return {
      message: 'Geçerli bir e-posta gir.',
      needsEmailConfirm: false,
    };
  }

  // validation_failed is overloaded — only treat as bad email when message says so.
  if (
    code === 'validation_failed' &&
    (lower.includes('email address') || lower.includes('valid email')) &&
    !lower.includes('password')
  ) {
    return {
      message: 'Geçerli bir e-posta gir.',
      needsEmailConfirm: false,
    };
  }

  if (
    lower.includes('network') ||
    lower.includes('fetch') ||
    code === 'request_timeout'
  ) {
    return {
      message: 'Bağlantı hatası. İnterneti kontrol et.',
      needsEmailConfirm: false,
    };
  }

  return {
    message: message || 'Bir hata oluştu. Tekrar dene.',
    needsEmailConfirm: false,
  };
}
