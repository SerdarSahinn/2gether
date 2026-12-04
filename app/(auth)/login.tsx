import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
  ComponentRef,
  useCallback,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandIcon } from '../../components/BrandIcon';
import {
  DockTarget,
  SplashScreen,
} from '../../components/SplashScreen';
import { theme } from '../../constants/theme';
import {
  type AuthActionResult,
  useAuth,
} from '../../contexts/AuthContext';

type AuthMode = 'login' | 'register' | 'forgot' | 'sent';
type SentKind = 'confirm' | 'reset';

function formatAuthDebug(debug: AuthActionResult['debug']): string | null {
  if (!debug) return null;
  const code = debug.code || '—';
  const status = debug.status == null ? '—' : String(debug.status);
  const message = debug.message || '—';
  return `Ayrıntı: ${message} | code=${code} | status=${status}`;
}

const MODE_COPY: Record<
  AuthMode,
  { title: string; subtitle: string; cta: string }
> = {
  login: {
    title: 'Giriş yap',
    subtitle: 'Hesabınla devam et, rakibini bekleme.',
    cta: 'Giriş yap',
  },
  register: {
    title: 'Hesap oluştur',
    subtitle: 'Birkaç saniye, sonra odaya düş.',
    cta: 'Kayıt ol',
  },
  forgot: {
    title: 'Şifremi unuttum',
    subtitle:
      'Kayıtlı e-postana sıfırlama maili göndeririz. Yeni şifreyi maildeki adımlarla belirle.',
    cta: 'Bağlantı gönder',
  },
  sent: {
    title: 'Bağlantı gönderildi',
    subtitle: 'Gelen kutunu kontrol et. Spam klasörüne de bak.',
    cta: 'Girişe dön',
  },
};

const SENT_COPY: Record<
  SentKind,
  { title: string; subtitle: string }
> = {
  confirm: {
    title: 'E-postanı doğrula',
    subtitle:
      'Hesabın oluşturuldu. Gelen kutundaki doğrulama bağlantısına tıkla, sonra giriş yap.',
  },
  reset: {
    title: 'Sıfırlama maili gönderildi',
    subtitle:
      'Gelen kutunu (ve spam’i) kontrol et. Expo Go’da bağlantı açılmazsa Supabase Dashboard → Authentication → Users → kullanıcı → Send password recovery ile sıfırla.',
  },
};

export default function LoginScreen() {
  const {
    signIn,
    signUp,
    resetPassword,
    resendConfirmation,
    enterAsGuest,
  } = useAuth();
  const [mode, setMode] = useState<AuthMode>('login');
  const [sentKind, setSentKind] = useState<SentKind>('confirm');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);
  const [errorDebug, setErrorDebug] = useState<string | null>(null);
  const [needsConfirmHint, setNeedsConfirmHint] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [splashVisible, setSplashVisible] = useState(true);
  const [openingSeen, setOpeningSeen] = useState(false);
  const [splashKey, setSplashKey] = useState(0);
  const [shortReplay, setShortReplay] = useState(false);
  const [dockTarget, setDockTarget] = useState<DockTarget | null>(null);
  const [wordmarkReady, setWordmarkReady] = useState(false);

  const formProgress = useSharedValue(0);
  const wordmarkOpacity = useSharedValue(0);
  const wordmarkRef = useRef<ComponentRef<typeof View>>(null);

  const copy =
    mode === 'sent'
      ? {
          ...MODE_COPY.sent,
          title: SENT_COPY[sentKind].title,
          subtitle: SENT_COPY[sentKind].subtitle,
        }
      : MODE_COPY[mode];
  const showAuthSwitch = mode === 'login' || mode === 'register';
  const showName = mode === 'register';
  const showPasswordField = mode === 'login' || mode === 'register';
  const showForgotLink = mode === 'login';
  const showTerms = mode === 'register';
  const showSocial = showAuthSwitch;
  const showGuest = showAuthSwitch;
  const showResendConfirm =
    (mode === 'sent' && sentKind === 'confirm') ||
    (mode === 'login' && needsConfirmHint);

  const flashNotice = (message: string) => {
    setErrorNotice(null);
    setErrorDebug(null);
    setNotice(message);
  };

  const showAuthFailure = (result: AuthActionResult) => {
    setErrorNotice(result.error);
    setErrorDebug(formatAuthDebug(result.debug));
  };

  const canSubmit = useMemo(() => {
    if (submitting) return false;
    if (mode === 'sent') return true;
    if (!email.trim()) return false;
    if (mode === 'forgot') return true;
    if (!password) return false;
    if (mode === 'register') {
      if (!name.trim()) return false;
      if (!acceptedTerms) return false;
    }
    return true;
  }, [acceptedTerms, email, mode, name, password, submitting]);

  const goHome = () => {
    router.replace('/(app)');
  };

  const handleGuest = () => {
    enterAsGuest();
    goHome();
  };

  const handleResendConfirm = async () => {
    if (submitting || !email.trim()) return;
    setSubmitting(true);
    setNotice(null);
    setErrorNotice(null);
    setErrorDebug(null);
    try {
      const result = await resendConfirmation(email);
      if (result.error) {
        showAuthFailure(result);
        return;
      }
      setSentKind('confirm');
      setMode('sent');
      setNeedsConfirmHint(false);
      setNotice('Doğrulama maili yeniden gönderildi.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = async () => {
    if (!canSubmit || submitting) return;

    if (mode === 'sent') {
      setMode('login');
      setNotice(null);
      setErrorNotice(null);
      setErrorDebug(null);
      setNeedsConfirmHint(sentKind === 'confirm');
      return;
    }

    setSubmitting(true);
    setNotice(null);
    setErrorNotice(null);
    setErrorDebug(null);
    setNeedsConfirmHint(false);

    try {
      if (mode === 'forgot') {
        const result = await resetPassword(email);
        if (result.error) {
          showAuthFailure(result);
          return;
        }
        setSentKind('reset');
        setMode('sent');
        return;
      }

      if (mode === 'register') {
        const result = await signUp(email, password, name);
        if (result.error) {
          showAuthFailure(result);
          return;
        }
        if (result.needsEmailConfirm) {
          // Confirm email ON: stay on explicit verify screen (do not enter app).
          setSentKind('confirm');
          setMode('sent');
          setNeedsConfirmHint(true);
          setNotice(null);
          return;
        }
        goHome();
        return;
      }

      const result = await signIn(email, password);
      if (result.error) {
        showAuthFailure(result);
        if (result.needsEmailConfirm) {
          // Unconfirmed user: force the verify screen so copy can't be missed.
          setSentKind('confirm');
          setMode('sent');
          setNeedsConfirmHint(true);
        } else if (result.debug?.code === 'invalid_credentials') {
          // Password mismatch vs stored hash — point to existing forgot flow.
          setNotice('Şifreyi hatırlamıyorsan “Şifreni mi unuttun?” ile sıfırla.');
        }
        return;
      }
      goHome();
    } finally {
      setSubmitting(false);
    }
  };

  const handleSplashReveal = useCallback(() => {
    formProgress.value = withTiming(1, {
      duration: 480,
      easing: Easing.out(Easing.cubic),
    });
    wordmarkOpacity.value = withTiming(1, {
      duration: 360,
      easing: Easing.out(Easing.cubic),
    });
  }, [formProgress, wordmarkOpacity]);

  const handleSplashComplete = useCallback(() => {
    setSplashVisible(false);
    setOpeningSeen(true);
    setWordmarkReady(true);
    formProgress.value = 1;
    wordmarkOpacity.value = 1;
  }, [formProgress, wordmarkOpacity]);

  const replayOpening = () => {
    formProgress.value = 0;
    wordmarkOpacity.value = 0;
    setWordmarkReady(false);
    setShortReplay(openingSeen);
    setSplashKey((k) => k + 1);
    setSplashVisible(true);
  };

  const formStyle = useAnimatedStyle(() => ({
    opacity: formProgress.value,
    transform: [{ translateY: (1 - formProgress.value) * 18 }],
  }));

  const wordmarkStyle = useAnimatedStyle(() => ({
    opacity: wordmarkOpacity.value,
  }));

  return (
    <View style={styles.authRoot}>
      <View style={styles.authGlow} pointerEvents="none" />

      <SafeAreaView style={styles.authSafe} edges={['top', 'bottom']}>
        <KeyboardAvoidingView
          style={styles.authFlex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 8 : 0}
        >
          <ScrollView
            contentContainerStyle={styles.authScroll}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            <View style={styles.authPanel}>
              <Animated.View style={[styles.authHeader, wordmarkStyle]}>
                <View
                  ref={wordmarkRef}
                  style={styles.authWordmarkRow}
                  onLayout={() => {
                    wordmarkRef.current?.measureInWindow((x, y, width, height) => {
                      setDockTarget({ x, y, width, height });
                    });
                  }}
                >
                  <BrandIcon size={36} />
                  <Text style={styles.authWordmark}>GETHER</Text>
                </View>
                <Text style={styles.authBrandNote}>OYUN İKİ KİŞİLİK.</Text>
              </Animated.View>

              <Animated.View
                style={formStyle}
                pointerEvents={splashVisible && !wordmarkReady ? 'none' : 'auto'}
              >

              {showAuthSwitch ? (
                <View style={styles.authSwitch}>
                  <SwitchTab
                    label="Giriş yap"
                    active={mode === 'login'}
                    onPress={() => {
                      setMode('login');
                      setNotice(null);
                      setErrorNotice(null);
                      setErrorDebug(null);
                      setNeedsConfirmHint(false);
                    }}
                  />
                  <SwitchTab
                    label="Hesap oluştur"
                    active={mode === 'register'}
                    onPress={() => {
                      setMode('register');
                      setNotice(null);
                      setErrorNotice(null);
                      setErrorDebug(null);
                      setNeedsConfirmHint(false);
                    }}
                  />
                </View>
              ) : null}

              <View style={styles.authFormHeader}>
                <Text style={styles.authTitle}>{copy.title}</Text>
                <Text style={styles.authSubtitle}>{copy.subtitle}</Text>
              </View>

              {mode !== 'sent' ? (
                <View style={styles.authFields}>
                  {showName ? (
                    <>
                      <Text style={styles.authLabel}>Ad</Text>
                      <View
                        style={[
                          styles.authInputShell,
                          focusedField === 'name' && styles.authInputFocused,
                        ]}
                      >
                        <Ionicons
                          name="person-outline"
                          size={18}
                          color={
                            focusedField === 'name'
                              ? theme.colors.mint
                              : theme.colors.mutedStrong
                          }
                        />
                        <TextInput
                          value={name}
                          onChangeText={setName}
                          placeholder="Adın"
                          placeholderTextColor={theme.colors.mutedStrong}
                          autoCapitalize="words"
                          autoCorrect={false}
                          autoComplete="name"
                          textContentType="name"
                          returnKeyType="next"
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          style={styles.authInput}
                        />
                      </View>
                    </>
                  ) : null}

                  <Text style={styles.authLabel}>E-posta</Text>
                  <View
                    style={[
                      styles.authInputShell,
                      focusedField === 'email' && styles.authInputFocused,
                    ]}
                  >
                    <Ionicons
                      name="mail-outline"
                      size={18}
                      color={
                        focusedField === 'email'
                          ? theme.colors.mint
                          : theme.colors.mutedStrong
                      }
                    />
                    <TextInput
                      value={email}
                      onChangeText={setEmail}
                      placeholder="ornek@mail.com"
                      placeholderTextColor={theme.colors.mutedStrong}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                      autoComplete="email"
                      textContentType="emailAddress"
                      returnKeyType={showPasswordField ? 'next' : 'done'}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      style={styles.authInput}
                    />
                  </View>

                  {showPasswordField ? (
                    <>
                      <Text style={styles.authLabel}>Şifre</Text>
                      <View
                        style={[
                          styles.authInputShell,
                          focusedField === 'password' && styles.authInputFocused,
                        ]}
                      >
                        <Ionicons
                          name="lock-closed-outline"
                          size={18}
                          color={
                            focusedField === 'password'
                              ? theme.colors.mint
                              : theme.colors.mutedStrong
                          }
                        />
                        <TextInput
                          value={password}
                          onChangeText={setPassword}
                          placeholder="••••••••"
                          placeholderTextColor={theme.colors.mutedStrong}
                          secureTextEntry={!showPassword}
                          autoCapitalize="none"
                          autoCorrect={false}
                          autoComplete={
                            mode === 'login' ? 'password' : 'new-password'
                          }
                          textContentType={
                            mode === 'login' ? 'password' : 'newPassword'
                          }
                          returnKeyType="done"
                          onFocus={() => setFocusedField('password')}
                          onBlur={() => setFocusedField(null)}
                          style={styles.authInput}
                        />
                        <Pressable
                          onPress={() => setShowPassword((v) => !v)}
                          hitSlop={10}
                          accessibilityRole="button"
                          accessibilityLabel={
                            showPassword ? 'Şifreyi gizle' : 'Şifreyi göster'
                          }
                        >
                          <Ionicons
                            name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                            size={20}
                            color={theme.colors.muted}
                          />
                        </Pressable>
                      </View>
                    </>
                  ) : null}
                </View>
              ) : (
                <View style={styles.authSentCard}>
                  <Ionicons
                    name="mail-open-outline"
                    size={36}
                    color={theme.colors.mint}
                  />
                  <Text style={styles.authSentEmail}>{email.trim()}</Text>
                </View>
              )}

              {showForgotLink ? (
                <Pressable
                  onPress={() => {
                    setMode('forgot');
                    setNotice(null);
                    setErrorNotice(null);
                    setErrorDebug(null);
                  }}
                  hitSlop={8}
                  accessibilityRole="button"
                  accessibilityLabel="Şifreni mi unuttun?"
                  style={styles.authForgotWrap}
                >
                  <Text style={styles.authForgot}>Şifreni mi unuttun?</Text>
                </Pressable>
              ) : null}

              {mode === 'forgot' ? (
                <Pressable
                  onPress={() => {
                    setMode('login');
                    setNotice(null);
                    setErrorNotice(null);
                    setErrorDebug(null);
                  }}
                  hitSlop={8}
                  accessibilityRole="button"
                  accessibilityLabel="Girişe dön"
                  style={styles.authForgotWrap}
                >
                  <Text style={styles.authForgot}>Girişe dön</Text>
                </Pressable>
              ) : null}

              {showTerms ? (
                <Pressable
                  onPress={() => setAcceptedTerms((v) => !v)}
                  style={styles.authTermsRow}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: acceptedTerms }}
                  accessibilityLabel="Kullanım şartlarını kabul et"
                >
                  <View
                    style={[
                      styles.authCheckbox,
                      acceptedTerms && styles.authCheckboxOn,
                    ]}
                  >
                    {acceptedTerms ? (
                      <Ionicons
                        name="checkmark"
                        size={14}
                        color={theme.colors.background}
                      />
                    ) : null}
                  </View>
                  <Text style={styles.authTermsText}>
                    <Text
                      style={styles.authTermsLink}
                      onPress={() =>
                        flashNotice('Kullanım şartları yakında.')
                      }
                    >
                      Kullanım şartları
                    </Text>
                    {' ve '}
                    <Text
                      style={styles.authTermsLink}
                      onPress={() =>
                        flashNotice('Gizlilik politikası yakında.')
                      }
                    >
                      gizlilik politikası
                    </Text>
                    ’nı kabul ediyorum.
                  </Text>
                </Pressable>
              ) : null}

              <Pressable
                onPress={() => {
                  void handleSubmit();
                }}
                disabled={!canSubmit}
                style={({ pressed }) => [
                  styles.authCta,
                  !canSubmit && styles.authCtaDisabled,
                  pressed && canSubmit && styles.authCtaPressed,
                ]}
                accessibilityRole="button"
                accessibilityLabel={copy.cta}
              >
                {submitting ? (
                  <ActivityIndicator color={theme.colors.background} />
                ) : (
                  <Text style={styles.authCtaLabel}>{copy.cta}</Text>
                )}
              </Pressable>

              {errorNotice ? (
                <View
                  style={[styles.authNotice, styles.authNoticeError]}
                  accessibilityLiveRegion="polite"
                >
                  <Text style={[styles.authNoticeText, styles.authNoticeErrorText]}>
                    {errorNotice}
                  </Text>
                  {errorDebug ? (
                    <Text
                      style={styles.authDebugText}
                      selectable
                    >
                      {errorDebug}
                    </Text>
                  ) : null}
                </View>
              ) : null}

              {notice ? (
                <View style={styles.authNotice} accessibilityLiveRegion="polite">
                  <Text style={styles.authNoticeText}>{notice}</Text>
                </View>
              ) : null}

              {showResendConfirm ? (
                <Pressable
                  onPress={() => {
                    void handleResendConfirm();
                  }}
                  disabled={submitting || !email.trim()}
                  style={({ pressed }) => [
                    styles.authResend,
                    (submitting || !email.trim()) && styles.authResendDisabled,
                    pressed &&
                      !submitting &&
                      !!email.trim() &&
                      styles.authResendPressed,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Doğrulama mailini yeniden gönder"
                >
                  <Text style={styles.authResendLabel}>
                    Doğrulama mailini yeniden gönder
                  </Text>
                </Pressable>
              ) : null}

              {showSocial ? (
                <>
                  <View style={styles.authDivider}>
                    <View style={styles.authDividerLine} />
                    <Text style={styles.authDividerText}>VEYA</Text>
                    <View style={styles.authDividerLine} />
                  </View>

                  <View style={styles.authSocialRow}>
                    <SocialButton
                      label="Google"
                      icon="logo-google"
                      disabled
                      onPress={() =>
                        flashNotice('Google ile giriş yakında.')
                      }
                    />
                    <SocialButton
                      label="Apple"
                      icon="logo-apple"
                      disabled
                      onPress={() =>
                        flashNotice('Apple ile giriş yakında.')
                      }
                    />
                  </View>
                </>
              ) : null}

              {showGuest ? (
                <Pressable
                  onPress={handleGuest}
                  style={({ pressed }) => [
                    styles.authGuest,
                    pressed && styles.authGuestPressed,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Üye olmadan keşfet"
                >
                  <Text style={styles.authGuestLabel}>Üye olmadan keşfet</Text>
                </Pressable>
              ) : null}

              <Text style={styles.authFooter}>2GETHER · İki kişilik oyun</Text>
              <Text style={styles.authBuildMark}>auth-debug · raw API satırı açık</Text>

              {!splashVisible ? (
                <Pressable
                  onPress={replayOpening}
                  style={({ pressed }) => [
                    styles.authReplay,
                    pressed && styles.authReplayPressed,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Açılışı yeniden izle"
                >
                  <Text style={styles.authReplayLabel}>Açılışı yeniden izle</Text>
                </Pressable>
              ) : null}
              </Animated.View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>

      {splashVisible ? (
        <SplashScreen
          key={splashKey}
          short={shortReplay}
          dockTarget={dockTarget}
          onReveal={handleSplashReveal}
          onComplete={handleSplashComplete}
        />
      ) : null}
    </View>
  );
}

function SwitchTab({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.authSwitchTab, active && styles.authSwitchTabActive]}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      accessibilityLabel={label}
    >
      <Text
        style={[
          styles.authSwitchLabel,
          active && styles.authSwitchLabelActive,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function SocialButton({
  label,
  icon,
  onPress,
  disabled,
}: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.authSocialBtn,
        disabled && styles.authSocialBtnDisabled,
        pressed && !disabled && styles.authSocialBtnPressed,
      ]}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      accessibilityLabel={
        disabled
          ? `${label} ile giriş yakında`
          : `${label} ile devam et`
      }
    >
      <Ionicons
        name={icon}
        size={18}
        color={disabled ? theme.colors.mutedStrong : theme.colors.text}
      />
      <Text
        style={[
          styles.authSocialLabel,
          disabled && styles.authSocialLabelDisabled,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  authRoot: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  authGlow: {
    position: 'absolute',
    top: -80,
    left: -40,
    width: 280,
    height: 280,
    borderRadius: 280,
    backgroundColor: theme.colors.glow,
  },
  authSafe: {
    flex: 1,
  },
  authFlex: {
    flex: 1,
  },
  authScroll: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 32,
  },
  authPanel: {
    flexGrow: 1,
    maxWidth: 440,
    width: '100%',
    alignSelf: 'center',
  },
  authHeader: {
    gap: 6,
    marginBottom: 28,
  },
  authWordmarkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  authWordmark: {
    color: theme.colors.text,
    fontFamily: theme.fonts.displayBlack,
    fontSize: 42,
    letterSpacing: 1.5,
    lineHeight: 44,
  },
  authBrandNote: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 11,
    letterSpacing: 2.4,
  },
  authSwitch: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
    backgroundColor: theme.colors.surfaceSoft,
    borderRadius: theme.radius.md,
    padding: 4,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  authSwitchTab: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: theme.radius.sm,
    alignItems: 'center',
  },
  authSwitchTabActive: {
    backgroundColor: 'rgba(195, 241, 128, 0.14)',
  },
  authSwitchLabel: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 14,
  },
  authSwitchLabelActive: {
    color: theme.colors.mint,
  },
  authFormHeader: {
    gap: 8,
    marginBottom: 22,
  },
  authTitle: {
    color: theme.colors.text,
    fontFamily: theme.fonts.display,
    fontSize: 34,
    letterSpacing: 0.4,
  },
  authSubtitle: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
    fontSize: 15,
    lineHeight: 22,
  },
  authFields: {
    gap: 8,
  },
  authLabel: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 13,
    marginTop: 6,
  },
  authInputShell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: theme.colors.surfaceSoft,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 14 : 10,
  },
  authInputFocused: {
    borderColor: theme.colors.borderFocus,
    backgroundColor: 'rgba(195, 241, 128, 0.05)',
  },
  authInput: {
    flex: 1,
    color: theme.colors.text,
    fontFamily: theme.fonts.body,
    fontSize: 16,
    paddingVertical: 0,
  },
  authForgotWrap: {
    alignSelf: 'flex-end',
    marginTop: 12,
  },
  authForgot: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 13,
  },
  authTermsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginTop: 18,
  },
  authCheckbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surfaceSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  authCheckboxOn: {
    backgroundColor: theme.colors.mint,
    borderColor: theme.colors.mint,
  },
  authTermsText: {
    flex: 1,
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
    fontSize: 13,
    lineHeight: 20,
  },
  authTermsLink: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodySemiBold,
  },
  authCta: {
    marginTop: 24,
    backgroundColor: theme.colors.mint,
    borderRadius: theme.radius.md,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  authCtaPressed: {
    backgroundColor: theme.colors.mintPressed,
  },
  authCtaDisabled: {
    opacity: 0.4,
  },
  authCtaLabel: {
    color: theme.colors.background,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 16,
    letterSpacing: 0.4,
  },
  authNotice: {
    marginTop: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: theme.radius.sm,
    backgroundColor: 'rgba(195, 241, 128, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(195, 241, 128, 0.25)',
  },
  authNoticeText: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 13,
    textAlign: 'center',
  },
  authNoticeError: {
    backgroundColor: 'rgba(220, 80, 80, 0.12)',
    borderColor: 'rgba(220, 80, 80, 0.35)',
  },
  authNoticeErrorText: {
    color: '#f0a0a0',
  },
  authDebugText: {
    marginTop: 8,
    color: 'rgba(240, 160, 160, 0.85)',
    fontFamily: theme.fonts.body,
    fontSize: 11,
    lineHeight: 15,
    textAlign: 'center',
  },
  authResend: {
    marginTop: 14,
    alignItems: 'center',
    paddingVertical: 10,
  },
  authResendPressed: {
    opacity: 0.7,
  },
  authResendDisabled: {
    opacity: 0.4,
  },
  authResendLabel: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 14,
    textDecorationLine: 'underline',
    textDecorationColor: 'rgba(195, 241, 128, 0.45)',
  },
  authDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 28,
    marginBottom: 16,
  },
  authDividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.colors.border,
  },
  authDividerText: {
    color: theme.colors.mutedStrong,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 11,
    letterSpacing: 1.2,
  },
  authSocialRow: {
    flexDirection: 'row',
    gap: 10,
  },
  authSocialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.backgroundAlt,
  },
  authSocialBtnPressed: {
    opacity: 0.75,
  },
  authSocialBtnDisabled: {
    opacity: 0.45,
  },
  authSocialLabel: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 14,
  },
  authSocialLabelDisabled: {
    color: theme.colors.mutedStrong,
  },
  authGuest: {
    marginTop: 20,
    alignItems: 'center',
    paddingVertical: 12,
  },
  authGuestPressed: {
    opacity: 0.7,
  },
  authGuestLabel: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 15,
    textDecorationLine: 'underline',
    textDecorationColor: 'rgba(255,255,255,0.35)',
  },
  authFooter: {
    marginTop: 22,
    textAlign: 'center',
    color: theme.colors.mutedStrong,
    fontFamily: theme.fonts.body,
    fontSize: 11,
    letterSpacing: 0.6,
  },
  authBuildMark: {
    marginTop: 6,
    textAlign: 'center',
    color: theme.colors.mutedStrong,
    fontFamily: theme.fonts.body,
    fontSize: 10,
    letterSpacing: 0.3,
    opacity: 0.75,
  },
  authReplay: {
    marginTop: 18,
    alignItems: 'center',
    paddingVertical: 10,
  },
  authReplayPressed: {
    opacity: 0.7,
  },
  authReplayLabel: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 13,
    letterSpacing: 0.2,
    textDecorationLine: 'underline',
    textDecorationColor: 'rgba(255,255,255,0.28)',
  },
  authSentCard: {
    alignItems: 'center',
    gap: 12,
    paddingVertical: 28,
    paddingHorizontal: 16,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surfaceSoft,
  },
  authSentEmail: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 15,
  },
});
