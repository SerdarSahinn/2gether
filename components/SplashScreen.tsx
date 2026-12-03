import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Dimensions,
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../constants/theme';

const CURTAIN = '#151916';
const MINT = '#c3f180';
const PURPLE = '#b7a0d3';

const FIRST_MS = 1900;
const EXIT_MS = 480;
const SHORT_MS = 1045;
const REDUCED_MS = 420;

export type DockTarget = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type SplashScreenProps = {
  onReveal: () => void;
  onComplete: () => void;
  short?: boolean;
  dockTarget?: DockTarget | null;
};

export function SplashScreen({
  onReveal,
  onComplete,
  short = false,
  dockTarget = null,
}: SplashScreenProps) {
  const insets = useSafeAreaInsets();
  const [reduceMotion, setReduceMotion] = useState(false);
  const { width: winW, height: winH } = Dimensions.get('window');
  const dockTargetRef = useRef(dockTarget);
  const onRevealRef = useRef(onReveal);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    dockTargetRef.current = dockTarget;
  }, [dockTarget]);

  useEffect(() => {
    onRevealRef.current = onReveal;
    onCompleteRef.current = onComplete;
  }, [onComplete, onReveal]);

  const progress = useSharedValue(0);
  const curtain = useSharedValue(1);
  const corner = useSharedValue(0);
  const pieceYou = useSharedValue(-1);
  const pieceRival = useSharedValue(1);
  const pieceOpacity = useSharedValue(1);
  const brand = useSharedValue(0);
  const waiting = useSharedValue(0);
  const slogan = useSharedValue(0);
  const footer = useSharedValue(0);
  const shock = useSharedValue(0);
  const orbit = useSharedValue(0);
  const dockX = useSharedValue(0);
  const dockY = useSharedValue(0);
  const dockScale = useSharedValue(1);
  const dockOpacity = useSharedValue(1);

  const centerX = winW / 2;
  const centerY = winH * 0.46;
  const brandStart = useMemo(
    () => ({ x: centerX - 90, y: centerY - 28, w: 180, h: 56 }),
    [centerX, centerY],
  );

  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (mounted) setReduceMotion(Boolean(enabled));
    });
    const sub = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      (enabled) => setReduceMotion(Boolean(enabled)),
    );
    return () => {
      mounted = false;
      sub.remove();
    };
  }, []);

  useEffect(() => {
    const easeOut = Easing.out(Easing.cubic);
    const easeInOut = Easing.inOut(Easing.cubic);

    if (reduceMotion) {
      curtain.value = 1;
      brand.value = withTiming(1, { duration: 180 });
      corner.value = withTiming(0.7, { duration: 180 });
      waiting.value = withTiming(1, { duration: 180 });
      slogan.value = withTiming(1, { duration: 180 });
      footer.value = withTiming(1, { duration: 180 });

      const t1 = setTimeout(
        () => onRevealRef.current(),
        Math.max(120, REDUCED_MS - 180),
      );
      const t2 = setTimeout(() => {
        curtain.value = withTiming(0, { duration: 220, easing: easeOut });
        dockOpacity.value = withTiming(0, { duration: 180 });
      }, REDUCED_MS);
      const t3 = setTimeout(() => onCompleteRef.current(), REDUCED_MS + 240);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }

    const main = short ? SHORT_MS : FIRST_MS;
    const pieceDur = short ? 320 : 560;
    const meetAt = short ? 360 : 720;
    const brandAt = short ? 420 : 820;
    const waitAt = short ? 520 : 980;
    const sloganAt = short ? 640 : 1240;
    const footerAt = short ? 700 : 1380;
    const revealAt = main;
    const doneAt = main + EXIT_MS;

    corner.value = withTiming(1, { duration: short ? 220 : 360, easing: easeOut });
    pieceYou.value = withTiming(0, { duration: pieceDur, easing: easeInOut });
    pieceRival.value = withTiming(0, { duration: pieceDur, easing: easeInOut });

    shock.value = withDelay(
      meetAt,
      withSequence(
        withTiming(1, { duration: 220, easing: easeOut }),
        withTiming(0, { duration: 420, easing: easeOut }),
      ),
    );
    orbit.value = withDelay(
      meetAt,
      withTiming(1, { duration: short ? 500 : 900, easing: easeOut }),
    );

    brand.value = withDelay(
      brandAt,
      withTiming(1, { duration: short ? 220 : 320, easing: easeOut }),
    );
    pieceOpacity.value = withDelay(
      brandAt + 80,
      withTiming(0, { duration: 280, easing: easeOut }),
    );
    waiting.value = withDelay(
      waitAt,
      withTiming(1, { duration: 280, easing: easeOut }),
    );
    slogan.value = withDelay(
      sloganAt,
      withTiming(1, { duration: 300, easing: easeOut }),
    );
    footer.value = withDelay(
      footerAt,
      withTiming(1, { duration: 280, easing: easeOut }),
    );

    progress.value = withTiming(1, { duration: main, easing: Easing.linear });

    const tReveal = setTimeout(() => {
      onRevealRef.current();

      const target = dockTargetRef.current;
      if (target) {
        const sx = brandStart.x + brandStart.w / 2;
        const sy = brandStart.y + brandStart.h / 2;
        const tx = target.x + target.width / 2;
        const ty = target.y + target.height / 2;
        const scale = Math.min(
          target.width / brandStart.w,
          target.height / brandStart.h,
          0.72,
        );
        dockX.value = withTiming(tx - sx, { duration: EXIT_MS, easing: easeInOut });
        dockY.value = withTiming(ty - sy, { duration: EXIT_MS, easing: easeInOut });
        dockScale.value = withTiming(scale, { duration: EXIT_MS, easing: easeInOut });
        dockOpacity.value = withDelay(
          EXIT_MS * 0.55,
          withTiming(0, { duration: EXIT_MS * 0.45, easing: easeOut }),
        );
      } else {
        dockOpacity.value = withTiming(0, { duration: EXIT_MS * 0.7, easing: easeOut });
        dockScale.value = withTiming(0.92, { duration: EXIT_MS, easing: easeOut });
      }

      waiting.value = withTiming(0, { duration: 220 });
      slogan.value = withTiming(0, { duration: 220 });
      footer.value = withTiming(0, { duration: 220 });
      corner.value = withTiming(0, { duration: 220 });
      orbit.value = withTiming(0, { duration: 260 });
      curtain.value = withTiming(0, { duration: EXIT_MS, easing: easeOut });
    }, revealAt);

    const tDone = setTimeout(() => onCompleteRef.current(), doneAt);

    return () => {
      clearTimeout(tReveal);
      clearTimeout(tDone);
    };
    // Intentionally run once per mount / short / reduceMotion — callbacks & dock via refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion, short]);

  const curtainStyle = useAnimatedStyle(() => ({
    opacity: curtain.value,
  }));

  const cornerStyle = useAnimatedStyle(() => ({
    opacity: corner.value,
    transform: [{ translateY: (1 - corner.value) * -8 }],
  }));

  const pieceYouStyle = useAnimatedStyle(() => ({
    opacity: pieceOpacity.value,
    transform: [{ translateX: pieceYou.value * 118 }, { scale: 0.92 + (1 - Math.abs(pieceYou.value)) * 0.08 }],
  }));

  const pieceRivalStyle = useAnimatedStyle(() => ({
    opacity: pieceOpacity.value,
    transform: [{ translateX: pieceRival.value * 118 }, { scale: 0.92 + (1 - Math.abs(pieceRival.value)) * 0.08 }],
  }));

  const brandStyle = useAnimatedStyle(() => ({
    opacity: brand.value * dockOpacity.value,
    transform: [
      { translateX: dockX.value },
      { translateY: dockY.value },
      { scale: (0.86 + brand.value * 0.14) * dockScale.value },
    ],
  }));

  const waitingStyle = useAnimatedStyle(() => ({
    opacity: waiting.value,
    transform: [{ translateY: (1 - waiting.value) * 10 }],
  }));

  const sloganStyle = useAnimatedStyle(() => ({
    opacity: slogan.value,
    transform: [{ translateY: (1 - slogan.value) * 8 }],
  }));

  const footerStyle = useAnimatedStyle(() => ({
    opacity: footer.value,
    transform: [{ translateY: (1 - footer.value) * 6 }],
  }));

  const shockStyle = useAnimatedStyle(() => ({
    opacity: shock.value * 0.55,
    transform: [{ scale: 0.35 + shock.value * 1.65 }],
  }));

  const orbitStyle = useAnimatedStyle(() => ({
    opacity: orbit.value * 0.35,
    transform: [{ scale: 0.7 + orbit.value * 0.55 }, { rotate: `${orbit.value * 28}deg` }],
  }));

  return (
    <Animated.View
      style={[styles.root, curtainStyle]}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <View style={styles.curtain} />
      <View style={styles.grain} pointerEvents="none">
        {GRAIN_DOTS.map((dot) => (
          <View
            key={dot.key}
            style={[
              styles.grainDot,
              {
                left: `${dot.x}%`,
                top: `${dot.y}%`,
                opacity: dot.o,
                width: dot.s,
                height: dot.s,
              },
            ]}
          />
        ))}
      </View>

      <Animated.Text
        style={[
          styles.corner,
          { top: insets.top + 18, left: 20 },
          cornerStyle,
        ]}
      >
        İKİ KİŞİ.{'\n'}SONSUZ REKABET.
      </Animated.Text>

      <View style={[styles.stage, { top: centerY - 120 }]}>
        <Animated.View style={[styles.orbit, orbitStyle]} />
        <Animated.View style={[styles.shockwave, shockStyle]} />

        <Animated.View style={[styles.piece, styles.pieceYou, pieceYouStyle]} />
        <Animated.View style={[styles.piece, styles.pieceRival, pieceRivalStyle]} />

        <Animated.View style={[styles.brandWrap, brandStyle]}>
          <View style={styles.iconShell}>
            <Image
              source={require('../assets/icon.png')}
              style={styles.icon}
              resizeMode="cover"
            />
          </View>
          <View style={styles.wordRow}>
            <Text style={styles.wordMint}>2</Text>
            <Text style={styles.word}>GETHER</Text>
            <Text style={styles.reg}>®</Text>
          </View>
        </Animated.View>
      </View>

      <Animated.Text style={[styles.waiting, waitingStyle]}>
        Sensiz bir kişi eksik.
      </Animated.Text>

      <Animated.Text style={[styles.slogan, sloganStyle]}>
        İyi olan kazansın.
      </Animated.Text>

      <Animated.View
        style={[styles.footer, { bottom: insets.bottom + 22 }, footerStyle]}
      >
        <Text style={styles.footerNums}>
          <Text style={styles.footerNumOn}>01</Text>
          <Text style={styles.footerSlash}> / </Text>
          <Text style={styles.footerNumOff}>02</Text>
        </Text>
        <Text style={styles.footerLabel}>OYUNUN SOSYAL TARAFI.</Text>
      </Animated.View>
    </Animated.View>
  );
}

const GRAIN_DOTS = Array.from({ length: 48 }, (_, i) => {
  const x = ((i * 37) % 97) + (i % 5);
  const y = ((i * 53) % 95) + ((i * 3) % 7);
  return {
    key: `g${i}`,
    x,
    y,
    o: 0.03 + ((i * 17) % 7) * 0.01,
    s: 1 + (i % 3),
  };
});

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
    zIndex: 40,
    backgroundColor: CURTAIN,
  },
  curtain: {
    ...StyleSheet.absoluteFill,
    backgroundColor: CURTAIN,
  },
  grain: {
    ...StyleSheet.absoluteFill,
    opacity: 0.9,
  },
  grainDot: {
    position: 'absolute',
    borderRadius: 99,
    backgroundColor: '#ffffff',
  },
  corner: {
    position: 'absolute',
    color: 'rgba(255,255,255,0.55)',
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 11,
    letterSpacing: 1.8,
    lineHeight: 16,
    textTransform: 'uppercase',
  },
  stage: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 240,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbit: {
    position: 'absolute',
    width: 210,
    height: 210,
    borderRadius: 210,
    borderWidth: 1,
    borderColor: 'rgba(195,241,128,0.28)',
  },
  shockwave: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 140,
    borderWidth: 2,
    borderColor: 'rgba(183,160,211,0.55)',
  },
  piece: {
    position: 'absolute',
    width: 54,
    height: 54,
    borderRadius: 16,
  },
  pieceYou: {
    backgroundColor: MINT,
    shadowColor: MINT,
    shadowOpacity: 0.45,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 0 },
  },
  pieceRival: {
    backgroundColor: PURPLE,
    shadowColor: PURPLE,
    shadowOpacity: 0.4,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 0 },
  },
  brandWrap: {
    alignItems: 'center',
    gap: 14,
  },
  iconShell: {
    width: 64,
    height: 64,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: MINT,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  icon: {
    width: '100%',
    height: '100%',
  },
  wordRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  wordMint: {
    color: MINT,
    fontFamily: theme.fonts.displayBlack,
    fontSize: 42,
    letterSpacing: 1.5,
    lineHeight: 44,
  },
  word: {
    color: '#ffffff',
    fontFamily: theme.fonts.displayBlack,
    fontSize: 42,
    letterSpacing: 1.5,
    lineHeight: 44,
  },
  reg: {
    color: 'rgba(255,255,255,0.55)',
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 12,
    marginLeft: 2,
    marginTop: 4,
  },
  waiting: {
    position: 'absolute',
    left: 24,
    right: 24,
    top: '62%',
    textAlign: 'center',
    color: 'rgba(255,255,255,0.62)',
    fontFamily: theme.fonts.body,
    fontSize: 15,
    letterSpacing: 0.2,
  },
  slogan: {
    position: 'absolute',
    left: 24,
    right: 24,
    top: '68%',
    textAlign: 'center',
    color: '#ffffff',
    fontFamily: theme.fonts.display,
    fontSize: 28,
    letterSpacing: 0.4,
  },
  footer: {
    position: 'absolute',
    left: 24,
    right: 24,
    alignItems: 'center',
    gap: 6,
  },
  footerNums: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 12,
    letterSpacing: 1.4,
  },
  footerNumOn: {
    color: MINT,
  },
  footerSlash: {
    color: 'rgba(255,255,255,0.25)',
  },
  footerNumOff: {
    color: 'rgba(255,255,255,0.35)',
  },
  footerLabel: {
    color: 'rgba(255,255,255,0.45)',
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 11,
    letterSpacing: 2.2,
  },
});
