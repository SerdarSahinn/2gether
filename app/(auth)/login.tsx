import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../../constants/theme';

type AuthMode = 'login' | 'register' | 'forgot' | 'sent';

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
    subtitle: 'E-postana sıfırlama bağlantısı göndeririz.',
    cta: 'Bağlantı gönder',
  },
  sent: {
    title: 'Bağlantı gönderildi',
    subtitle: 'Gelen kutunu kontrol et. Spam klasörüne de bak.',
    cta: 'Girişe dön',
  },
};

export default function LoginScreen() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const copy = MODE_COPY[mode];
  const showAuthSwitch = mode === 'login' || mode === 'register';
  const showName = mode === 'register';
  const showPasswordField = mode === 'login' || mode === 'register';
  const showForgotLink = mode === 'login';
  const showTerms = mode === 'register';
  const showSocial = showAuthSwitch;
  const showGuest = showAuthSwitch;

  const flashNotice = (message: string) => {
    setNotice(message);
  };

  const canSubmit = useMemo(() => {
    if (mode === 'sent') return true;
    if (!email.trim()) return false;
    if (mode === 'forgot') return true;
    if (!password) return false;
    if (mode === 'register') {
      if (!name.trim()) return false;
      if (!acceptedTerms) return false;
    }
    return true;
  }, [acceptedTerms, email, mode, name, password]);

  const goHome = () => {
    router.replace('/home');
  };

  const handleSubmit = () => {
    if (!canSubmit) return;

    if (mode === 'forgot') {
      setMode('sent');
      setNotice(null);
      return;
    }

    if (mode === 'sent') {
      setMode('login');
      setNotice(null);
      return;
    }

    goHome();
  };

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
              <View style={styles.authHeader}>
                <View style={styles.authWordmarkRow}>
                  <Text style={styles.authWordmarkMint}>2</Text>
                  <Text style={styles.authWordmark}>GETHER</Text>
                </View>
                <Text style={styles.authBrandNote}>OYUN İKİ KİŞİLİK.</Text>
              </View>

              {showAuthSwitch ? (
                <View style={styles.authSwitch}>
                  <SwitchTab
                    label="Giriş yap"
                    active={mode === 'login'}
                    onPress={() => {
                      setMode('login');
                      setNotice(null);
                    }}
                  />
                  <SwitchTab
                    label="Hesap oluştur"
                    active={mode === 'register'}
                    onPress={() => {
                      setMode('register');
                      setNotice(null);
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
                onPress={handleSubmit}
                disabled={!canSubmit}
                style={({ pressed }) => [
                  styles.authCta,
                  !canSubmit && styles.authCtaDisabled,
                  pressed && canSubmit && styles.authCtaPressed,
                ]}
                accessibilityRole="button"
                accessibilityLabel={copy.cta}
              >
                <Text style={styles.authCtaLabel}>{copy.cta}</Text>
              </Pressable>

              {notice ? (
                <View style={styles.authNotice} accessibilityLiveRegion="polite">
                  <Text style={styles.authNoticeText}>{notice}</Text>
                </View>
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
                      onPress={() =>
                        flashNotice('Google ile giriş yakında.')
                      }
                    />
                    <SocialButton
                      label="Apple"
                      icon="logo-apple"
                      onPress={() =>
                        flashNotice('Apple ile giriş yakında.')
                      }
                    />
                  </View>
                </>
              ) : null}

              {showGuest ? (
                <Pressable
                  onPress={goHome}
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

              <Text style={styles.authDemoNote}>
                Demo UI — gerçek auth / OAuth henüz yok.
              </Text>
              <Text style={styles.authFooter}>2GETHER · İki kişilik oyun</Text>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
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
}: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.authSocialBtn,
        pressed && styles.authSocialBtnPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${label} ile devam et`}
    >
      <Ionicons name={icon} size={18} color={theme.colors.text} />
      <Text style={styles.authSocialLabel}>{label}</Text>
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
    alignItems: 'flex-start',
  },
  authWordmarkMint: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.displayBlack,
    fontSize: 42,
    letterSpacing: 1.5,
    lineHeight: 44,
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
  authSocialLabel: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 14,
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
  authDemoNote: {
    marginTop: 22,
    textAlign: 'center',
    color: theme.colors.mutedStrong,
    fontFamily: theme.fonts.body,
    fontSize: 12,
    lineHeight: 18,
  },
  authFooter: {
    marginTop: 10,
    textAlign: 'center',
    color: theme.colors.mutedStrong,
    fontFamily: theme.fonts.body,
    fontSize: 11,
    letterSpacing: 0.6,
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
