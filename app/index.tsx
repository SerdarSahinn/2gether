import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../constants/theme';

export default function SplashScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.atmosphere} pointerEvents="none" />
      <View style={styles.container}>
        <View style={styles.hero}>
          <View style={styles.wordmarkRow}>
            <Text style={styles.brandMint}>2</Text>
            <Text style={styles.brand}>GETHER</Text>
          </View>
          <Text style={styles.subtitle}>İki kişi, aynı oda, kapışma zamanı.</Text>
        </View>

        <Pressable
          onPress={() => router.push('/(auth)/login')}
          style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}
          accessibilityRole="button"
          accessibilityLabel="Devam"
        >
          <Text style={styles.ctaLabel}>Devam</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  atmosphere: {
    position: 'absolute',
    top: -60,
    right: -40,
    width: 240,
    height: 240,
    borderRadius: 240,
    backgroundColor: theme.colors.glow,
  },
  container: {
    flex: 1,
    paddingHorizontal: 28,
    paddingVertical: 48,
    justifyContent: 'space-between',
  },
  hero: {
    flex: 1,
    justifyContent: 'center',
    gap: 16,
  },
  wordmarkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  brandMint: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.displayBlack,
    fontSize: 56,
    letterSpacing: 2,
    lineHeight: 58,
  },
  brand: {
    color: theme.colors.text,
    fontFamily: theme.fonts.displayBlack,
    fontSize: 56,
    letterSpacing: 2,
    lineHeight: 58,
  },
  subtitle: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
    fontSize: 18,
    lineHeight: 26,
    maxWidth: 280,
  },
  cta: {
    backgroundColor: theme.colors.mint,
    borderRadius: theme.radius.md,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaPressed: {
    backgroundColor: theme.colors.mintPressed,
  },
  ctaLabel: {
    color: theme.colors.background,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 17,
    letterSpacing: 0.5,
  },
});
