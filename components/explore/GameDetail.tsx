import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AUCTION_DEFAULT_OPPONENT } from '../../constants/auction';
import { EXPLORE_COLOR } from '../../constants/explore';
import type { ExploreGame } from '../../constants/exploreGames';
import { theme } from '../../constants/theme';
import { ExploreArt } from './ExploreArt';
import { ExploreGlyph } from './ExploreGlyph';

type ViewMode = 'about' | 'rules' | 'random' | 'friend';

type Props = {
  game: ExploreGame;
  onClose: () => void;
};

const FRIENDS = ['Ece', 'Mert', 'Selin'] as const;

export function GameDetail({ game, onClose }: Props) {
  const insets = useSafeAreaInsets();
  const [view, setView] = useState<ViewMode>('about');
  const [opponent, setOpponent] = useState('');
  const [ready, setReady] = useState(false);
  const lobby = view === 'random' || view === 'friend';

  useEffect(() => {
    if (view !== 'random') return;
    const timer = setTimeout(() => setOpponent('Deniz'), 1200);
    return () => clearTimeout(timer);
  }, [view]);

  function openLobby(next: 'random' | 'friend') {
    setOpponent('');
    setReady(false);
    setView(next);
  }

  function startAuctionMatch(name: string) {
    onClose();
    router.push({
      pathname: '/auction',
      params: { opponent: name || AUCTION_DEFAULT_OPPONENT },
    });
  }

  const isAuctionDemo = game.id === 'auction';

  return (
    <Modal
      visible
      animationType="slide"
      transparent
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Kapat" />
      <View
        style={[
          styles.sheet,
          { paddingBottom: Math.max(insets.bottom, 16) },
        ]}
      >
        <View style={styles.handle} />
        <Pressable
          style={styles.close}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Oyun detayını kapat"
        >
          <ExploreGlyph name="close" size={18} color="#c8cec2" />
        </Pressable>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >
          <ExploreArt game={game} tall />
          <View style={styles.body}>
            <Text style={styles.kicker}>
              {game.category.toLocaleUpperCase('tr-TR')} · FUTBOL · 2 OYUNCU
            </Text>
            <Text style={styles.title}>
              {game.name}
              <Text style={styles.mint}>.</Text>
            </Text>

            {lobby ? (
              <>
                <Pressable
                  style={styles.back}
                  onPress={() => setView('about')}
                  accessibilityRole="button"
                >
                  <Text style={styles.backLabel}>← Oyunu tanımaya dön</Text>
                </Pressable>
                <Text style={styles.previewLabel}>OYUN ÖNCESİ ÖNİZLEME</Text>
                <Text style={styles.lobbyTitle}>
                  {view === 'random'
                    ? 'Rakibinle tanış.'
                    : 'Rekabeti arkadaşına taşı.'}
                </Text>
                <Text style={styles.copy}>
                  Bu alan eşleşme ve hazır olma deneyiminin demosudur. Gerçek
                  bağlantı veya davet oluşturulmaz.
                </Text>

                {view === 'friend' && !opponent ? (
                  <View style={styles.inviteList}>
                    {FRIENDS.map((name) => (
                      <Pressable
                        key={name}
                        style={styles.inviteRow}
                        onPress={() => setOpponent(name)}
                        accessibilityRole="button"
                      >
                        <View
                          style={[
                            styles.inviteAvatar,
                            { backgroundColor: EXPLORE_COLOR[game.color] },
                          ]}
                        >
                          <Text style={styles.inviteAvatarText}>{name[0]}</Text>
                        </View>
                        <View style={styles.inviteCopy}>
                          <Text style={styles.inviteName}>{name}</Text>
                          <Text style={styles.inviteMeta}>Deneme arkadaşı</Text>
                        </View>
                        <ExploreGlyph name="arrow" size={16} color="#9aa392" />
                      </Pressable>
                    ))}
                  </View>
                ) : null}

                {view === 'random' || opponent ? (
                  <>
                    <View style={styles.lobbyPlayers}>
                      <View style={styles.lobbyPlayer}>
                        <View style={styles.lobbyAvatar}>
                          <Text style={styles.lobbyAvatarText}>S</Text>
                        </View>
                        <Text style={styles.lobbyName}>Sen</Text>
                        <Text
                          style={[
                            styles.lobbyStatus,
                            ready && styles.lobbyReady,
                          ]}
                        >
                          {ready ? 'Hazır' : 'Hazır bekleniyor'}
                        </Text>
                      </View>
                      <Text style={styles.vs}>VS</Text>
                      <View style={styles.lobbyPlayer}>
                        <View style={[styles.lobbyAvatar, styles.lobbyRival]}>
                          <Text style={styles.lobbyAvatarText}>
                            {opponent ? opponent[0] : '?'}
                          </Text>
                        </View>
                        <Text style={styles.lobbyName}>
                          {opponent || 'Rakip aranıyor...'}
                        </Text>
                        <Text
                          style={[
                            styles.lobbyStatus,
                            !!opponent && styles.lobbyReady,
                          ]}
                        >
                          {opponent ? 'Hazır · Simülasyon' : 'Deneme eşleşmesi'}
                        </Text>
                      </View>
                    </View>

                    <Pressable
                      style={[
                        styles.readyButton,
                        ready && styles.readyChecked,
                        !opponent && styles.readyDisabled,
                      ]}
                      disabled={!opponent}
                      onPress={() => {
                        if (!opponent) return;
                        if (isAuctionDemo) {
                          startAuctionMatch(opponent);
                          return;
                        }
                        setReady(!ready);
                      }}
                      accessibilityRole="button"
                    >
                      {ready && !isAuctionDemo ? (
                        <>
                          <ExploreGlyph name="check" size={17} color="#1e2b15" />
                          <Text style={[styles.readyLabel, styles.readyLabelDark]}>
                            Hazırsın · Vazgeç
                          </Text>
                        </>
                      ) : (
                        <>
                          <Text style={styles.readyLabel}>Hazırım</Text>
                          <ExploreGlyph name="check" size={17} color="#c3f180" />
                        </>
                      )}
                    </Pressable>

                    {ready && opponent && !isAuctionDemo ? (
                      <View style={styles.lobbyNote} accessibilityRole="text">
                        <Text style={styles.lobbyNoteTitle}>
                          İkiniz de hazırsınız.
                        </Text>
                        <Text style={styles.lobbyNoteBody}>
                          Oynanış ekranı sonraki aşamada geliştirilecek. Şimdilik
                          diğer oyunları keşfedebilirsin.
                        </Text>
                        <Pressable
                          style={styles.lobbyNoteCta}
                          onPress={onClose}
                          accessibilityRole="button"
                        >
                          <Text style={styles.lobbyNoteCtaLabel}>Keşfet’e dön</Text>
                          <ExploreGlyph name="arrow" size={16} color="#c3f180" />
                        </Pressable>
                      </View>
                    ) : null}
                  </>
                ) : null}
              </>
            ) : (
              <>
                <Text style={styles.copy}>{game.summary}</Text>
                <View style={styles.facts}>
                  <View style={styles.fact}>
                    <ExploreGlyph name="people" size={16} color="#9aa392" />
                    <Text style={styles.factLabel}>Karşılıklı düello</Text>
                  </View>
                  <View style={styles.fact}>
                    <ExploreGlyph name="clock" size={16} color="#9aa392" />
                    <Text style={styles.factLabel}>~{game.duration} dk</Text>
                  </View>
                </View>

                <View style={styles.tabs} accessibilityRole="tablist">
                  {(['about', 'rules'] as const).map((v) => {
                    const active = view === v;
                    return (
                      <Pressable
                        key={v}
                        style={[styles.tab, active && styles.tabActive]}
                        onPress={() => setView(v)}
                        accessibilityRole="tab"
                        accessibilityState={{ selected: active }}
                      >
                        <Text
                          style={[styles.tabLabel, active && styles.tabLabelActive]}
                        >
                          {v === 'about' ? 'Nasıl oynanır?' : 'Kurallar'}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>

                <View style={styles.rules}>
                  {(view === 'about' ? game.steps : game.rules).map((text, i) => (
                    <View key={text} style={styles.ruleRow}>
                      <View style={styles.ruleIndex}>
                        {view === 'about' ? (
                          <Text style={styles.ruleIndexText}>
                            {`0${i + 1}`}
                          </Text>
                        ) : (
                          <ExploreGlyph name="check" size={14} color="#c3f180" />
                        )}
                      </View>
                      <Text style={styles.ruleText}>{text}</Text>
                    </View>
                  ))}
                </View>

                <View style={styles.win}>
                  <Text style={styles.winKicker}>PEKİ, KİM KAZANIR?</Text>
                  <Text style={styles.winBody}>{game.win}</Text>
                </View>

                <View style={styles.actions}>
                  <Pressable
                    style={styles.actionPrimary}
                    onPress={() => openLobby('random')}
                    accessibilityRole="button"
                  >
                    <ExploreGlyph name="shuffle" size={17} color="#1e2b15" />
                    <Text style={styles.actionPrimaryLabel}>Rastgele rakip</Text>
                  </Pressable>
                  <Pressable
                    style={styles.actionSecondary}
                    onPress={() => openLobby('friend')}
                    accessibilityRole="button"
                  >
                    <ExploreGlyph name="people" size={17} color="#e8ebe3" />
                    <Text style={styles.actionSecondaryLabel}>Arkadaşınla</Text>
                  </Pressable>
                </View>
                <Text style={styles.disclaimer}>
                  {isAuctionDemo
                    ? 'Tek cihaz demosu · Hazırım ile açık artırma başlar.'
                    : 'Eşleşme önizlemesi · Oynanış ekranları daha sonra eklenecek.'}
                </Text>
              </>
            )}
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(8, 10, 9, 0.72)',
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    maxHeight: '92%',
    backgroundColor: theme.colors.background,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    overflow: 'hidden',
    borderTopWidth: 1,
    borderColor: theme.explore.line,
  },
  handle: {
    alignSelf: 'center',
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#3a4038',
    marginTop: 10,
    marginBottom: 4,
  },
  close: {
    position: 'absolute',
    top: 14,
    right: 14,
    zIndex: 5,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(21,23,22,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    paddingBottom: 24,
  },
  body: {
    paddingHorizontal: 18,
    paddingTop: 16,
  },
  kicker: {
    color: theme.explore.muted,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 8,
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 28,
    letterSpacing: -1,
    marginBottom: 12,
  },
  mint: {
    color: theme.colors.mint,
  },
  copy: {
    color: '#a3aa9a',
    fontFamily: theme.fonts.body,
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 14,
  },
  facts: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 16,
  },
  fact: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  factLabel: {
    color: '#9aa392',
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 12,
  },
  tabs: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.explore.line,
  },
  tabActive: {
    backgroundColor: theme.colors.mint,
    borderColor: theme.colors.mint,
  },
  tabLabel: {
    color: '#9aa392',
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 12,
  },
  tabLabelActive: {
    color: '#1e2b15',
  },
  rules: {
    gap: 12,
    marginBottom: 16,
  },
  ruleRow: {
    flexDirection: 'row',
    gap: 10,
  },
  ruleIndex: {
    width: 28,
    alignItems: 'center',
    paddingTop: 2,
  },
  ruleIndexText: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.displayBlack,
    fontSize: 14,
  },
  ruleText: {
    flex: 1,
    color: '#c5cbc0',
    fontFamily: theme.fonts.body,
    fontSize: 13,
    lineHeight: 19,
  },
  win: {
    backgroundColor: theme.explore.panel,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.explore.line,
    padding: 14,
    marginBottom: 16,
  },
  winKicker: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 8,
    letterSpacing: 1.2,
    marginBottom: 6,
  },
  winBody: {
    color: '#e8ebe3',
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 13,
    lineHeight: 19,
  },
  actions: {
    gap: 10,
    marginBottom: 10,
  },
  actionPrimary: {
    height: 48,
    borderRadius: 10,
    backgroundColor: theme.colors.mint,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  actionPrimaryLabel: {
    color: '#1e2b15',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 14,
  },
  actionSecondary: {
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme.explore.line,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  actionSecondaryLabel: {
    color: '#e8ebe3',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 14,
  },
  disclaimer: {
    color: '#6f766c',
    fontFamily: theme.fonts.body,
    fontSize: 11,
    textAlign: 'center',
  },
  back: {
    marginBottom: 10,
  },
  backLabel: {
    color: '#9aa392',
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 13,
  },
  previewLabel: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 8,
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  lobbyTitle: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 22,
    letterSpacing: -0.6,
    marginBottom: 8,
  },
  inviteList: {
    gap: 8,
    marginBottom: 12,
  },
  inviteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.explore.line,
    backgroundColor: theme.explore.panel,
  },
  inviteAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inviteAvatarText: {
    color: '#1e2b15',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 14,
  },
  inviteCopy: { flex: 1 },
  inviteName: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 14,
  },
  inviteMeta: {
    color: theme.explore.muted,
    fontFamily: theme.fonts.body,
    fontSize: 11,
  },
  lobbyPlayers: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    gap: 8,
  },
  lobbyPlayer: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  lobbyAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: theme.colors.mint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lobbyRival: {
    backgroundColor: '#b9a2dc',
  },
  lobbyAvatarText: {
    color: '#1e2b15',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 18,
  },
  lobbyName: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 13,
    textAlign: 'center',
  },
  lobbyStatus: {
    color: theme.explore.muted,
    fontFamily: theme.fonts.body,
    fontSize: 11,
    textAlign: 'center',
  },
  lobbyReady: {
    color: theme.colors.mint,
  },
  vs: {
    color: theme.explore.muted,
    fontFamily: theme.fonts.displayBlack,
    fontSize: 14,
  },
  readyButton: {
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme.colors.mint,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 12,
  },
  readyChecked: {
    backgroundColor: theme.colors.mint,
    borderColor: theme.colors.mint,
  },
  readyDisabled: {
    opacity: 0.45,
  },
  readyLabel: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 14,
  },
  readyLabelDark: {
    color: '#1e2b15',
  },
  lobbyNote: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.explore.line,
    backgroundColor: theme.explore.panel,
    padding: 14,
    gap: 8,
  },
  lobbyNoteTitle: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 14,
  },
  lobbyNoteBody: {
    color: '#a3aa9a',
    fontFamily: theme.fonts.body,
    fontSize: 12,
    lineHeight: 18,
  },
  lobbyNoteCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  lobbyNoteCtaLabel: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 13,
  },
});
