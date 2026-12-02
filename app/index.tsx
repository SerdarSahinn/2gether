import { Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '../constants/theme';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.brand}>2GETHER</Text>
        <Text style={styles.subtitle}>İki kişi, aynı oda, kapışma zamanı.</Text>
      </View>

      <Pressable
        style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}
        accessibilityRole="button"
        accessibilityLabel="Devam"
      >
        <Text style={styles.ctaLabel}>Devam</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingHorizontal: 28,
    paddingVertical: 48,
    justifyContent: 'space-between',
  },
  hero: {
    flex: 1,
    justifyContent: 'center',
    gap: 16,
  },
  brand: {
    color: theme.colors.text,
    fontSize: 48,
    fontWeight: '800',
    letterSpacing: 2,
  },
  subtitle: {
    color: theme.colors.muted,
    fontSize: 18,
    lineHeight: 26,
    maxWidth: 280,
  },
  cta: {
    backgroundColor: theme.colors.mint,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaPressed: {
    opacity: 0.85,
  },
  ctaLabel: {
    color: theme.colors.background,
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
