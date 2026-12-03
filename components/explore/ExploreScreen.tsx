import { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  EXPLORE_FILTERS,
  EXPLORE_SORTS,
  FEATURE_PURPLE,
  FEATURE_PURPLE_INK,
  type ExploreFilter,
  type ExploreSort,
  type ExploreUniverse,
} from '../../constants/explore';
import { exploreGames, type ExploreGame } from '../../constants/exploreGames';
import { theme } from '../../constants/theme';
import { ExploreArt } from './ExploreArt';
import { ExploreGlyph } from './ExploreGlyph';
import { GameDetail } from './GameDetail';

type Props = {
  bottomPad?: number;
  initialCategory?: string;
};

const COMING = [
  { n: '01', title: 'Müzik', line: 'İlk notada tanır mısın?', art: '♫' },
  { n: '02', title: 'Sinema', line: 'Bu sahneyi unutmadın.', art: '▷' },
  { n: '03', title: 'Genel kültür', line: 'Her konuda bir iddian var.', art: '✳' },
] as const;

function normalized(s: string) {
  return s
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i');
}

export function ExploreScreen({
  bottomPad = 110,
  initialCategory = 'Tümü',
}: Props) {
  const insets = useSafeAreaInsets();
  const [universe, setUniverse] = useState<ExploreUniverse>(
    initialCategory === 'Yakında' ? 'Yakında' : 'Futbol',
  );
  const [filter, setFilter] = useState<ExploreFilter>('Tümü');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<ExploreSort>('Önerilen');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selected, setSelected] = useState<ExploreGame | null>(null);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [surprise, setSurprise] = useState('');
  const [sortOpen, setSortOpen] = useState(false);

  const shown = useMemo(() => {
    const list = exploreGames.filter(
      (g) =>
        (filter === 'Tümü' || g.category === filter) &&
        (!onlyFavorites || favorites.includes(g.id)) &&
        normalized(`${g.name} ${g.line} ${g.category}`).includes(
          normalized(query),
        ),
    );
    if (sort === 'En kısa') {
      return [...list].sort((a, b) => a.duration - b.duration);
    }
    if (sort === 'A–Z') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name, 'tr'));
    }
    return list;
  }, [favorites, filter, onlyFavorites, query, sort]);

  function reset() {
    setFilter('Tümü');
    setQuery('');
    setOnlyFavorites(false);
  }

  function toggleFavorite(id: string) {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: bottomPad + insets.bottom, paddingTop: insets.top + 12 },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.heading}>
          <View style={styles.headingCopy}>
            <View style={styles.kickerRow}>
              <View style={styles.kickerDot} />
              <Text style={styles.kicker}>AYNI REKABET. 11 FARKLI HİKÂYE.</Text>
            </View>
            <Text style={styles.h1}>
              Oyununu bul<Text style={styles.mint}>.</Text>
            </Text>
            <Text style={styles.sub}>
              Bilgini konuştur. Sezgine güven. Rakibine fark at.
            </Text>
          </View>
          <Pressable
            style={styles.surprise}
            onPress={() => {
              const options = shown.length ? shown : exploreGames;
              const game = options[Math.floor(Math.random() * options.length)];
              setSurprise(game.id);
              setSelected(game);
            }}
            accessibilityRole="button"
            accessibilityLabel="Benim için seç"
          >
            <ExploreGlyph name="shuffle" size={17} color="#1e2b15" />
            <Text style={styles.surpriseLabel}>Benim için seç</Text>
          </Pressable>
        </View>

        <View style={styles.universes} accessibilityRole="tablist">
          <Pressable
            style={[styles.universeBtn, universe === 'Futbol' && styles.universeActive]}
            onPress={() => setUniverse('Futbol')}
            accessibilityRole="button"
            accessibilityState={{ selected: universe === 'Futbol' }}
          >
            <Text style={styles.universeIcon}>◉</Text>
            <Text
              style={[
                styles.universeLabel,
                universe === 'Futbol' && styles.universeLabelActive,
              ]}
            >
              Futbol
            </Text>
            <Text style={styles.universeSmall}>11</Text>
          </Pressable>
          <Pressable
            style={[styles.universeBtn, universe === 'Yakında' && styles.universeActive]}
            onPress={() => setUniverse('Yakında')}
            accessibilityRole="button"
            accessibilityState={{ selected: universe === 'Yakında' }}
          >
            <Text style={styles.universeIcon}>✳</Text>
            <Text
              style={[
                styles.universeLabel,
                universe === 'Yakında' && styles.universeLabelActive,
              ]}
            >
              Yeni evrenler
            </Text>
            <Text style={styles.universeSmall}>YAKINDA</Text>
          </Pressable>
          <Text style={styles.universeCaption}>OYUN BÜYÜR. REKABET AYNI KALIR.</Text>
        </View>

        {universe === 'Futbol' ? (
          <>
            <View style={styles.feature}>
              <View style={styles.featureCopy}>
                <Text style={styles.featureKicker}>
                  KLASİK OYUN. YEPYENİ BİR HAMLE.
                </Text>
                <Text style={styles.featureTitle}>
                  BİLDİĞİN XOX.{'\n'}
                  <Text style={styles.featureEm}>BİLMEDİĞİN REKABET.</Text>
                </Text>
                <Text style={styles.featureBody}>
                  İki kriter. Bir doğru isim. Üçlü yapmadan önce rakibinin planını
                  boz.
                </Text>
                <Pressable
                  style={styles.featureCta}
                  onPress={() => setSelected(exploreGames[4])}
                  accessibilityRole="button"
                >
                  <Text style={styles.featureCtaLabel}>Futbol XOX’u keşfet</Text>
                  <ExploreGlyph name="arrow" size={18} color="#1e2b15" />
                </Pressable>
                <Text style={styles.featureMeta}>
                  STRATEJİ  ·  2 OYUNCU  ·  ~3 DK
                </Text>
              </View>
              <View style={styles.featureArt}>
                <ExploreArt game={exploreGames[4]} />
                <View style={styles.featureSticker}>
                  <Text style={styles.featureStickerText}>
                    BİLGİ + HAMLE = ZAFER
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.catalogHeading}>
              <View>
                <Text style={styles.kicker}>REKABET MENÜSÜ</Text>
                <Text style={styles.h2}>
                  Bugün ne oynuyoruz<Text style={styles.mint}>?</Text>
                </Text>
              </View>
              <Text style={styles.total}>
                {exploreGames.length} oyun · Hepsi iki kişilik
              </Text>
            </View>

            <View style={styles.searchRow}>
              <View style={styles.search}>
                <ExploreGlyph name="search" size={18} color="#8d938c" />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Bir oyun, bir yetenek ara..."
                  placeholderTextColor="#6f766c"
                  value={query}
                  onChangeText={setQuery}
                  accessibilityLabel="Oyun ara"
                  returnKeyType="search"
                />
                {query ? (
                  <Pressable
                    onPress={() => setQuery('')}
                    accessibilityLabel="Aramayı temizle"
                    hitSlop={8}
                  >
                    <ExploreGlyph name="close" size={16} color="#8d938c" />
                  </Pressable>
                ) : null}
              </View>
              <Pressable
                style={[
                  styles.favFilter,
                  onlyFavorites && styles.favFilterActive,
                ]}
                onPress={() => setOnlyFavorites(!onlyFavorites)}
                accessibilityRole="button"
                accessibilityState={{ selected: onlyFavorites }}
              >
                <ExploreGlyph
                  name="heart"
                  size={17}
                  color={onlyFavorites ? '#1e2b15' : '#c8cec2'}
                />
                <Text
                  style={[
                    styles.favFilterLabel,
                    onlyFavorites && styles.favFilterLabelActive,
                  ]}
                >
                  Favorilerim
                </Text>
                {favorites.length > 0 ? (
                  <Text
                    style={[
                      styles.favCount,
                      onlyFavorites && styles.favCountActive,
                    ]}
                  >
                    {favorites.length}
                  </Text>
                ) : null}
              </Pressable>
            </View>

            <View style={styles.filterRow}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filters}
              >
                {EXPLORE_FILTERS.map((f) => {
                  const active = filter === f;
                  return (
                    <Pressable
                      key={f}
                      style={[styles.filterChip, active && styles.filterChipActive]}
                      onPress={() => setFilter(f)}
                      accessibilityRole="button"
                      accessibilityState={{ selected: active }}
                    >
                      <Text
                        style={[
                          styles.filterLabel,
                          active && styles.filterLabelActive,
                        ]}
                      >
                        {f}
                      </Text>
                      {f === 'Tümü' ? (
                        <Text
                          style={[
                            styles.filterSmall,
                            active && styles.filterSmallActive,
                          ]}
                        >
                          11
                        </Text>
                      ) : null}
                    </Pressable>
                  );
                })}
              </ScrollView>
              <View style={styles.sortWrap}>
                <Pressable
                  style={styles.sort}
                  onPress={() => setSortOpen((v) => !v)}
                  accessibilityRole="button"
                  accessibilityLabel="Oyunları sırala"
                >
                  <Text style={styles.sortLabel}>{sort}</Text>
                  <Text style={styles.sortCaret}>{sortOpen ? '▴' : '▾'}</Text>
                </Pressable>
                {sortOpen ? (
                  <View style={styles.sortMenu}>
                    {EXPLORE_SORTS.map((s) => (
                      <Pressable
                        key={s}
                        style={styles.sortOption}
                        onPress={() => {
                          setSort(s);
                          setSortOpen(false);
                        }}
                      >
                        <Text
                          style={[
                            styles.sortOptionLabel,
                            sort === s && styles.mint,
                          ]}
                        >
                          {s}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                ) : null}
              </View>
            </View>

            <Text style={styles.searchCount} accessibilityLiveRegion="polite">
              {shown.length} oyun
              {onlyFavorites
                ? ' · Bu oturumdaki favorilerin'
                : query
                  ? ` · “${query}” için`
                  : ' · Rakibinle aynı soru, aynı şans.'}
            </Text>

            <View style={styles.grid}>
              {shown.map((g) => {
                const saved = favorites.includes(g.id);
                return (
                  <View
                    key={g.id}
                    style={[
                      styles.game,
                      surprise === g.id && styles.surprised,
                    ]}
                  >
                    <Pressable
                      style={styles.cardMain}
                      onPress={() => setSelected(g)}
                      accessibilityRole="button"
                      accessibilityLabel={`${g.name}: oyunu ve kuralları keşfet`}
                    >
                      <ExploreArt game={g} />
                      <View style={styles.gameCopy}>
                        <Text style={styles.cardCategory}>
                          {g.category.toLocaleUpperCase('tr-TR')}
                        </Text>
                        <Text style={styles.gameName}>{g.name}</Text>
                        <Text style={styles.gameLine}>{g.line}</Text>
                        <View style={styles.cardMeta}>
                          <View style={styles.metaItem}>
                            <ExploreGlyph name="people" size={13} color="#9aa392" />
                            <Text style={styles.metaText}>2 oyuncu</Text>
                          </View>
                          <View style={styles.metaItem}>
                            <ExploreGlyph name="clock" size={13} color="#9aa392" />
                            <Text style={styles.metaText}>~{g.duration} dk</Text>
                          </View>
                          <View style={styles.metaGo}>
                            <ExploreGlyph name="arrow" size={17} color="#d5ddc8" />
                          </View>
                        </View>
                      </View>
                    </Pressable>
                    <Pressable
                      style={[styles.save, saved && styles.saved]}
                      onPress={() => toggleFavorite(g.id)}
                      accessibilityRole="button"
                      accessibilityState={{ selected: saved }}
                      accessibilityLabel={`${g.name} ${
                        saved ? 'favorilerden çıkar' : 'favorilere ekle'
                      }`}
                    >
                      <ExploreGlyph
                        name="heart"
                        size={16}
                        color={saved ? '#1e2b15' : '#c8cec2'}
                      />
                    </Pressable>
                  </View>
                );
              })}
            </View>

            {!shown.length ? (
              <View style={styles.empty}>
                <ExploreGlyph
                  name={onlyFavorites ? 'heart' : 'search'}
                  size={35}
                  color="#6f766c"
                />
                <Text style={styles.emptyTitle}>
                  {onlyFavorites && !favorites.length
                    ? 'Favori oyunun hangisi?'
                    : 'Bu aramada oyun yok.'}
                </Text>
                <Text style={styles.emptyBody}>
                  {onlyFavorites && !favorites.length
                    ? 'Kartlardaki kalbe dokun, kendi rekabet listeni oluştur.'
                    : 'Başka bir kelime veya oyun türü dene.'}
                </Text>
                <Pressable
                  style={styles.emptyCta}
                  onPress={reset}
                  accessibilityRole="button"
                >
                  <Text style={styles.emptyCtaLabel}>Tüm oyunları göster</Text>
                  <ExploreGlyph name="arrow" size={16} color="#1e2b15" />
                </Pressable>
              </View>
            ) : null}

            <Text style={styles.catalogNote}>
              Süreler örnek oturum tahminidir. Favoriler yalnızca bu oturumda
              tutulur. Oynanış ekranları geliştirme aşamasındadır.
            </Text>

            <Pressable
              style={styles.nextWorlds}
              onPress={() => setUniverse('Yakında')}
              accessibilityRole="button"
            >
              <View style={styles.nextCopy}>
                <Text style={styles.kicker}>BU SADECE İLK SEZON.</Text>
                <Text style={styles.nextTitle}>
                  Futbolun ötesinde de{'\n'}çok iyi rakibiz
                  <Text style={styles.mint}>.</Text>
                </Text>
                <Text style={styles.nextBody}>
                  Müzik, sinema ve yeni oyun evrenleri yolda.
                </Text>
              </View>
              <Text style={styles.worldStar}>✳</Text>
              <View style={styles.worldArrow}>
                <ExploreGlyph name="arrow" size={23} color="#c3f180" />
              </View>
            </Pressable>
          </>
        ) : (
          <View style={styles.coming}>
            <Text style={styles.kicker}>REKABETİN SINIRI YOK.</Text>
            <Text style={styles.comingTitle}>
              Yeni evrenler.{'\n'}
              <Text style={styles.featureEm}>Aynı heyecan.</Text>
            </Text>
            <Text style={styles.comingBody}>
              Şimdilik sahadayız. Yakında her bildiğin, bir meydan okuma.
            </Text>
            <View style={styles.comingGrid}>
              {COMING.map((w) => (
                <View key={w.n} style={styles.comingCard}>
                  <Text style={styles.comingArt}>{w.art}</Text>
                  <Text style={styles.comingTag}>YAKINDA / {w.n}</Text>
                  <Text style={styles.comingName}>{w.title}</Text>
                  <Text style={styles.comingLine}>{w.line}</Text>
                </View>
              ))}
            </View>
            <Pressable
              style={styles.comingCta}
              onPress={() => setUniverse('Futbol')}
              accessibilityRole="button"
            >
              <Text style={styles.comingCtaLabel}>Şimdilik sahaya dönelim</Text>
              <ExploreGlyph name="arrow" size={18} color="#1e2b15" />
            </Pressable>
            <Text style={styles.comingNote}>
              Bu kategoriler henüz oynanabilir değildir.
            </Text>
          </View>
        )}
      </ScrollView>

      {selected ? (
        <GameDetail
          key={selected.id}
          game={selected}
          onClose={() => setSelected(null)}
        />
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
  heading: {
    marginBottom: 18,
    gap: 14,
  },
  headingCopy: {
    gap: 6,
  },
  kickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  kickerDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: theme.colors.mint,
  },
  kicker: {
    color: theme.explore.muted,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 8,
    letterSpacing: 1.2,
  },
  h1: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 32,
    letterSpacing: -1.2,
  },
  h2: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 22,
    letterSpacing: -0.6,
    marginTop: 4,
  },
  mint: { color: theme.colors.mint },
  sub: {
    color: '#959b8f',
    fontFamily: theme.fonts.body,
    fontSize: 13,
    lineHeight: 19,
    maxWidth: 280,
  },
  surprise: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: theme.colors.mint,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  surpriseLabel: {
    color: '#1e2b15',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 13,
  },
  universes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
    alignItems: 'center',
  },
  universeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme.explore.line,
    backgroundColor: theme.explore.panel,
  },
  universeActive: {
    borderColor: theme.colors.mint,
    backgroundColor: 'rgba(195,241,128,0.08)',
  },
  universeIcon: {
    color: theme.colors.mint,
    fontSize: 12,
  },
  universeLabel: {
    color: '#9aa392',
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 13,
  },
  universeLabelActive: {
    color: theme.colors.text,
  },
  universeSmall: {
    color: theme.explore.muted,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 8,
    letterSpacing: 0.6,
  },
  universeCaption: {
    width: '100%',
    color: '#5f665c',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 7,
    letterSpacing: 1.1,
    marginTop: 4,
  },
  feature: {
    backgroundColor: FEATURE_PURPLE,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 22,
  },
  featureCopy: {
    padding: 18,
    gap: 8,
  },
  featureKicker: {
    color: FEATURE_PURPLE_INK,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 8,
    letterSpacing: 1.1,
    opacity: 0.85,
  },
  featureTitle: {
    color: FEATURE_PURPLE_INK,
    fontFamily: theme.fonts.displayBlack,
    fontSize: 28,
    lineHeight: 30,
    letterSpacing: -0.5,
  },
  featureEm: {
    fontFamily: theme.fonts.displayItalic,
    color: theme.colors.mint,
  },
  featureBody: {
    color: 'rgba(243,233,255,0.82)',
    fontFamily: theme.fonts.body,
    fontSize: 13,
    lineHeight: 19,
  },
  featureCta: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: theme.colors.mint,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginTop: 4,
  },
  featureCtaLabel: {
    color: '#1e2b15',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 13,
  },
  featureMeta: {
    color: 'rgba(243,233,255,0.65)',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 9,
    letterSpacing: 0.8,
    marginTop: 4,
  },
  featureArt: {
    marginHorizontal: 12,
    marginBottom: 12,
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  featureSticker: {
    position: 'absolute',
    left: 10,
    bottom: 10,
    backgroundColor: '#1e2b15',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  featureStickerText: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 8,
    letterSpacing: 0.7,
  },
  catalogHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 14,
    gap: 12,
  },
  total: {
    color: theme.explore.muted,
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 11,
    maxWidth: 110,
    textAlign: 'right',
  },
  searchRow: {
    gap: 10,
    marginBottom: 12,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme.explore.line,
    backgroundColor: theme.explore.panel,
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    color: theme.colors.text,
    fontFamily: theme.fonts.body,
    fontSize: 14,
    paddingVertical: 0,
  },
  favFilter: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    height: 40,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme.explore.line,
  },
  favFilterActive: {
    backgroundColor: theme.colors.mint,
    borderColor: theme.colors.mint,
  },
  favFilterLabel: {
    color: '#c8cec2',
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 12,
  },
  favFilterLabelActive: {
    color: '#1e2b15',
  },
  favCount: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 11,
  },
  favCountActive: {
    color: '#1e2b15',
  },
  filterRow: {
    gap: 10,
    marginBottom: 10,
    zIndex: 2,
  },
  filters: {
    flexDirection: 'row',
    gap: 8,
    paddingRight: 8,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: theme.explore.line,
  },
  filterChipActive: {
    backgroundColor: theme.colors.mint,
    borderColor: theme.colors.mint,
  },
  filterLabel: {
    color: '#9aa392',
    fontFamily: theme.fonts.bodySemiBold,
    fontSize: 12,
  },
  filterLabelActive: {
    color: '#1e2b15',
  },
  filterSmall: {
    color: theme.explore.muted,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 9,
  },
  filterSmallActive: {
    color: '#425332',
  },
  sortWrap: {
    position: 'relative',
    alignSelf: 'flex-start',
  },
  sort: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme.explore.line,
    backgroundColor: theme.explore.panel,
  },
  sortLabel: {
    color: '#c8cec2',
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 12,
  },
  sortCaret: {
    color: theme.explore.muted,
    fontSize: 10,
  },
  sortMenu: {
    position: 'absolute',
    top: 42,
    left: 0,
    minWidth: 120,
    backgroundColor: theme.explore.panel,
    borderWidth: 1,
    borderColor: theme.explore.line,
    borderRadius: 10,
    paddingVertical: 4,
    zIndex: 10,
    elevation: 6,
  },
  sortOption: {
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  sortOptionLabel: {
    color: '#c8cec2',
    fontFamily: theme.fonts.bodyMedium,
    fontSize: 13,
  },
  searchCount: {
    color: theme.explore.muted,
    fontFamily: theme.fonts.body,
    fontSize: 12,
    marginBottom: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  game: {
    width: '48.2%',
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: theme.explore.card,
    borderWidth: 1,
    borderColor: theme.explore.line,
    position: 'relative',
  },
  surprised: {
    borderColor: theme.colors.mint,
  },
  cardMain: {
    width: '100%',
  },
  gameCopy: {
    padding: 11,
    gap: 4,
  },
  cardCategory: {
    color: theme.explore.muted,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 8,
    letterSpacing: 1,
  },
  gameName: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 14,
    letterSpacing: -0.3,
  },
  gameLine: {
    color: '#959b8f',
    fontFamily: theme.fonts.body,
    fontSize: 11,
    lineHeight: 15,
    minHeight: 30,
  },
  cardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  metaText: {
    color: '#9aa392',
    fontFamily: theme.fonts.body,
    fontSize: 10,
  },
  metaGo: {
    marginLeft: 'auto',
  },
  save: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(21,23,22,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saved: {
    backgroundColor: theme.colors.mint,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 36,
    gap: 10,
  },
  emptyTitle: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 18,
  },
  emptyBody: {
    color: theme.explore.muted,
    fontFamily: theme.fonts.body,
    fontSize: 13,
    textAlign: 'center',
    maxWidth: 260,
    lineHeight: 19,
  },
  emptyCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: theme.colors.mint,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginTop: 6,
  },
  emptyCtaLabel: {
    color: '#1e2b15',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 13,
  },
  catalogNote: {
    color: '#5f665c',
    fontFamily: theme.fonts.body,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 18,
    marginBottom: 16,
  },
  nextWorlds: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.explore.line,
    backgroundColor: theme.explore.panel,
    padding: 18,
    marginBottom: 8,
    position: 'relative',
    overflow: 'hidden',
  },
  nextCopy: {
    maxWidth: '78%',
    gap: 6,
  },
  nextTitle: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 20,
    letterSpacing: -0.5,
    lineHeight: 24,
  },
  nextBody: {
    color: theme.explore.muted,
    fontFamily: theme.fonts.body,
    fontSize: 12,
    lineHeight: 18,
  },
  worldStar: {
    position: 'absolute',
    right: 18,
    top: 18,
    color: theme.colors.mint,
    fontSize: 36,
  },
  worldArrow: {
    position: 'absolute',
    right: 18,
    bottom: 18,
  },
  coming: {
    paddingTop: 8,
    gap: 10,
  },
  comingTitle: {
    color: theme.colors.text,
    fontFamily: theme.fonts.displayBlack,
    fontSize: 32,
    lineHeight: 34,
    letterSpacing: -0.6,
  },
  comingBody: {
    color: '#959b8f',
    fontFamily: theme.fonts.body,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  comingGrid: {
    gap: 10,
  },
  comingCard: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.explore.line,
    backgroundColor: theme.explore.panel,
    padding: 16,
  },
  comingArt: {
    color: theme.colors.mint,
    fontSize: 28,
    marginBottom: 8,
  },
  comingTag: {
    color: theme.explore.muted,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 8,
    letterSpacing: 1,
    marginBottom: 4,
  },
  comingName: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 18,
  },
  comingLine: {
    color: '#959b8f',
    fontFamily: theme.fonts.body,
    fontSize: 13,
    marginTop: 4,
  },
  comingCta: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: theme.colors.mint,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginTop: 8,
  },
  comingCtaLabel: {
    color: '#1e2b15',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 13,
  },
  comingNote: {
    color: '#5f665c',
    fontFamily: theme.fonts.body,
    fontSize: 11,
    marginTop: 4,
  },
});
