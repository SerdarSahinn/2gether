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

type AuthMode = 'login' | 'register' | 'forgot';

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
};

export default function LoginScreen() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const copy = MODE_COPY[mode];
  const showPassword = mode !== 'forgot';
  const showConfirm = mode === 'register';

  const canSubmit = useMemo(() => {
    if (!email.trim()) return false;
    if (mode === 'forgot') return true;
    if (!password) return false;
    if (mode === 'register' && password !== confirmPassword) return false;
    return true;
  }, [confirmPassword, email, mode, password]);

  const handleSubmit = () => {
    if (!canSubmit) return;
    // UI-only: gerçek auth sonra. Şimdilik home'a dön.
    router.replace('/');
  };

  return (
    <View style={styles.root}>
      <View style={styles.atmosphereTop} pointerEvents="none" />
      <View style={styles.atmosphereBottom} pointerEvents="none" />

      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 8 : 0}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            <View style={styles.brandBlock}>
              <Text style={styles.brand}>2GETHER</Text>
              <Text style={styles.brandTag}>İki kişi. Aynı oda. Kapış.</Text>
            </View>

            <View style={styles.modeRow}>
              <ModeTab
                label="Giriş"
                active={mode === 'login'}
                onPress={() => setMode('login')}
              />
              <ModeTab
                label="Kayıt"
                active={mode === 'register'}
                onPress={() => setMode('register')}
              />
            </View>

            <View style={styles.formHeader}>
              <Text style={styles.formTitle}>{copy.title}</Text>
              <Text style={styles.formSubtitle}>{copy.subtitle}</Text>
            </View>

            <View style={styles.fields}>
              <FieldLabel>E-posta</FieldLabel>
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
                returnKeyType={showPassword ? 'next' : 'done'}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                style={[
                  styles.input,
                  focusedField === 'email' && styles.inputFocused,
                ]}
              />

              {showPassword ? (
                <>
                  <FieldLabel>Şifre</FieldLabel>
                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="••••••••"
                    placeholderTextColor={theme.colors.mutedStrong}
                    secureTextEntry
                    autoCapitalize="none"
                    autoCorrect={false}
                    autoComplete={mode === 'login' ? 'password' : 'new-password'}
                    textContentType={
                      mode === 'login' ? 'password' : 'newPassword'
                    }
                    returnKeyType={showConfirm ? 'next' : 'done'}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                    style={[
                      styles.input,
                      focusedField === 'password' && styles.inputFocused,
                    ]}
                  />
                </>
              ) : null}

              {showConfirm ? (
                <>
                  <FieldLabel>Şifre tekrar</FieldLabel>
                  <TextInput
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    placeholder="••••••••"
                    placeholderTextColor={theme.colors.mutedStrong}
                    secureTextEntry
                    autoCapitalize="none"
                    autoCorrect={false}
                    autoComplete="new-password"
                    textContentType="newPassword"
                    returnKeyType="done"
                    onFocus={() => setFocusedField('confirm')}
                    onBlur={() => setFocusedField(null)}
                    style={[
                      styles.input,
                      focusedField === 'confirm' && styles.inputFocused,
                    ]}
                  />
                </>
              ) : null}
            </View>

            {mode === 'login' ? (
              <Pressable
                onPress={() => setMode('forgot')}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="Şifremi unuttum"
              >
                <Text style={styles.forgotLink}>Şifremi unuttum</Text>
              </Pressable>
            ) : null}

            {mode === 'forgot' ? (
              <Pressable
                onPress={() => setMode('login')}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="Girişe dön"
              >
                <Text style={styles.forgotLink}>Girişe dön</Text>
              </Pressable>
            ) : null}

            <Pressable
              onPress={handleSubmit}
              disabled={!canSubmit}
              style={({ pressed }) => [
                styles.cta,
                !canSubmit && styles.ctaDisabled,
                pressed && canSubmit && styles.ctaPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel={copy.cta}
            >
              <Text style={styles.ctaLabel}>{copy.cta}</Text>
            </Pressable>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

function ModeTab({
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
      style={[styles.modeTab, active && styles.modeTabActive]}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      accessibilityLabel={label}
    >
      <Text style={[styles.modeTabLabel, active && styles.modeTabLabelActive]}>
        {label}
      </Text>
    </Pressable>
  );
}

function FieldLabel({ children }: { children: string }) {
  return <Text style={styles.fieldLabel}>{children}</Text>;
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  atmosphereTop: {
    position: 'absolute',
    top: -80,
    left: -40,
    width: 280,
    height: 280,
    borderRadius: 280,
    backgroundColor: theme.colors.glow,
  },
  atmosphereBottom: {
    position: 'absolute',
    right: -60,
    bottom: 40,
    width: 220,
    height: 220,
    borderRadius: 220,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
  },
  safe: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 28,
    paddingBottom: 36,
    justifyContent: 'center',
  },
  brandBlock: {
    marginBottom: 36,
    gap: 10,
  },
  brand: {
    color: theme.colors.text,
    fontFamily: theme.fonts.displayBlack,
    fontSize: 56,
    letterSpacing: 3,
    lineHeight: 58,
  },
  brandTag: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 16,
    lineHeight: 22,
  },
  modeRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 28,
  },
  modeTab: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  modeTabActive: {
    borderBottomColor: theme.colors.mint,
  },
  modeTabLabel: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 15,
    letterSpacing: 0.3,
  },
  modeTabLabelActive: {
    color: theme.colors.text,
  },
  formHeader: {
    gap: 8,
    marginBottom: 24,
  },
  formTitle: {
    color: theme.colors.text,
    fontFamily: theme.fonts.display,
    fontSize: 34,
    letterSpacing: 0.5,
  },
  formSubtitle: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
    fontSize: 15,
    lineHeight: 22,
  },
  fields: {
    gap: 8,
  },
  fieldLabel: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 13,
    marginTop: 8,
  },
  input: {
    backgroundColor: theme.colors.surfaceSoft,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    color: theme.colors.text,
    fontFamily: theme.fonts.body,
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === 'ios' ? 16 : 14,
  },
  inputFocused: {
    borderColor: theme.colors.borderFocus,
    backgroundColor: 'rgba(195, 241, 128, 0.05)',
  },
  forgotLink: {
    alignSelf: 'flex-start',
    marginTop: 16,
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 14,
  },
  cta: {
    marginTop: 28,
    backgroundColor: theme.colors.mint,
    borderRadius: theme.radius.md,
    paddingVertical: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaPressed: {
    backgroundColor: theme.colors.mintPressed,
  },
  ctaDisabled: {
    opacity: 0.4,
  },
  ctaLabel: {
    color: theme.colors.background,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 16,
    letterSpacing: 0.4,
  },
});
