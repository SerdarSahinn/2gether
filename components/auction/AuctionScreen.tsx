import { Ionicons } from '@expo/vector-icons';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AUCTION_BUDGET,
  AUCTION_GAME_NAME,
  AUCTION_MATCHING_MS,
  AUCTION_PLAYERS,
  AUCTION_ROUND_SECONDS,
  AUCTION_SQUAD_SIZE,
  opponentInitials,
} from '../../constants/auction';
import { theme } from '../../constants/theme';

type Phase = 'matching' | 'auction' | 'result';
type Side = 'you' | 'them';

type Props = {
  opponentName?: string;
  onExit: () => void;
};

function PlayAvatar({
  initials,
  color = 'green',
  size = 40,
}: {
  initials: string;
  color?: 'green' | 'purple';
  size?: number;
}) {
  const palette =
    color === 'purple'
      ? { bg: '#b3a0d0', ink: '#34224a' }
      : { bg: '#bfd3a1', ink: '#30372a' };

  return (
    <View
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: palette.bg,
        },
      ]}
    >
      <Text style={[styles.avatarText, { color: palette.ink, fontSize: size * 0.3 }]}>
        {initials}
      </Text>
      <View style={styles.onlineDot} />
    </View>
  );
}

export function AuctionScreen({
  opponentName = 'Deniz',
  onExit,
}: Props) {
  const insets = useSafeAreaInsets();
  const [opponent, setOpponent] = useState(opponentName);
  const [phase, setPhase] = useState<Phase>('matching');
  const [round, setRound] = useState(0);
  const [seconds, setSeconds] = useState(AUCTION_ROUND_SECONDS);
  const [bid, setBid] = useState(1);
  const [leader, setLeader] = useState<Side>('them');
  const [budget, setBudget] = useState<[number, number]>([
    AUCTION_BUDGET,
    AUCTION_BUDGET,
  ]);
  const [squads, setSquads] = useState<[number[], number[]]>([[], []]);
  const [activity, setActivity] = useState('Rakibin ilk teklifini verdi');
  const [exitOpen, setExitOpen] = useState(false);
  const loaderAnim = useRef(new Animated.Value(0)).current;
  const finishingRef = useRef(false);

  const start = useCallback((friend?: string) => {
    setOpponent(friend || opponentName || 'Deniz');
    setExitOpen(false);
    setPhase('matching');
    setRound(0);
    setSeconds(AUCTION_ROUND_SECONDS);
    setBid(1);
    setBudget([AUCTION_BUDGET, AUCTION_BUDGET]);
    setSquads([[], []]);
    setLeader('them');
    setActivity('Rakibin ilk teklifini verdi');
    finishingRef.current = false;
  }, [opponentName]);

  useEffect(() => {
    if (phase !== 'matching') return;
    const t = setTimeout(() => setPhase('auction'), AUCTION_MATCHING_MS);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'matching') {
      loaderAnim.setValue(0);
      return;
    }
    const loop = Animated.loop(
      Animated.timing(loaderAnim, {
        toValue: 1,
        duration: 1500,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [phase, loaderAnim]);

  const finishRound = useCallback(
    (winner: Side) => {
      if (finishingRef.current) return;
      finishingRef.current = true;

      setSquads((prev) => {
        const i = winner === 'you' ? 0 : 1;
        const next: [number[], number[]] = [
          i === 0 ? [...prev[0], round] : prev[0],
          i === 1 ? [...prev[1], round] : prev[1],
        ];

        setBudget((b) => [
          i === 0 ? b[0] - bid : b[0],
          i === 1 ? b[1] - bid : b[1],
        ] as [number, number]);

        if (round >= AUCTION_PLAYERS.length - 1) {
          setPhase('result');
          return next;
        }

        setActivity(
          `${AUCTION_PLAYERS[round].name}, ${
            winner === 'you' ? 'senin' : 'rakibinin'
          } kadrosunda!`,
        );
        setRound((r) => r + 1);
        setBid(1);
        setSeconds(AUCTION_ROUND_SECONDS);
        setLeader(next[1].length >= AUCTION_SQUAD_SIZE ? 'you' : 'them');
        finishingRef.current = false;
        return next;
      });
    },
    [bid, round],
  );

  useEffect(() => {
    if (phase !== 'auction') return;
    const t = setTimeout(() => {
      if (seconds <= 1) {
        let winner: Side = leader;
        if (squads[0].length >= AUCTION_SQUAD_SIZE || budget[0] < bid) {
          winner = 'them';
        }
        if (squads[1].length >= AUCTION_SQUAD_SIZE || budget[1] < bid) {
          winner = 'you';
        }
        finishRound(winner);
      } else {
        setSeconds((s) => s - 1);
        if (
          seconds === 8 &&
          leader === 'you' &&
          squads[1].length < AUCTION_SQUAD_SIZE &&
          budget[1] - (AUCTION_SQUAD_SIZE - squads[1].length - 1) >= bid + 1 &&
          bid < 5
        ) {
          setBid((b) => b + 1);
          setLeader('them');
          setActivity(`${opponent} teklifi yükseltti`);
        }
      }
    }, 1000);
    return () => clearTimeout(t);
  }, [
    phase,
    seconds,
    leader,
    bid,
    round,
    budget,
    squads,
    opponent,
    finishRound,
  ]);

  const player = AUCTION_PLAYERS[round];
  const totals = squads.map((s) =>
    s.reduce((sum, i) => sum + AUCTION_PLAYERS[i].rating, 0),
  );
  const won = totals[0] >= totals[1];
  const rivalInitials = opponentInitials(opponent);
  const canBid =
    leader !== 'you' &&
    squads[0].length < AUCTION_SQUAD_SIZE &&
    budget[0] - (AUCTION_SQUAD_SIZE - 1 - squads[0].length) >= bid + 1;

  const loaderTranslate = loaderAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-120, 180],
  });

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.playHeading}>
        <Pressable
          style={styles.iconButton}
          onPress={() => setExitOpen(true)}
          accessibilityRole="button"
          accessibilityLabel="Oyundan çık"
        >
          <Ionicons name="close" size={22} color="#e1e5da" />
        </Pressable>
        <View style={styles.headingCopy}>
          <Text style={styles.headingEyebrow}>2GETHER ARENA</Text>
          <Text style={styles.headingTitle}>{AUCTION_GAME_NAME}</Text>
        </View>
        <Text style={styles.prototypeBadge}>DENEME OYUNU</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(insets.bottom, 24) + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {phase === 'matching' ? (
          <View style={styles.matching}>
            <View style={styles.matchOrbit}>
              <PlayAvatar initials="DE" size={70} />
              <Text style={styles.vs}>VS</Text>
              <View style={styles.unknownAvatar}>
                <Text style={styles.unknownText}>?</Text>
              </View>
            </View>
            <Text style={styles.matchingEyebrow}>
              REKABETİN BAŞLAMASINA AZ KALDI
            </Text>
            <Text style={styles.matchingTitle}>
              Rakibin bulunuyor
              <Text style={styles.loadingDots}>...</Text>
            </Text>
            <Text style={styles.matchingSub}>
              Formanı giy, içindeki rekabeti uyandır.
            </Text>
            <View style={styles.matchingLoader}>
              <Animated.View
                style={[
                  styles.matchingLoaderBar,
                  { transform: [{ translateX: loaderTranslate }] },
                ]}
              />
            </View>
            <Text style={styles.matchingNote}>
              Gerçek zamanlı oyun simülasyonu
            </Text>
          </View>
        ) : null}

        {phase === 'auction' && player ? (
          <View style={styles.auctionLayout}>
            <View style={styles.auctionTop}>
              <View style={styles.duelist}>
                <PlayAvatar initials="DE" size={35} />
                <View>
                  <Text style={styles.duelistName}>Sen</Text>
                  <Text style={styles.duelistMeta}>
                    <Text style={styles.duelistStrong}>{budget[0]}</Text>
                    {' kredi · '}
                    {squads[0].length}/{AUCTION_SQUAD_SIZE} oyuncu
                  </Text>
                </View>
              </View>
              <Text style={styles.versus}>VS</Text>
              <View style={[styles.duelist, styles.duelistOpponent]}>
                <View style={styles.duelistOpponentCopy}>
                  <Text style={styles.duelistName}>{opponent}</Text>
                  <Text style={styles.duelistMeta}>
                    <Text style={styles.duelistStrong}>{budget[1]}</Text>
                    {' kredi · '}
                    {squads[1].length}/{AUCTION_SQUAD_SIZE} oyuncu
                  </Text>
                </View>
                <PlayAvatar
                  initials={rivalInitials}
                  color="purple"
                  size={35}
                />
              </View>
            </View>

            <View style={styles.auctionCenter}>
              <View style={styles.auctionInfo}>
                <Text style={styles.auctionInfoEyebrow}>
                  OYUNCU {round + 1} / {AUCTION_PLAYERS.length}
                </Text>
                <View
                  style={[
                    styles.timer,
                    seconds < 5 && styles.timerUrgent,
                  ]}
                >
                  <Ionicons
                    name="time-outline"
                    size={16}
                    color={seconds < 5 ? '#ff9c87' : '#e3edda'}
                  />
                  <Text
                    style={[
                      styles.timerText,
                      seconds < 5 && styles.timerTextUrgent,
                    ]}
                  >
                    00:{String(seconds).padStart(2, '0')}
                  </Text>
                </View>
              </View>

              <View style={styles.auctionPlayer} key={round}>
                <View style={styles.playerPlaceholder} />
                <View style={styles.auctionRating}>
                  <Text style={styles.auctionRatingNum}>{player.rating}</Text>
                  <Text style={styles.auctionRatingPos}>{player.position}</Text>
                </View>
                <View style={styles.shirtNumber}>
                  <Text style={styles.shirtNumberText}>{player.number}</Text>
                </View>
                <View style={styles.auctionPlayerName}>
                  <Text style={styles.playerCountry}>{player.country}</Text>
                  <Text style={styles.playerName}>{player.name}</Text>
                  <Text style={styles.playerSeries}>
                    {player.position}
                    <Text style={styles.playerSeriesSpark}> ✦ </Text>
                    ÖZEL SERİ
                  </Text>
                </View>
              </View>

              <View style={styles.bidStatus}>
                <Text style={styles.bidEyebrow}>GÜNCEL TEKLİF</Text>
                <Text style={styles.bidLine}>
                  <Text style={styles.bidValue}>{bid}</Text> kredi
                </Text>
                <Text
                  style={[
                    styles.bidLeader,
                    leader === 'you' && styles.bidLeaderYou,
                  ]}
                >
                  {leader === 'you'
                    ? 'En yüksek teklif sende.'
                    : `${opponent} önde.`}
                </Text>
              </View>

              <View style={styles.bidActions}>
                <Pressable
                  style={styles.secondaryButton}
                  onPress={() =>
                    finishRound(
                      leader === 'you' ||
                        squads[1].length >= AUCTION_SQUAD_SIZE ||
                        budget[1] < bid
                        ? 'you'
                        : 'them',
                    )
                  }
                  accessibilityRole="button"
                >
                  <Text style={styles.secondaryLabel}>
                    {leader === 'you' ? 'Teklifi kapat' : 'Pas geç'}
                  </Text>
                  <Ionicons name="chevron-forward" size={16} color="#e1e5da" />
                </Pressable>
                <Pressable
                  style={[
                    styles.primaryButton,
                    !canBid && styles.primaryDisabled,
                  ]}
                  disabled={!canBid}
                  onPress={() => {
                    setBid((b) => b + 1);
                    setLeader('you');
                    setSeconds((s) => Math.max(s, 6));
                    setActivity(
                      'Teklifin masada. Bakalım rakibin ne yapacak?',
                    );
                  }}
                  accessibilityRole="button"
                >
                  <Ionicons name="add" size={18} color="#1a2411" />
                  <Text style={styles.primaryLabel}>
                    {bid + 1} kredi teklif et
                  </Text>
                </Pressable>
              </View>

              <View style={styles.activityRow}>
                <View style={styles.activityDot} />
                <Text style={styles.activityText}>{activity}</Text>
              </View>
            </View>

            <View style={styles.squadPanels}>
              {squads.map((squad, index) => (
                <View style={styles.squadPanel} key={index}>
                  <View style={styles.squadHeading}>
                    <Text style={styles.squadTitle}>
                      {index === 0
                        ? 'Senin kadron'
                        : `${opponent}: rakip kadro`}
                    </Text>
                    <Text style={styles.squadCount}>
                      {squad.length}/{AUCTION_SQUAD_SIZE}
                    </Text>
                  </View>
                  {Array.from({ length: AUCTION_SQUAD_SIZE }, (_, i) => {
                    const idx = squad[i];
                    if (idx !== undefined) {
                      const p = AUCTION_PLAYERS[idx];
                      return (
                        <View style={styles.squadPlayer} key={i}>
                          <Text style={styles.squadRating}>{p.rating}</Text>
                          <View style={styles.squadPlayerMeta}>
                            <Text style={styles.squadPlayerName}>{p.name}</Text>
                            <Text style={styles.squadPlayerPos}>
                              {p.position}
                            </Text>
                          </View>
                          <Ionicons
                            name="checkmark"
                            size={14}
                            color="#81996b"
                          />
                        </View>
                      );
                    }
                    return (
                      <View style={styles.squadEmpty} key={i}>
                        <Ionicons name="add" size={13} color="#536c42" />
                        <Text style={styles.squadEmptyText}>
                          Sıradaki yıldızın
                        </Text>
                      </View>
                    );
                  })}
                </View>
              ))}
            </View>
          </View>
        ) : null}

        {phase === 'result' ? (
          <View style={styles.result}>
            <View style={[styles.resultMedal, !won && styles.resultMedalLoss]}>
              <Ionicons
                name={won ? 'trophy' : 'flash'}
                size={52}
                color={won ? '#304e1c' : '#483359'}
              />
              <Text style={styles.resultSpark}>✦</Text>
            </View>
            <Text style={styles.resultEyebrow}>İYİ OLAN KAZANDI.</Text>
            <Text style={styles.resultTitle}>
              {won ? 'Bu oyun senin!' : 'Rövanşta görüşürüz.'}
            </Text>
            <Text style={styles.resultSub}>
              {won
                ? 'İşte buna oyun zekâsı denir. Tadını çıkar.'
                : 'Her düello yeni bir hikâye. Sıradaki senin olabilir.'}
            </Text>

            <View style={styles.resultScore}>
              <View style={styles.resultScoreSide}>
                <PlayAvatar initials="DE" size={40} />
                <Text style={styles.resultScoreName}>Sen</Text>
                <Text style={styles.resultScoreValue}>{totals[0]}</Text>
              </View>
              <Text style={styles.resultVs}>VS</Text>
              <View style={styles.resultScoreSide}>
                <PlayAvatar
                  initials={rivalInitials}
                  color="purple"
                  size={40}
                />
                <Text style={styles.resultScoreName}>{opponent}</Text>
                <Text style={styles.resultScoreValue}>{totals[1]}</Text>
              </View>
            </View>

            <View style={styles.resultSquads}>
              {squads.map((s, i) => (
                <View style={styles.resultSquadCol} key={i}>
                  <Text style={styles.resultSquadTitle}>
                    {i === 0 ? 'Senin kadron' : 'Rakip kadro'}
                  </Text>
                  {s.map((p) => (
                    <View style={styles.resultSquadRow} key={p}>
                      <Text style={styles.resultSquadName}>
                        {AUCTION_PLAYERS[p].name}
                      </Text>
                      <Text style={styles.resultSquadRating}>
                        {AUCTION_PLAYERS[p].rating}
                      </Text>
                    </View>
                  ))}
                  <Text style={styles.resultBudget}>
                    Kalan bütçe: {budget[i]} kredi
                  </Text>
                </View>
              ))}
            </View>

            <View style={styles.rewardPill}>
              <Ionicons name="flash" size={16} color={theme.colors.mint} />
              <Text style={styles.rewardText}>
                +{won ? '50' : '15'} deneyim puanı
              </Text>
              <Text style={styles.rewardTag}>DENEME MAÇI</Text>
            </View>

            <View style={styles.resultActions}>
              <Pressable
                style={styles.primaryButton}
                onPress={() => start(opponent)}
                accessibilityRole="button"
              >
                <Text style={styles.primaryLabel}>Rövanş yap</Text>
                <Ionicons name="flash" size={18} color="#1a2411" />
              </Pressable>
              <Pressable
                style={styles.secondaryButton}
                onPress={onExit}
                accessibilityRole="button"
              >
                <Text style={styles.secondaryLabel}>Oyun alanına dön</Text>
                <Ionicons name="arrow-forward" size={16} color="#e1e5da" />
              </Pressable>
            </View>
          </View>
        ) : null}
      </ScrollView>

      <Modal
        visible={exitOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setExitOpen(false)}
        statusBarTranslucent
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setExitOpen(false)}
          accessibilityLabel="Kapat"
        />
        <View
          style={[
            styles.modalSheet,
            { paddingBottom: Math.max(insets.bottom, 20) },
          ]}
        >
          <Text style={styles.modalEyebrow}>KÜÇÜK BİR MOLA?</Text>
          <Text style={styles.modalTitle}>Oyundan çıkıyor musun?</Text>
          <Text style={styles.modalCopy}>
            Bu deneme maçındaki ilerlemen sıfırlanacak.
          </Text>
          <Pressable
            style={styles.primaryButton}
            onPress={() => setExitOpen(false)}
            accessibilityRole="button"
          >
            <Text style={styles.primaryLabel}>Oyuna devam et</Text>
            <Ionicons name="arrow-forward" size={16} color="#1a2411" />
          </Pressable>
          <Pressable
            style={[styles.secondaryButton, styles.modalSecondary]}
            onPress={() => {
              setExitOpen(false);
              onExit();
            }}
            accessibilityRole="button"
          >
            <Text style={styles.secondaryLabel}>Oyun alanına dön</Text>
          </Pressable>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  playHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 21,
    paddingBottom: 17,
    borderBottomWidth: 1,
    borderBottomColor: '#34412b',
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headingCopy: {
    flex: 1,
  },
  headingEyebrow: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 6,
    letterSpacing: 1,
    color: theme.colors.mint,
  },
  headingTitle: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 12,
    color: '#eef2e8',
    marginTop: 4,
  },
  prototypeBadge: {
    marginLeft: 'auto',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 5,
    letterSpacing: 0.6,
    color: '#a7b797',
    borderWidth: 1,
    borderColor: '#435335',
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 5,
    overflow: 'hidden',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 21,
    paddingTop: 8,
  },
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  avatarText: {
    fontFamily: theme.fonts.bodyBlack,
    letterSpacing: -0.5,
  },
  onlineDot: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.mint,
    borderWidth: 2,
    borderColor: '#1b1e1b',
  },
  matching: {
    paddingVertical: 100,
    alignItems: 'center',
  },
  matchOrbit: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 25,
    marginBottom: 50,
  },
  vs: {
    fontFamily: theme.fonts.displayItalic,
    color: '#a8bc96',
    fontSize: 27,
  },
  unknownAvatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#40334b',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#a38ab8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unknownText: {
    fontFamily: theme.fonts.bodyBlack,
    fontSize: 23,
    color: '#bca0d5',
  },
  matchingEyebrow: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 7,
    letterSpacing: 1,
    color: theme.colors.mint,
  },
  matchingTitle: {
    fontFamily: theme.fonts.display,
    fontSize: 27,
    color: '#f2f6ec',
    marginTop: 18,
    textAlign: 'center',
  },
  loadingDots: {
    color: theme.colors.mint,
  },
  matchingSub: {
    fontFamily: theme.fonts.body,
    fontSize: 11,
    color: '#98a58b',
    marginTop: 13,
    marginBottom: 30,
    textAlign: 'center',
  },
  matchingLoader: {
    width: 180,
    height: 3,
    borderRadius: 5,
    backgroundColor: '#303d26',
    overflow: 'hidden',
    marginBottom: 20,
  },
  matchingLoaderBar: {
    width: '70%',
    height: '100%',
    backgroundColor: theme.colors.mint,
  },
  matchingNote: {
    fontFamily: theme.fonts.body,
    fontSize: 9,
    color: '#647755',
  },
  auctionLayout: {
    maxWidth: 850,
    width: '100%',
    alignSelf: 'center',
  },
  auctionTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 22,
  },
  duelist: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  duelistOpponent: {
    justifyContent: 'flex-end',
  },
  duelistOpponentCopy: {
    alignItems: 'flex-end',
  },
  duelistName: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 12,
    color: '#eef2e8',
    marginBottom: 4,
  },
  duelistMeta: {
    fontFamily: theme.fonts.body,
    fontSize: 8,
    color: '#91a37f',
  },
  duelistStrong: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 16,
    color: theme.colors.mint,
  },
  versus: {
    fontFamily: theme.fonts.displayItalic,
    fontSize: 20,
    color: '#68785a',
    marginHorizontal: 6,
  },
  auctionCenter: {
    maxWidth: 340,
    width: '100%',
    alignSelf: 'center',
  },
  auctionInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 17,
  },
  auctionInfoEyebrow: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 8,
    letterSpacing: 0.8,
    color: '#9bab8b',
  },
  timer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    borderWidth: 1,
    borderColor: '#455936',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  timerUrgent: {
    borderColor: '#80533f',
  },
  timerText: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 12,
    color: '#e3edda',
    fontVariant: ['tabular-nums'],
  },
  timerTextUrgent: {
    color: '#ff9c87',
  },
  auctionPlayer: {
    width: 230,
    height: 272,
    borderRadius: 15,
    backgroundColor: '#c4ee8d',
    alignSelf: 'center',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#e3f9c7',
    position: 'relative',
  },
  playerPlaceholder: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#c4ee8d',
  },
  auctionRating: {
    position: 'absolute',
    top: 17,
    left: 17,
  },
  auctionRatingNum: {
    fontFamily: theme.fonts.displayBlack,
    fontSize: 50,
    lineHeight: 50,
    color: '#263a19',
  },
  auctionRatingPos: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 6,
    letterSpacing: 0.7,
    color: '#263a19',
    marginTop: 4,
  },
  shirtNumber: {
    position: 'absolute',
    top: 23,
    right: 15,
    width: 25,
    height: 25,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#496c31',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shirtNumberText: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 10,
    color: '#263a19',
  },
  auctionPlayerName: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingTop: 45,
    paddingHorizontal: 20,
    paddingBottom: 18,
    backgroundColor: 'rgba(185, 228, 128, 0.92)',
  },
  playerCountry: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 7,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: '#263a19',
  },
  playerName: {
    fontFamily: theme.fonts.displayItalic,
    fontSize: 28,
    textTransform: 'uppercase',
    color: '#263a19',
  },
  playerSeries: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 7,
    letterSpacing: 0.7,
    color: '#263a19',
  },
  playerSeriesSpark: {
    color: '#3d5a24',
  },
  bidStatus: {
    alignItems: 'center',
    marginVertical: 19,
  },
  bidEyebrow: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 8,
    letterSpacing: 1,
    color: '#869c72',
  },
  bidLine: {
    fontFamily: theme.fonts.body,
    fontSize: 13,
    color: '#9fb38c',
    marginVertical: 4,
  },
  bidValue: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 35,
    color: '#eef6e7',
  },
  bidLeader: {
    fontFamily: theme.fonts.body,
    fontSize: 10,
    color: '#bda6d2',
  },
  bidLeaderYou: {
    color: theme.colors.mint,
  },
  bidActions: {
    flexDirection: 'row',
    gap: 10,
  },
  primaryButton: {
    flex: 1,
    minHeight: 47,
    borderRadius: 7,
    backgroundColor: theme.colors.mint,
    borderWidth: 1,
    borderColor: theme.colors.mint,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 12,
  },
  primaryDisabled: {
    opacity: 0.4,
  },
  primaryLabel: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 10,
    color: '#1a2411',
  },
  secondaryButton: {
    flex: 1,
    minHeight: 47,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#41463c',
    backgroundColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 12,
  },
  secondaryLabel: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 10,
    color: '#e1e5da',
  },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    marginTop: 18,
    marginBottom: 30,
    minHeight: 20,
  },
  activityDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#9a7db4',
  },
  activityText: {
    fontFamily: theme.fonts.body,
    fontSize: 8,
    lineHeight: 13,
    color: '#829872',
    textAlign: 'center',
  },
  squadPanels: {
    flexDirection: 'row',
    gap: 12,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#35472a',
  },
  squadPanel: {
    flex: 1,
    backgroundColor: '#1c2418',
    borderWidth: 1,
    borderColor: '#35462b',
    borderRadius: 10,
    paddingVertical: 13,
    paddingHorizontal: 10,
  },
  squadHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    gap: 4,
  },
  squadTitle: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 9,
    color: '#e8eee0',
    flex: 1,
  },
  squadCount: {
    fontFamily: theme.fonts.body,
    fontSize: 8,
    color: '#879f73',
  },
  squadPlayer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#314128',
  },
  squadRating: {
    fontFamily: theme.fonts.display,
    fontSize: 21,
    color: theme.colors.mint,
    width: 20,
  },
  squadPlayerMeta: {
    flex: 1,
  },
  squadPlayerName: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 8,
    color: '#e8eee0',
  },
  squadPlayerPos: {
    fontFamily: theme.fonts.body,
    fontSize: 5,
    color: '#869e73',
    marginTop: 3,
  },
  squadEmpty: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#2f4125',
    borderStyle: 'dashed',
  },
  squadEmptyText: {
    fontFamily: theme.fonts.body,
    fontSize: 7,
    color: '#536c42',
  },
  result: {
    marginTop: 45,
    alignItems: 'center',
  },
  resultMedal: {
    width: 105,
    height: 105,
    borderRadius: 30,
    backgroundColor: '#c4ed8e',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-8deg' }],
    marginBottom: 35,
  },
  resultMedalLoss: {
    backgroundColor: '#b7a0cc',
  },
  resultSpark: {
    position: 'absolute',
    top: -17,
    right: -12,
    fontSize: 42,
    color: '#e7ffc9',
  },
  resultEyebrow: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 8,
    letterSpacing: 1,
    color: theme.colors.mint,
  },
  resultTitle: {
    fontFamily: theme.fonts.display,
    fontSize: 31,
    color: '#f2f6ec',
    marginTop: 12,
    textAlign: 'center',
  },
  resultSub: {
    fontFamily: theme.fonts.body,
    fontSize: 10,
    lineHeight: 17,
    color: '#8da379',
    marginTop: 14,
    marginBottom: 14,
    textAlign: 'center',
    paddingHorizontal: 12,
  },
  resultScore: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 50,
    marginVertical: 32,
  },
  resultScoreSide: {
    alignItems: 'center',
    gap: 9,
  },
  resultScoreName: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 11,
    color: '#e8eee0',
  },
  resultScoreValue: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 34,
    color: theme.colors.mint,
  },
  resultVs: {
    fontFamily: theme.fonts.displayItalic,
    fontSize: 23,
    color: '#698457',
  },
  resultSquads: {
    flexDirection: 'row',
    gap: 20,
    width: '100%',
    borderWidth: 1,
    borderColor: '#3a502c',
    backgroundColor: '#202c19',
    paddingVertical: 17,
    paddingHorizontal: 13,
    borderRadius: 12,
  },
  resultSquadCol: {
    flex: 1,
  },
  resultSquadTitle: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 10,
    color: '#e8eee0',
    marginBottom: 15,
  },
  resultSquadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 12,
  },
  resultSquadName: {
    fontFamily: theme.fonts.body,
    fontSize: 8,
    color: '#b8c9aa',
    flex: 1,
    paddingRight: 6,
  },
  resultSquadRating: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 8,
    color: theme.colors.mint,
  },
  resultBudget: {
    fontFamily: theme.fonts.body,
    fontSize: 6,
    color: '#7a9567',
    marginTop: 18,
  },
  rewardPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#3a522a',
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginVertical: 25,
  },
  rewardText: {
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 10,
    color: theme.colors.mint,
  },
  rewardTag: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 6,
    color: '#829c70',
    marginLeft: 8,
  },
  resultActions: {
    width: '100%',
    gap: 11,
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(8, 11, 8, 0.72)',
  },
  modalSheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#1c211b',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderWidth: 1,
    borderColor: '#35412d',
    paddingHorizontal: 22,
    paddingTop: 24,
    gap: 12,
  },
  modalEyebrow: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 8,
    letterSpacing: 1,
    color: theme.colors.mint,
  },
  modalTitle: {
    fontFamily: theme.fonts.display,
    fontSize: 28,
    color: '#f2f6ec',
  },
  modalCopy: {
    fontFamily: theme.fonts.body,
    fontSize: 12,
    color: '#98a58b',
    marginBottom: 8,
  },
  modalSecondary: {
    marginBottom: 8,
  },
});
