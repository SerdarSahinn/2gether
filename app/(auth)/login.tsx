import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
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
import Svg, { Circle, Ellipse, Path } from 'react-native-svg';
import { theme } from '../../constants/theme';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<'email' | 'password' | null>(
    null,
  );
  const [notice, setNotice] = useState<string | null>(null);

  const flashNotice = (message: string) => {
    setNotice(message);
  };

  const handleSubmit = () => {
    if (!email.trim() || !password) {
      flashNotice('E-posta ve şifre gerekli.');
      return;
    }
    flashNotice('Giriş yakında — şimdilik UI.');
  };

  return (
    <View style={styles.root}>
      <RadialBackground />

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
            <View style={styles.header}>
              <View style={styles.wordmarkRow}>
                <Text style={styles.wordmarkLime}>2</Text>
                <Text style={styles.wordmarkRest}>GETHER</Text>
                <Text style={styles.wordmarkMark}>®</Text>
              </View>
              <Text style={styles.brandNote}>OYUN İKİ KİŞİLİK.</Text>
            </View>

            <View style={styles.intro}>
              <Text style={styles.eyebrow}>HAZIRSAN BAŞLA</Text>
              <Text style={styles.headline}>
                Sen, ben.{'\n'}Bir de rekabet.
              </Text>
              <Text style={styles.lede}>
                Hesabınla gir. Rakibini seç. Düdüğü çal.
              </Text>
            </View>

            <MatchArtwork />

            <View style={styles.fields}>
              <Text style={styles.fieldLabel}>E-posta</Text>
              <View
                style={[
                  styles.inputShell,
                  focusedField === 'email' && styles.inputShellFocused,
                ]}
              >
                <Ionicons
                  name="mail-outline"
                  size={18}
                  color={
                    focusedField === 'email'
                      ? theme.colors.lime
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
                  returnKeyType="next"
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  style={styles.input}
                />
              </View>

              <Text style={styles.fieldLabel}>Şifre</Text>
              <View
                style={[
                  styles.inputShell,
                  focusedField === 'password' && styles.inputShellFocused,
                ]}
              >
                <Ionicons
                  name="lock-closed-outline"
                  size={18}
                  color={
                    focusedField === 'password'
                      ? theme.colors.lime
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
                  autoComplete="password"
                  textContentType="password"
                  returnKeyType="done"
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  style={styles.input}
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

              <Pressable
                onPress={() => flashNotice('Şifre sıfırlama yakında.')}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="Şifreni mi unuttun?"
                style={styles.forgotWrap}
              >
                <Text style={styles.forgotLink}>Şifreni mi unuttun?</Text>
              </Pressable>
            </View>

            <Pressable
              onPress={handleSubmit}
              style={({ pressed }) => [
                styles.ctaShadow,
                pressed && styles.ctaPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Oyuna katıl"
            >
              <View style={styles.ctaFace}>
                <Text style={styles.ctaLabel}>Oyuna katıl</Text>
              </View>
            </Pressable>

            {notice ? (
              <View style={styles.notice} accessibilityLiveRegion="polite">
                <Text style={styles.noticeText}>{notice}</Text>
              </View>
            ) : null}

            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>veya</Text>
              <View style={styles.dividerLine} />
            </View>

            <View style={styles.socialRow}>
              <SocialButton
                label="Google"
                icon="logo-google"
                onPress={() => flashNotice('Google ile giriş yakında.')}
              />
              <SocialButton
                label="Apple"
                icon="logo-apple"
                onPress={() => flashNotice('Apple ile giriş yakında.')}
              />
            </View>

            <Pressable
              onPress={() => flashNotice('Kayıt ekranı yakında.')}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Aramıza katıl"
              style={styles.registerWrap}
            >
              <Text style={styles.registerText}>
                Hesabın yok mu?{' '}
                <Text style={styles.registerAccent}>Aramıza katıl</Text>
              </Text>
            </Pressable>

            <Text style={styles.footer}>2GETHER · İki kişilik oyun</Text>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

function RadialBackground() {
  return (
    <View style={styles.radialRoot} pointerEvents="none">
      <View style={styles.radialDeep} />
      <View style={styles.radialMid} />
      <View style={styles.radialGlow} />
    </View>
  );
}

function MatchArtwork() {
  const float = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: 1,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [float]);

  const translateY = float.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -8],
  });

  return (
    <View style={styles.matchBlock}>
      <View style={styles.matchRow}>
        <View style={[styles.playerChip, styles.playerChipLime]}>
          <Text style={styles.playerChipLabelLime}>SEN</Text>
        </View>
        <Text style={styles.vsLabel}>VS</Text>
        <View style={[styles.playerChip, styles.playerChipCoral]}>
          <Text style={styles.playerChipLabelCoral}>RAKİBİN</Text>
        </View>
      </View>

      <Animated.View
        style={[styles.ballWrap, { transform: [{ translateY }] }]}
      >
        <FootballSvg />
      </Animated.View>

      <Text style={styles.matchCaption}>İLK DÜDÜK: FUTBOL</Text>
    </View>
  );
}

function FootballSvg() {
  return (
    <Svg width={72} height={72} viewBox="0 0 72 72">
      <Circle cx={36} cy={36} r={34} fill={theme.colors.text} />
      <Circle
        cx={36}
        cy={36}
        r={34}
        fill="none"
        stroke={theme.colors.ink}
        strokeWidth={2}
      />
      <Path
        d="M36 18 L46 26 L42 38 L30 38 L26 26 Z"
        fill={theme.colors.ink}
      />
      <Path
        d="M26 26 L18 30 L22 42 L30 38 Z"
        fill={theme.colors.ink}
        opacity={0.85}
      />
      <Path
        d="M46 26 L54 30 L50 42 L42 38 Z"
        fill={theme.colors.ink}
        opacity={0.85}
      />
      <Path
        d="M30 38 L22 42 L28 54 L36 48 L42 38 Z"
        fill={theme.colors.ink}
        opacity={0.7}
      />
      <Path
        d="M42 38 L50 42 L44 54 L36 48 Z"
        fill={theme.colors.ink}
        opacity={0.7}
      />
      <Ellipse cx={36} cy={58} rx={10} ry={3} fill={theme.colors.ink} opacity={0.15} />
    </Svg>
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
        styles.socialBtn,
        pressed && styles.socialBtnPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${label} ile devam et`}
    >
      <Ionicons name={icon} size={18} color={theme.colors.text} />
      <Text style={styles.socialLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.backgroundDeep,
  },
  radialRoot: {
    ...StyleSheet.absoluteFill,
    overflow: 'hidden',
  },
  radialDeep: {
    ...StyleSheet.absoluteFill,
    backgroundColor: theme.colors.backgroundDeep,
  },
  radialMid: {
    position: 'absolute',
    top: '18%',
    left: '10%',
    width: '80%',
    height: '55%',
    borderRadius: 999,
    backgroundColor: theme.colors.backgroundMid,
    opacity: 0.9,
  },
  radialGlow: {
    position: 'absolute',
    top: '8%',
    alignSelf: 'center',
    left: '20%',
    width: '60%',
    height: '40%',
    borderRadius: 999,
    backgroundColor: theme.colors.radialGlow,
    opacity: 0.55,
  },
  safe: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 28,
  },
  header: {
    gap: 6,
    marginBottom: 28,
  },
  wordmarkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  wordmarkLime: {
    color: theme.colors.lime,
    fontFamily: theme.fonts.displayItalic,
    fontSize: 42,
    letterSpacing: 1,
    lineHeight: 44,
  },
  wordmarkRest: {
    color: theme.colors.text,
    fontFamily: theme.fonts.displayItalic,
    fontSize: 42,
    letterSpacing: 1,
    lineHeight: 44,
  },
  wordmarkMark: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 12,
    marginTop: 6,
    marginLeft: 2,
  },
  brandNote: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 11,
    letterSpacing: 2.4,
  },
  intro: {
    gap: 10,
    marginBottom: 22,
  },
  eyebrow: {
    color: theme.colors.lime,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 11,
    letterSpacing: 2.2,
  },
  headline: {
    color: theme.colors.text,
    fontFamily: theme.fonts.displayItalic,
    fontSize: 40,
    lineHeight: 42,
    letterSpacing: 0.2,
  },
  lede: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
    fontSize: 15,
    lineHeight: 22,
    maxWidth: 300,
  },
  matchBlock: {
    alignItems: 'center',
    gap: 14,
    marginBottom: 28,
    paddingVertical: 8,
  },
  matchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  playerChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1.5,
  },
  playerChipLime: {
    borderColor: theme.colors.lime,
    backgroundColor: 'rgba(213, 251, 117, 0.08)',
  },
  playerChipCoral: {
    borderColor: theme.colors.coral,
    backgroundColor: 'rgba(255, 137, 119, 0.08)',
  },
  playerChipLabelLime: {
    color: theme.colors.lime,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 12,
    letterSpacing: 1.6,
  },
  playerChipLabelCoral: {
    color: theme.colors.coral,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 12,
    letterSpacing: 1.6,
  },
  vsLabel: {
    color: theme.colors.text,
    fontFamily: theme.fonts.displayBlack,
    fontSize: 18,
    letterSpacing: 1,
  },
  ballWrap: {
    marginTop: 4,
  },
  matchCaption: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 11,
    letterSpacing: 2,
  },
  fields: {
    gap: 8,
  },
  fieldLabel: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 13,
    marginTop: 6,
  },
  inputShell: {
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
  inputShellFocused: {
    borderColor: theme.colors.borderFocus,
    backgroundColor: 'rgba(213, 251, 117, 0.05)',
  },
  input: {
    flex: 1,
    color: theme.colors.text,
    fontFamily: theme.fonts.body,
    fontSize: 16,
    paddingVertical: 0,
  },
  forgotWrap: {
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  forgotLink: {
    color: theme.colors.lime,
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 13,
  },
  ctaShadow: {
    marginTop: 24,
    backgroundColor: theme.colors.hardShadow,
    borderRadius: theme.radius.md,
    transform: [{ translateX: 3 }, { translateY: 3 }],
  },
  ctaFace: {
    backgroundColor: theme.colors.lime,
    borderRadius: theme.radius.md,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ translateX: -3 }, { translateY: -3 }],
  },
  ctaPressed: {
    transform: [{ translateX: 1 }, { translateY: 1 }],
  },
  ctaLabel: {
    color: theme.colors.ink,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 16,
    letterSpacing: 0.4,
  },
  notice: {
    marginTop: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: theme.radius.sm,
    backgroundColor: 'rgba(213, 251, 117, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(213, 251, 117, 0.25)',
  },
  noticeText: {
    color: theme.colors.lime,
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 13,
    textAlign: 'center',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 28,
    marginBottom: 16,
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.colors.border,
  },
  dividerText: {
    color: theme.colors.mutedStrong,
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 12,
    letterSpacing: 0.4,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 10,
  },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surfaceSoft,
  },
  socialBtnPressed: {
    opacity: 0.75,
  },
  socialLabel: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 14,
  },
  registerWrap: {
    marginTop: 24,
    alignItems: 'center',
  },
  registerText: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
    fontSize: 14,
  },
  registerAccent: {
    color: theme.colors.lime,
    fontFamily: theme.fonts.bodySemiBold,
  },
  footer: {
    marginTop: 28,
    textAlign: 'center',
    color: theme.colors.mutedStrong,
    fontFamily: theme.fonts.body,
    fontSize: 11,
    letterSpacing: 0.6,
  },
});
