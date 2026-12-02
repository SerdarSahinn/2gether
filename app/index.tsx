import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../constants/theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.atmosphere} pointerEvents="none" />
      <View style={styles.container}>
        <View style={styles.hero}>
          <View style={styles.wordmarkRow}>
            <Text style={styles.brandLime}>2</Text>
            <Text style={styles.brand}>GETHER</Text>
          </View>
          <Text style={styles.subtitle}>İki kişi, aynı oda, kapışma zamanı.</Text>
        </View>

        <Pressable
          onPress={() => router.push('/(auth)/login')}
          style={({ pressed }) => [styles.ctaShadow, pressed && styles.ctaPressed]}
          accessibilityRole="button"
          accessibilityLabel="Devam"
        >
          <View style={styles.ctaFace}>
            <Text style={styles.ctaLabel}>Devam</Text>
          </View>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: theme.colors.backgroundDeep,
  },
  atmosphere: {
    position: 'absolute',
    top: -40,
    alignSelf: 'center',
    left: '15%',
    width: '70%',
    height: 280,
    borderRadius: 280,
    backgroundColor: theme.colors.radialGlow,
    opacity: 0.45,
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
  brandLime: {
    color: theme.colors.lime,
    fontFamily: theme.fonts.displayItalic,
    fontSize: 56,
    letterSpacing: 2,
    lineHeight: 58,
  },
  brand: {
    color: theme.colors.text,
    fontFamily: theme.fonts.displayItalic,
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
  ctaShadow: {
    backgroundColor: theme.colors.hardShadow,
    borderRadius: theme.radius.md,
    transform: [{ translateX: 3 }, { translateY: 3 }],
  },
  ctaFace: {
    backgroundColor: theme.colors.lime,
    borderRadius: theme.radius.md,
    paddingVertical: 16,
    paddingHorizontal: 24,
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
    fontSize: 17,
    letterSpacing: 0.5,
  },
});
