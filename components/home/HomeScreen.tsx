import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AUCTION_DEFAULT_OPPONENT } from '../../constants/auction';
import {
  CATEGORIES,
  Category,
  GAMES,
  RECENT_DUELS,
} from '../../constants/home';
import { theme } from '../../constants/theme';
import { useAuth } from '../../contexts/AuthContext';
import { GameArt } from './GameArt';

function startAuctionDemo(opponent = AUCTION_DEFAULT_OPPONENT) {
  router.push({
    pathname: '/auction',
    params: { opponent },
  });
}

/** Mint ✳ — Android’de dingbat emoji kutusu çıkmasın diye SVG. */
function HelloSpark({ size = 28 }: { size?: number }) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      accessibilityElementsHidden
      importantForAccessibility="no"
    >
      <Path
        d="M12 2.2v19.6M2.2 12h19.6M5.2 5.2l13.6 13.6M18.8 5.2 5.2 18.8"
        stroke={theme.colors.mint}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
    </Svg>
  );
}

const TAG_COLOR: Record<string, string> = {
  green: '#b9d39a',
  purple: '#afa1cc',
  orange: '#caa180',
  blue: '#9bacd0',
  pink: '#cb9dad',
};

type Props = {
  bottomPad?: number;
};

export function HomeScreen({ bottomPad = 110 }: Props) {
  const insets = useSafeAreaInsets();
  const { displayName } = useAuth();
  const [category, setCategory] = useState<Category>('Tümü');
  const firstName = displayName.trim().split(/\s+/)[0] || displayName;

  const visibleGames = useMemo(() => {
    if (category === 'Yakında') return [];
    if (category === 'Bilgi') return GAMES.filter((g) => g.id === 'trivia');
    // Figma Make: Tümü / Futbol kart grid’inde featured auction hariç
    return GAMES.filter((g) => g.id !== 'auction');
  }, [category]);

  return (
    <View style={styles.root}>
      <View style={[styles.topbar, { paddingTop: insets.top }]}>
        <View style={styles.topbarInner}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="2GETHER"
            style={styles.mobileBrandRow}
          >
            <Text style={styles.mobileBrand}>2GETHER</Text>
            <Text style={styles.mobileBrandSpark}>✦</Text>
          </Pressable>
          <View style={styles.topbarActions}>
            <View style={styles.livePill}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>2.418 kişi çevrimiçi</Text>
            </View>
            <Pressable
              style={styles.notificationButton}
              accessibilityRole="button"
              accessibilityLabel="Bildirimler"
            >
              <Ionicons name="notifications-outline" size={21} color="#b9c0b1" />
              <View style={styles.notificationDot} />
            </Pressable>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.mainContent,
          { paddingBottom: bottomPad + insets.bottom },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.welcomeRow}>
          <View style={styles.welcomeCopy}>
            <Text style={styles.eyebrow}>REKABET GÜZEL ŞEY.</Text>
            <View style={styles.helloRow}>
              <Text style={styles.hello}>
                Selam {firstName}
                <Text style={styles.mintText}>.</Text>
              </Text>
              <View style={styles.helloSpark} pointerEvents="none">
                <HelloSpark size={28} />
              </View>
            </View>
            <Text style={styles.welcomeSub}>
              Bir arkadaş, bir meydan okuma. Bugün kimi yeniyoruz?
            </Text>
          </View>
          <Pressable
            style={styles.inviteTop}
            accessibilityRole="button"
            accessibilityLabel="Özel oda kur"
          >
            <Ionicons name="add" size={18} color="#e1e5da" />
          </Pressable>
        </View>

        <View style={styles.featureHero}>
          <View style={styles.heroGrid} pointerEvents="none" />
          <View style={[styles.heroRing, styles.ringOne]} pointerEvents="none" />
          <View style={[styles.heroRing, styles.ringTwo]} pointerEvents="none" />
          <View style={styles.heroContent}>
            <View style={styles.featureLabel}>
              <View style={styles.featureLabelDot} />
              <Text style={styles.featureLabelText}>GÜNÜN MEYDAN OKUMASI</Text>
            </View>
            <Text style={styles.heroTitle}>
              BÜTÇE SENİN.{'\n'}
              EFSANE{'\n'}
              <Text style={styles.heroTitleOutline}>KADRO KİMİN?</Text>
            </Text>
            <Text style={styles.heroBody}>
              20 kredi. 5 yıldız. Tek kazanan.{'\n'}
              Futbol Müzayedesi'nde masaya otur.
            </Text>
            <Pressable
              style={styles.darkButton}
              onPress={() => startAuctionDemo()}
              accessibilityRole="button"
              accessibilityLabel="Meydan oku"
            >
              <Text style={styles.darkButtonLabel}>Meydan oku</Text>
              <Ionicons name="arrow-forward" size={18} color="#f5f5e9" />
            </Pressable>
            <View style={styles.heroBottom}>
              <View style={styles.avatarStack}>
                {['EK', 'MB', 'SA'].map((initials, i) => (
                  <View
                    key={initials}
                    style={[
                      styles.avatarChip,
                      i === 0 && styles.avatarChipFirst,
                      i === 2 && styles.avatarChipLast,
                      i > 0 && styles.avatarChipOverlap,
                    ]}
                  >
                    <Text style={styles.avatarChipText}>{initials}</Text>
                  </View>
                ))}
              </View>
              <Text style={styles.heroPlaying}>
                <Text style={styles.heroPlayingBold}>1.248</Text> kişi şu an oynuyor
              </Text>
            </View>
          </View>

          <View style={styles.heroDecor} pointerEvents="none">
            <View style={styles.heroSilhouette} />
          </View>
          <View style={styles.heroPlayerCard}>
            <Text style={styles.playerPos}>FVT</Text>
            <Text style={styles.playerRating}>92</Text>
            <View style={styles.ratingLine} />
            <Text style={styles.playerName}>R. COSTA</Text>
            <Text style={styles.cardStar}>✦</Text>
          </View>
          <View style={styles.heroSticker}>
            <Ionicons name="flash" size={13} color="#30451f" />
            <Text style={styles.heroStickerText}>YENİ OYUN</Text>
          </View>
          <Text style={styles.heroIndex}>01 / 03</Text>
        </View>

        <View style={styles.quickPlay}>
          <View style={styles.quickCopy}>
            <View style={styles.quickBolt}>
              <Ionicons name="flash" size={22} color={theme.colors.mint} />
            </View>
            <View style={styles.quickTextWrap}>
              <Text style={styles.quickTitle}>Rakibin seni bekliyor.</Text>
              <Text style={styles.quickSub}>
                Rastgele eşleş, rekabete hemen katıl.
              </Text>
            </View>
          </View>
          <Pressable
            style={styles.quickCta}
            onPress={() => startAuctionDemo()}
            accessibilityRole="button"
            accessibilityLabel="Hızlı eşleş"
          >
            <Text style={styles.quickCtaLabel}>Hızlı eşleş</Text>
            <Ionicons name="arrow-forward" size={16} color={theme.colors.mint} />
          </Pressable>
        </View>

        <View style={styles.gamesSection}>
          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>
              Bir oyun seç<Text style={styles.mint}>.</Text>
            </Text>
            <Pressable style={styles.textButton} accessibilityRole="button">
              <Text style={styles.textButtonLabel}>Tüm oyunlar</Text>
              <Ionicons name="arrow-forward" size={14} color="#9ca391" />
            </Pressable>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryTabs}
          >
            {CATEGORIES.map((c) => {
              const selected = category === c;
              return (
                <Pressable
                  key={c}
                  onPress={() => setCategory(c)}
                  style={[styles.categoryTab, selected && styles.categoryTabSelected]}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                >
                  {c === 'Futbol' ? <View style={styles.footballSymbol} /> : null}
                  <Text
                    style={[
                      styles.categoryTabLabel,
                      selected && styles.categoryTabLabelSelected,
                    ]}
                  >
                    {c}
                  </Text>
                  {c === 'Yakında' ? <View style={styles.newDot} /> : null}
                </Pressable>
              );
            })}
          </ScrollView>

          {category === 'Yakında' ? (
            <View style={styles.comingSoon}>
              <Text style={styles.comingEyebrow}>YENİ EVRENLER, AYNI REKABET.</Text>
              <Text style={styles.comingTitle}>Sırada ne mi var?</Text>
              <Text style={styles.comingBody}>
                Müzik, sinema ve çok daha fazlası. Çok yakında burada.
              </Text>
            </View>
          ) : (
            <View style={styles.gameGrid}>
              {visibleGames.map((game) => (
                <Pressable
                  key={game.id}
                  style={styles.gameCard}
                  accessibilityRole="button"
                  accessibilityLabel={game.name}
                >
                  <GameArt type={game.art} />
                  <View style={styles.gameCardBody}>
                    <Text
                      style={[styles.gameTag, { color: TAG_COLOR[game.color] }]}
                    >
                      {game.tag}
                    </Text>
                    <Text style={styles.gameName}>{game.name}</Text>
                    <Text style={styles.gameDesc}>{game.desc}</Text>
                    <View style={styles.gameMeta}>
                      <View style={styles.gameMetaItem}>
                        <View style={styles.liveDot} />
                        <Text style={styles.gameMetaText}>
                          {game.players} oynuyor
                        </Text>
                      </View>
                      <View style={styles.gameMetaItem}>
                        <Ionicons name="time-outline" size={10} color="#a3ad96" />
                        <Text style={styles.gameMetaText}>{game.time}</Text>
                      </View>
                      <Ionicons
                        name="arrow-forward"
                        size={15}
                        color="#d5ddc8"
                        style={styles.gameGo}
                      />
                    </View>
                  </View>
                </Pressable>
              ))}
            </View>
          )}
        </View>

        <View style={styles.recentSection}>
          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>Son düelloların</Text>
            <Pressable style={styles.textButton} accessibilityRole="button">
              <Text style={styles.textButtonLabel}>Tümünü gör</Text>
              <Ionicons name="arrow-forward" size={14} color="#9ca391" />
            </Pressable>
          </View>
          <View style={styles.historyList}>
            {RECENT_DUELS.map((m, i) => (
              <View
                key={m.who}
                style={[
                  styles.historyRow,
                  i === RECENT_DUELS.length - 1 && styles.historyRowLast,
                ]}
              >
                <View
                  style={[
                    styles.historyIcon,
                    m.win ? styles.historyIconGreen : styles.historyIconPurple,
                  ]}
                >
                  <Ionicons
                    name={m.win ? 'trophy-outline' : 'flash-outline'}
                    size={18}
                    color={m.win ? theme.colors.mint : '#bca4d6'}
                  />
                </View>
                <View style={styles.historyCopy}>
                  <Text style={styles.historyName}>{m.name}</Text>
                  <Text style={styles.historyMeta}>
                    @{m.who} ile · {i + 1} saat önce
                  </Text>
                </View>
                <View style={styles.historyScore}>
                  <Text style={styles.historyScoreValue}>{m.score}</Text>
                  <Text
                    style={[
                      styles.historyScoreLabel,
                      m.win && styles.mint,
                    ]}
                  >
                    {m.win ? 'GALİBİYET' : 'MAĞLUBİYET'}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.mainFooter}>
          <Text style={styles.footerBrand}>2GETHER®</Text>
          <Text style={styles.footerTag}>Rekabet geçer. Muhabbet kalır.</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  topbar: {
    backgroundColor: theme.colors.background,
  },
  topbarInner: {
    height: 71,
    paddingHorizontal: 21,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  mobileBrandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  mobileBrand: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBlack,
    fontSize: 25,
    letterSpacing: -1.6,
  },
  mobileBrandSpark: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodyBlack,
    fontSize: 27,
    marginLeft: 2,
    letterSpacing: 0,
  },
  topbarActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 17,
  },
  livePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  liveDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: theme.colors.mint,
  },
  liveText: {
    color: theme.home.live,
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 8,
  },
  notificationButton: {
    position: 'relative',
    padding: 2,
  },
  notificationDot: {
    position: 'absolute',
    right: 2,
    top: 0,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.mint,
    borderWidth: 1,
    borderColor: theme.colors.background,
  },
  scroll: { flex: 1 },
  mainContent: {
    paddingHorizontal: 21,
    paddingTop: 14,
  },
  welcomeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  welcomeCopy: {
    flex: 1,
    paddingRight: 12,
  },
  eyebrow: {
    color: '#8b9283',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 7,
    letterSpacing: 1.3,
    marginBottom: 7,
  },
  helloRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hello: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 31,
    letterSpacing: -1.2,
  },
  mint: {
    color: theme.colors.mint,
  },
  mintText: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodyBold,
  },
  helloSpark: {
    marginLeft: 10,
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  welcomeSub: {
    color: '#959b8f',
    fontFamily: theme.fonts.body,
    fontSize: 9,
    maxWidth: 235,
    marginTop: 8,
    lineHeight: 15,
  },
  inviteTop: {
    width: 37,
    height: 37,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#41463c',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
  },
  featureHero: {
    height: 354,
    borderRadius: 12,
    backgroundColor: theme.home.heroMint,
    overflow: 'hidden',
    position: 'relative',
  },
  heroGrid: {
    ...StyleSheet.absoluteFill,
    opacity: 0.15,
  },
  heroRing: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: 'rgba(127, 162, 85, 0.4)',
    borderRadius: 999,
  },
  ringOne: {
    width: 390,
    height: 390,
    right: -180,
    top: 0,
  },
  ringTwo: {
    width: 470,
    height: 470,
    right: -220,
    top: -40,
  },
  heroContent: {
    position: 'relative',
    zIndex: 4,
    paddingVertical: 26,
    paddingHorizontal: 21,
  },
  featureLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  featureLabelDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#25331d',
  },
  featureLabelText: {
    color: theme.home.heroInk,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 6,
    letterSpacing: 0.8,
  },
  heroTitle: {
    marginTop: 21,
    marginBottom: 18,
    fontFamily: theme.fonts.displayItalic,
    fontSize: 50,
    lineHeight: 47,
    letterSpacing: -0.8,
    color: theme.home.heroInk,
  },
  heroTitleOutline: {
    color: '#26381b',
  },
  heroBody: {
    color: theme.home.heroMuted,
    fontFamily: theme.fonts.body,
    fontSize: 9,
    lineHeight: 15,
    marginBottom: 20,
  },
  darkButton: {
    alignSelf: 'flex-start',
    minHeight: 39,
    paddingHorizontal: 14,
    borderRadius: 7,
    backgroundColor: '#1b2118',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },
  darkButtonLabel: {
    color: '#f5f5e9',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 9,
  },
  heroBottom: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  avatarStack: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarChip: {
    width: 19,
    height: 19,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: theme.home.heroMint,
    backgroundColor: '#515e49',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarChipFirst: {
    backgroundColor: '#a18b78',
  },
  avatarChipLast: {
    backgroundColor: '#79778f',
  },
  avatarChipOverlap: {
    marginLeft: -5,
  },
  avatarChipText: {
    color: '#fff',
    fontSize: 5,
    fontFamily: theme.fonts.bodyBold,
  },
  heroPlaying: {
    color: '#3d5130',
    fontFamily: theme.fonts.body,
    fontSize: 6,
  },
  heroPlayingBold: {
    fontFamily: theme.fonts.bodyBold,
  },
  heroDecor: {
    position: 'absolute',
    right: -105,
    bottom: -18,
    width: '99%',
    height: '103%',
    zIndex: 1,
    transform: [{ rotate: '-5deg' }],
  },
  heroSilhouette: {
    position: 'absolute',
    right: '18%',
    bottom: 0,
    width: 180,
    height: 280,
    borderTopLeftRadius: 90,
    borderTopRightRadius: 90,
    backgroundColor: 'rgba(30, 43, 21, 0.22)',
  },
  heroPlayerCard: {
    position: 'absolute',
    zIndex: 3,
    right: 15,
    bottom: 44,
    width: 65,
    height: 90,
    backgroundColor: '#e0f8bf',
    borderWidth: 1,
    borderColor: '#edfddd',
    borderRadius: 6,
    padding: 8,
    transform: [{ rotate: '10deg' }],
  },
  playerPos: {
    fontSize: 6,
    fontFamily: theme.fonts.bodyBold,
    color: theme.home.heroInk,
  },
  playerRating: {
    fontFamily: theme.fonts.displayBlack,
    fontSize: 30,
    lineHeight: 30,
    color: theme.home.heroInk,
  },
  ratingLine: {
    height: 1,
    backgroundColor: 'rgba(95, 120, 76, 0.33)',
    marginVertical: 5,
  },
  playerName: {
    fontSize: 5,
    fontFamily: theme.fonts.bodyBold,
    color: theme.home.heroInk,
  },
  cardStar: {
    position: 'absolute',
    top: 6,
    right: 6,
    fontSize: 18,
    color: theme.home.heroInk,
  },
  heroSticker: {
    position: 'absolute',
    right: 13,
    top: 24,
    zIndex: 4,
    backgroundColor: '#eff8d9',
    borderWidth: 1,
    borderColor: '#30451f',
    paddingVertical: 5,
    paddingHorizontal: 7,
    borderRadius: 4,
    transform: [{ rotate: '8deg' }],
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  heroStickerText: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 6,
    letterSpacing: 0.7,
    color: '#30451f',
  },
  heroIndex: {
    position: 'absolute',
    right: 15,
    bottom: 14,
    zIndex: 3,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 7,
    letterSpacing: 1,
    color: '#384c2a',
  },
  quickPlay: {
    marginTop: 12,
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#343b2c',
    backgroundColor: theme.home.surfaceDeep,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  quickCopy: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  quickBolt: {
    width: 26,
    alignItems: 'center',
  },
  quickTextWrap: {
    flex: 1,
  },
  quickTitle: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 10,
  },
  quickSub: {
    color: '#959d8b',
    fontFamily: theme.fonts.body,
    fontSize: 7,
    marginTop: 5,
  },
  quickCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  quickCtaLabel: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 9,
  },
  gamesSection: {
    marginTop: 27,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 17,
    gap: 12,
  },
  sectionTitle: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 20,
    letterSpacing: -0.5,
  },
  textButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  textButtonLabel: {
    color: '#9ca391',
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 8,
  },
  categoryTabs: {
    gap: 7,
    marginBottom: 17,
    paddingRight: 8,
  },
  categoryTab: {
    minHeight: 30,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#34392f',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  categoryTabSelected: {
    backgroundColor: '#ecefe2',
    borderColor: '#ecefe2',
  },
  categoryTabLabel: {
    color: '#949c8b',
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 8,
  },
  categoryTabLabelSelected: {
    color: '#252c20',
    fontFamily: theme.fonts.bodyBold,
  },
  footballSymbol: {
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#6b755e',
    backgroundColor: '#2a3026',
  },
  newDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.mint,
  },
  comingSoon: {
    borderWidth: 1,
    borderColor: '#34392f',
    borderRadius: 10,
    padding: 22,
    backgroundColor: theme.home.card,
    gap: 8,
  },
  comingEyebrow: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 7,
    letterSpacing: 1,
  },
  comingTitle: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 18,
  },
  comingBody: {
    color: '#8d9683',
    fontFamily: theme.fonts.body,
    fontSize: 10,
    lineHeight: 16,
  },
  gameGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gameCard: {
    width: '48%',
    flexGrow: 1,
    flexBasis: '47%',
    borderWidth: 1,
    borderColor: '#35382f',
    borderRadius: 9,
    backgroundColor: theme.home.card,
    overflow: 'hidden',
  },
  gameCardBody: {
    paddingTop: 13,
    paddingHorizontal: 11,
    paddingBottom: 10,
  },
  gameTag: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 6,
    letterSpacing: 1.15,
  },
  gameName: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 13,
    marginTop: 6,
    letterSpacing: -0.4,
    lineHeight: 16,
  },
  gameDesc: {
    color: '#8d9683',
    fontFamily: theme.fonts.body,
    fontSize: 8,
    lineHeight: 13,
    marginTop: 6,
    minHeight: 25,
  },
  gameMeta: {
    borderTopWidth: 1,
    borderTopColor: '#33382d',
    marginTop: 10,
    paddingTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  gameMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  gameMetaText: {
    color: '#a3ad96',
    fontFamily: theme.fonts.body,
    fontSize: 6,
  },
  gameGo: {
    marginLeft: 'auto',
  },
  recentSection: {
    marginTop: 28,
  },
  historyList: {
    borderWidth: 1,
    borderColor: '#32382c',
    borderRadius: 10,
    paddingHorizontal: 12,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: theme.home.line,
  },
  historyRowLast: {
    borderBottomWidth: 0,
  },
  historyIcon: {
    padding: 8,
    borderRadius: 8,
  },
  historyIconGreen: {
    backgroundColor: '#2b3523',
  },
  historyIconPurple: {
    backgroundColor: '#302a38',
  },
  historyCopy: {
    flex: 1,
  },
  historyName: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 9,
  },
  historyMeta: {
    color: '#89927d',
    fontFamily: theme.fonts.body,
    fontSize: 7,
    marginTop: 4,
  },
  historyScore: {
    alignItems: 'flex-end',
  },
  historyScoreValue: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 9,
  },
  historyScoreLabel: {
    color: '#89927d',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 5,
    letterSpacing: 1,
    marginTop: 3,
  },
  mainFooter: {
    marginTop: 28,
    paddingVertical: 22,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 13,
  },
  footerBrand: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 13,
  },
  footerTag: {
    color: '#89927d',
    fontFamily: theme.fonts.body,
    fontSize: 8,
  },
});
