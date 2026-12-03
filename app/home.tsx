import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../constants/theme';

/** Minimal post-auth landing — full app shell comes later. */
export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.glow} pointerEvents="none" />
      <View style={styles.container}>
        <View style={styles.hero}>
          <View style={styles.wordmarkRow}>
            <Text style={styles.brandMint}>2</Text>
            <Text style={styles.brand}>GETHER</Text>
          </View>
          <Text style={styles.title}>Hoş geldin</Text>
          <Text style={styles.subtitle}>
            Ana kabuk (home / auction / friends) bir sonraki adımda gelecek.
          </Text>
        </View>

        <Pressable
          onPress={() => router.replace('/')}
          style={({ pressed }) => [styles.link, pressed && styles.linkPressed]}
          accessibilityRole="button"
          accessibilityLabel="Splash’e dön"
        >
          <Text style={styles.linkLabel}>Splash’e dön</Text>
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
  glow: {
    position: 'absolute',
    top: -40,
    left: '15%',
    width: '70%',
    height: 220,
    borderRadius: 220,
    backgroundColor: theme.colors.glow,
  },
  container: {
    flex: 1,
    paddingHorizontal: 28,
    paddingVertical: 40,
    justifyContent: 'space-between',
  },
  hero: {
    flex: 1,
    justifyContent: 'center',
    gap: 12,
  },
  wordmarkRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  brandMint: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.displayBlack,
    fontSize: 40,
    letterSpacing: 1.5,
    lineHeight: 42,
  },
  brand: {
    color: theme.colors.text,
    fontFamily: theme.fonts.displayBlack,
    fontSize: 40,
    letterSpacing: 1.5,
    lineHeight: 42,
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.fonts.display,
    fontSize: 32,
    letterSpacing: 0.4,
  },
  subtitle: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
    fontSize: 15,
    lineHeight: 22,
    maxWidth: 300,
  },
  link: {
    alignItems: 'center',
    paddingVertical: 14,
  },
  linkPressed: {
    opacity: 0.7,
  },
  linkLabel: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 15,
  },
});
