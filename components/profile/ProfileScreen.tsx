import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FRIEND_AVATAR } from '../../constants/friends';
import {
  PROFILE_ACHIEVEMENTS,
  PROFILE_DEFAULTS,
  PROFILE_FAVORITE_GAME,
  PROFILE_FORM,
  PROFILE_HISTORY,
  PROFILE_STATS,
  type AchievementTone,
} from '../../constants/profile';
import { theme } from '../../constants/theme';
import { useAuth } from '../../contexts/AuthContext';
import { ProfileSettingsModal } from './ProfileSettingsModal';

type Props = {
  bottomPad?: number;
};

const ACHIEVEMENT_TONES: Record<
  AchievementTone,
  { card: object; iconWrap: object; icon: string }
> = {
  green: {
    card: { borderColor: '#3d4b31', backgroundColor: '#222a1c' },
    iconWrap: { backgroundColor: '#c3f18012' },
    icon: theme.colors.mint,
  },
  orange: {
    card: { borderColor: '#5b4531', backgroundColor: '#2e251c' },
    iconWrap: { backgroundColor: 'rgba(217,174,136,0.12)' },
    icon: '#d9ae88',
  },
  purple: {
    card: { borderColor: '#4b3d59', backgroundColor: '#29222f' },
    iconWrap: { backgroundColor: 'rgba(194,166,220,0.12)' },
    icon: '#c2a6dc',
  },
};

export function ProfileScreen({ bottomPad = 110 }: Props) {
  const insets = useSafeAreaInsets();
  const { displayName, displayInitials, user, isGuest } = useAuth();
  const [profileName, setProfileName] = useState(displayName);
  const [motto, setMotto] = useState<string>(PROFILE_DEFAULTS.motto);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    setProfileName(displayName);
  }, [displayName]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const mottoText = motto.trim() || PROFILE_DEFAULTS.mottoFallback;
  const avatar = FRIEND_AVATAR.green;
  const handle =
    user?.email?.split('@')[0]?.trim() ||
    (isGuest ? 'misafir' : profileName.toLocaleLowerCase('tr-TR').replace(/\s+/g, '.'));
  const initials = displayInitials;

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          {
            paddingBottom: bottomPad + insets.bottom,
            paddingTop: insets.top + 12,
          },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.hero}>
          <View style={styles.cover}>
            <View style={styles.coverRing} pointerEvents="none" />
            <View style={[styles.coverDot, { top: 18, right: '28%' }]} />
            <View style={[styles.coverDot, { top: 42, right: '18%' }]} />
            <View style={[styles.coverDot, { top: 28, right: '38%' }]} />
            <Text style={styles.monogram} accessibilityElementsHidden>
              2G
            </Text>

            <View style={styles.coverCopy}>
              <Text style={styles.coverEyebrow}>OYUNCU MOTTON</Text>
              <Text style={styles.coverMotto}>“{mottoText}”</Text>
            </View>

            <View style={styles.season}>
              <Text style={styles.seasonLabel}>{PROFILE_DEFAULTS.season}</Text>
              <Text style={styles.seasonRank}>{PROFILE_DEFAULTS.rank}</Text>
              <Text style={styles.seasonNote}>{PROFILE_DEFAULTS.rankNote}</Text>
            </View>
          </View>

          <View style={styles.heading}>
            <View
              style={[
                styles.avatar,
                { backgroundColor: avatar.bg },
              ]}
            >
              <Text style={[styles.avatarText, { color: avatar.ink }]}>
                {initials}
              </Text>
              <View style={styles.onlineDot} />
            </View>

            <View style={styles.identity}>
              <View style={styles.nameLine}>
                <Text style={styles.name} numberOfLines={1}>
                  {profileName}
                  <Text style={styles.mint}>.</Text>
                </Text>
                <View style={styles.levelBadge}>
                  <Text style={styles.levelText}>
                    SV. {PROFILE_DEFAULTS.level}
                  </Text>
                </View>
              </View>
              <Text style={styles.handle}>
                @{handle}
                <Text style={styles.handleSep}> · </Text>
                {PROFILE_DEFAULTS.joined}
              </Text>
            </View>

            <Pressable
              style={styles.editBtn}
              onPress={() => setSettingsOpen(true)}
              accessibilityRole="button"
              accessibilityLabel="Profili düzenle"
            >
              <Ionicons name="settings-outline" size={17} color="#e1e5da" />
              <Text style={styles.editLabel}>Profili düzenle</Text>
            </Pressable>
          </View>

          <View style={styles.progress}>
            <View style={styles.progressMeta}>
              <Text style={styles.progressLabel}>SEVİYE İLERLEMESİ</Text>
              <Text style={styles.progressXp}>{PROFILE_DEFAULTS.xpLabel}</Text>
            </View>
            <Text style={styles.progressRemain}>
              {PROFILE_DEFAULTS.xpRemain}
            </Text>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${PROFILE_DEFAULTS.xpProgress * 100}%` },
                ]}
              />
            </View>
          </View>
        </View>

        <View style={styles.stats}>
          {PROFILE_STATS.map((s) => (
            <View key={s.label} style={styles.statCard}>
              <Text style={styles.statLabel}>{s.label}</Text>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statHint}>{s.hint}</Text>
            </View>
          ))}
        </View>

        <View style={styles.showcase}>
          <View style={styles.formCard}>
            <View style={styles.cardHeading}>
              <View style={styles.cardHeadingCopy}>
                <Text style={styles.eyebrowMint}>SON 5 MAÇ</Text>
                <Text style={styles.cardTitle}>Formun yükseliyor.</Text>
              </View>
              <Ionicons name="locate-outline" size={28} color="#718262" />
            </View>
            <View
              style={styles.formResults}
              accessibilityLabel="Son beş maç sonucu"
            >
              {PROFILE_FORM.map((result, index) => (
                <View
                  key={`${result}-${index}`}
                  style={[
                    styles.formChip,
                    result === 'G' ? styles.formWin : styles.formLoss,
                  ]}
                >
                  <Text
                    style={[
                      styles.formChipText,
                      result === 'G'
                        ? styles.formWinText
                        : styles.formLossText,
                    ]}
                  >
                    {result}
                  </Text>
                </View>
              ))}
            </View>
            <View style={styles.favoriteGame}>
              <View style={styles.favoriteIcon}>
                <Ionicons name="trophy" size={20} color={theme.colors.mint} />
              </View>
              <View style={styles.favoriteCopy}>
                <Text style={styles.favoriteLabel}>EN İYİ OLDUĞUN OYUN</Text>
                <Text style={styles.favoriteName}>
                  {PROFILE_FAVORITE_GAME.name}
                </Text>
              </View>
              <Text style={styles.favoriteRate}>
                {PROFILE_FAVORITE_GAME.rate}
              </Text>
            </View>
          </View>

          <View style={styles.achievementPanel}>
            <View style={styles.cardHeading}>
              <View style={styles.cardHeadingCopy}>
                <Text style={styles.eyebrow}>KOLEKSİYON</Text>
                <Text style={styles.cardTitle}>Başarımların</Text>
              </View>
              <View style={styles.achievementCount}>
                <Text style={styles.achievementCountText}>3 / 12</Text>
              </View>
            </View>
            <View style={styles.achievements}>
              {PROFILE_ACHIEVEMENTS.map((a) => {
                const tone = ACHIEVEMENT_TONES[a.tone];
                return (
                  <View
                    key={a.name}
                    style={[styles.achievement, tone.card]}
                  >
                    <View style={[styles.achievementIcon, tone.iconWrap]}>
                      <Ionicons
                        name={
                          a.icon === 'trophy'
                            ? 'trophy'
                            : a.icon === 'flash'
                              ? 'flash'
                              : 'people'
                        }
                        size={23}
                        color={tone.icon}
                      />
                    </View>
                    <View style={styles.achievementCopy}>
                      <Text style={styles.achievementName}>{a.name}</Text>
                      <Text style={styles.achievementStatus}>Tamamlandı</Text>
                    </View>
                    <Ionicons
                      name="checkmark"
                      size={15}
                      color="#a0b28c"
                      style={styles.achievementCheck}
                    />
                  </View>
                );
              })}
            </View>
          </View>
        </View>

        <View style={styles.historyHeading}>
          <View>
            <Text style={styles.eyebrowMint}>REKABET GÜNLÜĞÜ</Text>
            <Text style={styles.historyTitle}>Maç geçmişin</Text>
          </View>
          <Text style={styles.smallMuted}>SON MAÇLAR</Text>
        </View>

        <View style={styles.historyList}>
          {PROFILE_HISTORY.map((m, i) => (
            <View
              key={`${m.who}-${m.score}`}
              style={[
                styles.historyRow,
                i === PROFILE_HISTORY.length - 1 && styles.historyRowLast,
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
      </ScrollView>

      {settingsOpen ? (
        <ProfileSettingsModal
          profileName={profileName}
          motto={motto}
          onClose={() => setSettingsOpen(false)}
          onSave={(nextName, nextMotto) => {
            setProfileName(nextName);
            setMotto(nextMotto);
          }}
          onNotify={setToast}
        />
      ) : null}

      {toast ? (
        <View
          style={[
            styles.toast,
            { bottom: bottomPad + Math.max(insets.bottom, 8) },
          ]}
          accessibilityLiveRegion="polite"
        >
          <Text style={styles.toastMark}>✦</Text>
          <Text style={styles.toastText}>{toast}</Text>
          <Pressable
            onPress={() => setToast('')}
            accessibilityRole="button"
            accessibilityLabel="Bildirimi kapat"
            hitSlop={8}
          >
            <Ionicons name="close" size={16} color="#c8cec2" />
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: 18,
  },
  hero: {
    marginBottom: 4,
  },
  cover: {
    height: 165,
    borderRadius: 16,
    backgroundColor: '#bca5d3',
    overflow: 'hidden',
    paddingHorizontal: 20,
    paddingVertical: 20,
    position: 'relative',
  },
  coverRing: {
    position: 'absolute',
    width: 200,
    height: 200,
    right: '12%',
    bottom: -150,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: '#6f4d8b38',
  },
  coverDot: {
    position: 'absolute',
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#d8c9e8',
    zIndex: 1,
  },
  monogram: {
    position: 'absolute',
    top: -69,
    right: 10,
    fontFamily: theme.fonts.displayItalic,
    fontSize: 160,
    letterSpacing: -10,
    color: '#a083ba',
    opacity: 0.8,
    lineHeight: 180,
  },
  coverCopy: {
    maxWidth: '56%',
    zIndex: 2,
  },
  coverEyebrow: {
    color: '#644b78',
    fontFamily: theme.fonts.bodyBlack,
    fontSize: 7,
    letterSpacing: 1.2,
  },
  coverMotto: {
    marginTop: 9,
    color: '#422e55',
    fontFamily: theme.fonts.display,
    fontSize: 19,
    fontWeight: '700',
    lineHeight: 22,
  },
  season: {
    position: 'absolute',
    zIndex: 2,
    right: 15,
    bottom: 14,
    width: 113,
    paddingVertical: 9,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#6d4f8247',
    borderRadius: 10,
    backgroundColor: 'rgba(213, 196, 226, 0.62)',
  },
  seasonLabel: {
    color: '#422e55',
    fontFamily: theme.fonts.bodyBlack,
    fontSize: 7,
    letterSpacing: 1.2,
  },
  seasonRank: {
    color: '#422e55',
    fontFamily: theme.fonts.display,
    fontSize: 20,
    lineHeight: 22,
    marginVertical: 2,
  },
  seasonNote: {
    color: '#422e55',
    fontFamily: theme.fonts.bodyBlack,
    fontSize: 7,
    letterSpacing: 1.2,
  },
  heading: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 13,
    paddingVertical: 20,
  },
  avatar: {
    width: 62,
    height: 62,
    borderRadius: 31,
    borderWidth: 6,
    borderColor: theme.colors.background,
    marginTop: -48,
    zIndex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: theme.fonts.bodyBlack,
    fontSize: 20,
    letterSpacing: -0.5,
  },
  onlineDot: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.colors.mint,
    borderWidth: 2,
    borderColor: theme.colors.background,
  },
  identity: {
    flex: 1,
    minWidth: 0,
  },
  nameLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  name: {
    flexShrink: 1,
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 24,
    letterSpacing: -0.6,
  },
  mint: {
    color: theme.colors.mint,
  },
  levelBadge: {
    paddingVertical: 4,
    paddingHorizontal: 7,
    borderWidth: 1,
    borderColor: '#52623f',
    borderRadius: 5,
    backgroundColor: '#26301f',
  },
  levelText: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodyBlack,
    fontSize: 7,
    letterSpacing: 0.8,
  },
  handle: {
    color: '#8b9980',
    fontFamily: theme.fonts.body,
    fontSize: 7,
    lineHeight: 12,
    marginTop: 6,
  },
  handleSep: {
    color: '#8b9980',
  },
  editBtn: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 33,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#41463c',
  },
  editLabel: {
    color: '#e1e5da',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 9,
  },
  progress: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: 12,
    rowGap: 9,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#30382b',
    borderRadius: 9,
    backgroundColor: '#1b2019',
  },
  progressMeta: {
    flex: 1,
    gap: 3,
  },
  progressLabel: {
    color: '#7f8b73',
    fontFamily: theme.fonts.bodyBlack,
    fontSize: 7,
    letterSpacing: 0.8,
  },
  progressXp: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 10,
  },
  progressRemain: {
    color: '#7f8b73',
    fontFamily: theme.fonts.bodyBlack,
    fontSize: 7,
    letterSpacing: 0.8,
    textAlign: 'right',
  },
  progressTrack: {
    width: '100%',
    height: 5,
    borderRadius: 10,
    backgroundColor: '#343b30',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 10,
    backgroundColor: theme.colors.mint,
  },
  stats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 8,
    marginTop: 12,
    marginBottom: 30,
  },
  statCard: {
    width: '48.5%',
    gap: 6,
    padding: 14,
    borderWidth: 1,
    borderColor: '#31382d',
    borderRadius: 10,
    backgroundColor: '#1c201c',
  },
  statLabel: {
    color: '#7e8977',
    fontFamily: theme.fonts.bodyBlack,
    fontSize: 7,
    letterSpacing: 0.7,
    textTransform: 'uppercase',
  },
  statValue: {
    color: theme.colors.text,
    fontFamily: theme.fonts.display,
    fontSize: 26,
    lineHeight: 28,
  },
  statHint: {
    color: '#9eb887',
    fontFamily: theme.fonts.body,
    fontSize: 8,
  },
  showcase: {
    gap: 15,
    marginBottom: 36,
  },
  formCard: {
    padding: 19,
    borderWidth: 1,
    borderColor: '#30382c',
    borderRadius: 13,
    backgroundColor: '#1b1f1b',
  },
  achievementPanel: {
    padding: 19,
    borderWidth: 1,
    borderColor: '#30382c',
    borderRadius: 13,
    backgroundColor: '#1b1f1b',
  },
  cardHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardHeadingCopy: {
    flex: 1,
    paddingRight: 10,
  },
  eyebrow: {
    color: '#8d938c',
    fontFamily: theme.fonts.bodyBlack,
    fontSize: 7,
    letterSpacing: 1.2,
  },
  eyebrowMint: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodyBlack,
    fontSize: 7,
    letterSpacing: 1.2,
  },
  cardTitle: {
    marginTop: 5,
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 18,
    letterSpacing: -0.4,
  },
  formResults: {
    flexDirection: 'row',
    gap: 7,
    marginVertical: 24,
  },
  formChip: {
    width: 31,
    height: 31,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formWin: {
    backgroundColor: theme.colors.mint,
  },
  formLoss: {
    backgroundColor: '#4a3d52',
  },
  formChipText: {
    fontFamily: theme.fonts.bodyBlack,
    fontSize: 10,
  },
  formWinText: {
    color: '#182012',
  },
  formLossText: {
    color: '#d2bbdf',
  },
  favoriteGame: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#30372d',
  },
  favoriteIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#2d3725',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteCopy: {
    flex: 1,
  },
  favoriteLabel: {
    color: '#75806f',
    fontFamily: theme.fonts.bodyBlack,
    fontSize: 6,
    letterSpacing: 0.8,
  },
  favoriteName: {
    marginTop: 4,
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 10,
  },
  favoriteRate: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.display,
    fontSize: 23,
  },
  achievementCount: {
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderRadius: 5,
    backgroundColor: '#2b3326',
  },
  achievementCountText: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodyBlack,
    fontSize: 8,
  },
  achievements: {
    gap: 10,
    marginTop: 17,
  },
  achievement: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderRadius: 9,
    padding: 18,
  },
  achievementIcon: {
    width: 34,
    height: 34,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  achievementCopy: {
    flex: 1,
  },
  achievementName: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 13,
  },
  achievementStatus: {
    color: '#a3aa98',
    fontFamily: theme.fonts.body,
    fontSize: 10,
    marginTop: 3,
  },
  achievementCheck: {
    marginLeft: 'auto',
  },
  historyHeading: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  historyTitle: {
    marginTop: 5,
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 18,
    letterSpacing: -0.4,
  },
  smallMuted: {
    color: '#89927d',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 7,
    letterSpacing: 0.8,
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
    fontSize: 10,
  },
  historyMeta: {
    color: '#89927d',
    fontFamily: theme.fonts.body,
    fontSize: 8,
    marginTop: 4,
  },
  historyScore: {
    alignItems: 'flex-end',
  },
  historyScoreValue: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 10,
  },
  historyScoreLabel: {
    color: '#89927d',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 6,
    letterSpacing: 1,
    marginTop: 3,
  },
  toast: {
    position: 'absolute',
    left: 18,
    right: 18,
    zIndex: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: '#5b7246',
    borderRadius: 10,
    backgroundColor: '#283a1e',
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  toastMark: {
    color: theme.colors.mint,
    fontSize: 12,
  },
  toastText: {
    flex: 1,
    color: '#e5f2d7',
    fontFamily: theme.fonts.body,
    fontSize: 12,
    lineHeight: 17,
  },
});
