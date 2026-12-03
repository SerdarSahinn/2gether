import { StyleSheet, Text, View } from 'react-native';
import { EXPLORE_COLOR, EXPLORE_INK } from '../../constants/explore';
import { exploreGames, type ExploreGame } from '../../constants/exploreGames';
import { theme } from '../../constants/theme';

type Props = {
  game: ExploreGame;
  tall?: boolean;
};

const FIELD_LEFT = [50, 15, 38, 62, 85, 25, 50, 75, 20, 50, 80];
const FIELD_TOP = [86, 65, 65, 65, 65, 40, 40, 40, 15, 15, 15];

export function ExploreArt({ game, tall }: Props) {
  const bg = EXPLORE_COLOR[game.color];
  const ink = EXPLORE_INK[game.color];
  const index = String(exploreGames.findIndex((g) => g.id === game.id) + 1).padStart(
    2,
    '0',
  );

  return (
    <View
      style={[styles.art, { backgroundColor: bg, height: tall ? 210 : 132 }]}
      accessibilityElementsHidden
      importantForAccessibility="no"
    >
      <Text style={[styles.artNo, { color: `${ink}99` }]}>{index}</Text>
      <View style={[styles.rings, { borderColor: `${ink}33` }]} />
      <View
        style={[
          styles.rings,
          styles.ringsInner,
          { borderColor: `${ink}22` },
        ]}
      />

      {game.id === 'auction' ? (
        <>
          <View style={[styles.credit, styles.creditBack, { borderColor: `${ink}55` }]}>
            <Text style={[styles.creditBig, { color: ink }]}>
              5<Text style={styles.creditSmall}>{'\n'}YILDIZ</Text>
            </Text>
          </View>
          <View style={[styles.credit, { backgroundColor: '#f4f7ec', borderColor: ink }]}>
            <Text style={[styles.creditBig, { color: ink }]}>
              20<Text style={styles.creditSmall}>{'\n'}KREDİ</Text>
            </Text>
            <Text style={[styles.creditSpark, { color: ink }]}>✦</Text>
          </View>
          <View style={[styles.bid, { backgroundColor: ink }]}>
            <Text style={styles.bidText}>TEKLİF +1 ↗</Text>
          </View>
        </>
      ) : null}

      {game.id === 'who' ? (
        <>
          <View style={[styles.hiddenCard, styles.hiddenBack]}>
            <Text style={styles.hiddenMark}>?</Text>
          </View>
          <View style={[styles.hiddenCard, styles.hiddenFront]}>
            <Text style={styles.hiddenMark}>?</Text>
            <Text style={styles.hiddenCaption}>BU YILDIZ KİM?</Text>
          </View>
          <Text style={[styles.artStar, { color: ink }]}>✳</Text>
        </>
      ) : null}

      {game.id === 'draft' ? (
        <View style={styles.picks}>
          {[88, 94, 91].map((n, i) => (
            <View
              key={n}
              style={[
                styles.pick,
                i === 1 && { backgroundColor: ink },
                i !== 1 && { backgroundColor: `${ink}18`, borderColor: `${ink}55` },
              ]}
            >
              <Text style={[styles.pickPos, { color: i === 1 ? '#f5f0e6' : ink }]}>
                {['FVT', 'ORT', 'DEF'][i]}
              </Text>
              <Text style={[styles.pickNum, { color: i === 1 ? '#f5f0e6' : ink }]}>
                {n}
              </Text>
              <Text style={[styles.pickAction, { color: i === 1 ? '#d8d0c0' : ink }]}>
                {i === 1 ? 'SEÇİLDİ ✓' : 'SEÇ'}
              </Text>
            </View>
          ))}
        </View>
      ) : null}

      {game.id === 'value' ? (
        <View style={styles.values}>
          <View style={[styles.valueCard, { borderColor: `${ink}66` }]}>
            <Text style={[styles.valuePos, { color: ink }]}>SOL KANAT</Text>
            <Text style={[styles.valuePrice, { color: ink }]}>€?</Text>
            <Text style={[styles.valueName, { color: ink }]}>RAFAEL</Text>
          </View>
          <Text style={[styles.valueVs, { color: ink }]}>VS</Text>
          <View style={[styles.valueCard, { borderColor: `${ink}66` }]}>
            <Text style={[styles.valuePos, { color: ink }]}>FORVET</Text>
            <Text style={[styles.valuePrice, { color: ink }]}>€?</Text>
            <Text style={[styles.valueName, { color: ink }]}>LUCA</Text>
          </View>
        </View>
      ) : null}

      {game.id === 'xox' ? (
        <View style={styles.xoxGrid}>
          {['X', '', 'O', '', 'X', '', 'O', '', '?'].map((s, i) => (
            <View
              key={i}
              style={[
                styles.xoxCell,
                { borderColor: `${ink}55` },
                s === 'O' && { backgroundColor: `${ink}22` },
              ]}
            >
              <Text
                style={[
                  styles.xoxMark,
                  { color: ink },
                  s === 'O' && styles.xoxCircle,
                ]}
              >
                {s}
              </Text>
            </View>
          ))}
        </View>
      ) : null}

      {game.id === 'career' ? (
        <View style={styles.route}>
          <View style={styles.routeRow}>
            {['SCP', 'MUN', 'RMA', '?'].map((s, i) => (
              <View key={s} style={styles.routeItem}>
                <View style={[styles.routeBadge, { backgroundColor: `${ink}20`, borderColor: ink }]}>
                  <Text style={[styles.routeBadgeText, { color: ink }]}>{s}</Text>
                </View>
                {i < 3 ? (
                  <Text style={[styles.routeArrow, { color: ink }]}>→</Text>
                ) : null}
              </View>
            ))}
          </View>
          <Text style={[styles.routeCaption, { color: ink }]}>HER FORMA BİR İPUCU.</Text>
        </View>
      ) : null}

      {game.id === 'last' ? (
        <>
          <View style={[styles.speech, { backgroundColor: '#f4f0e6' }]}>
            <Text style={[styles.speechText, { color: ink }]}>
              RONALDO
              <Text style={styles.speechOk}> ✓</Text>
            </Text>
          </View>
          <View style={[styles.speech, styles.speechSecond, { borderColor: ink }]}>
            <Text style={[styles.speechText, { color: ink }]}>
              SIRA SENDE
              <Text style={styles.speechTimer}> 08″</Text>
            </Text>
          </View>
        </>
      ) : null}

      {game.id === 'missing' ? (
        <View style={[styles.field, { borderColor: `${ink}70` }]}>
          <View style={[styles.fieldMid, { backgroundColor: `${ink}55` }]} />
          {Array.from({ length: 11 }, (_, i) => {
            const unknown = [2, 5, 8].includes(i);
            return (
              <View
                key={i}
                style={[
                  styles.fieldSlot,
                  {
                    left: `${FIELD_LEFT[i]}%`,
                    top: `${FIELD_TOP[i]}%`,
                    marginLeft: -11,
                    marginTop: -11,
                    backgroundColor: unknown ? `${ink}22` : '#f4f0e6',
                    borderColor: ink,
                  },
                ]}
              >
                <Text style={[styles.fieldSlotText, { color: ink }]}>
                  {unknown ? '?' : i + 1}
                </Text>
              </View>
            );
          })}
        </View>
      ) : null}

      {game.id === 'closest' ? (
        <View style={styles.numbers}>
          <Text style={[styles.numGuess, { color: `${ink}99` }]}>420</Text>
          <View style={[styles.numReal, { backgroundColor: ink }]}>
            <Text style={styles.numRealBig}>
              450
              <Text style={styles.numRealSmall}>{'\n'}GERÇEK CEVAP</Text>
            </Text>
          </View>
          <Text style={[styles.numGuess, { color: `${ink}99` }]}>460</Text>
        </View>
      ) : null}

      {game.id === 'topten' ? (
        <View style={styles.ladder}>
          {[1, 7, 10].map((n) => (
            <View key={n} style={[styles.ladderRow, { borderColor: `${ink}44` }]}>
              <Text style={[styles.ladderRank, { color: ink }]}>
                {String(n).padStart(2, '0')}
              </Text>
              <Text style={[styles.ladderMask, { color: ink }]}>
                {n === 10 ? '?' : '••••••'}
              </Text>
              <Text style={[styles.ladderPts, { color: ink }]}>+{n}</Text>
            </View>
          ))}
        </View>
      ) : null}

      {game.id === 'letters' ? (
        <View style={styles.letterBoard}>
          <View style={styles.letterRow}>
            {'MBAPPE'.split('').map((s, i) => (
              <View
                key={`a-${i}`}
                style={[
                  styles.letterTile,
                  {
                    backgroundColor: [0, 2, 5].includes(i) ? '#c9a84a' : '#f0ebe0',
                    borderColor: ink,
                  },
                ]}
              >
                <Text style={[styles.letterCh, { color: ink }]}>{s}</Text>
              </View>
            ))}
          </View>
          <View style={styles.letterRow}>
            {'NEYMAR'.split('').map((s, i) => (
              <View
                key={`b-${i}`}
                style={[styles.letterTile, { backgroundColor: ink, borderColor: ink }]}
              >
                <Text style={[styles.letterCh, { color: '#f5f2e8' }]}>{s}</Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}

      <Text style={[styles.caption, { color: ink }]}>{game.stamp}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  art: {
    overflow: 'hidden',
    position: 'relative',
    width: '100%',
  },
  artNo: {
    position: 'absolute',
    top: 8,
    left: 10,
    fontFamily: theme.fonts.displayBlack,
    fontSize: 18,
    zIndex: 2,
  },
  rings: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 1,
    right: -50,
    top: -40,
  },
  ringsInner: {
    width: 120,
    height: 120,
    borderRadius: 60,
    right: -20,
    top: -10,
  },
  credit: {
    position: 'absolute',
    right: 14,
    top: 28,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
    minWidth: 64,
  },
  creditBack: {
    right: 52,
    top: 18,
    opacity: 0.55,
    transform: [{ rotate: '-12deg' }],
  },
  creditBig: {
    fontFamily: theme.fonts.displayBlack,
    fontSize: 28,
    lineHeight: 28,
  },
  creditSmall: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 7,
    letterSpacing: 1,
  },
  creditSpark: {
    position: 'absolute',
    top: -6,
    right: -4,
    fontSize: 12,
  },
  bid: {
    position: 'absolute',
    left: 12,
    bottom: 28,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    transform: [{ rotate: '-4deg' }],
  },
  bidText: {
    color: '#f4f7ec',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 9,
    letterSpacing: 0.6,
  },
  hiddenCard: {
    position: 'absolute',
    width: 78,
    height: 96,
    borderRadius: 8,
    left: '50%',
    marginLeft: -39,
    top: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hiddenBack: {
    marginLeft: -58,
    backgroundColor: '#8c72ac',
    transform: [{ rotate: '-14deg' }],
  },
  hiddenFront: {
    backgroundColor: '#d9c9ed',
    transform: [{ rotate: '10deg' }],
    paddingBottom: 8,
  },
  hiddenMark: {
    fontFamily: theme.fonts.displayItalic,
    fontSize: 48,
    color: '#3e2e51',
  },
  hiddenCaption: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 6,
    letterSpacing: 0.6,
    color: '#3e2e51',
    marginTop: -4,
  },
  artStar: {
    position: 'absolute',
    right: 14,
    top: 10,
    fontSize: 28,
  },
  picks: {
    position: 'absolute',
    left: 10,
    right: 10,
    top: 22,
    flexDirection: 'row',
    gap: 6,
  },
  pick: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'transparent',
    paddingVertical: 8,
    alignItems: 'center',
  },
  pickPos: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 7,
    letterSpacing: 0.8,
  },
  pickNum: {
    fontFamily: theme.fonts.displayBlack,
    fontSize: 26,
    lineHeight: 28,
  },
  pickAction: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 7,
    marginTop: 2,
  },
  values: {
    position: 'absolute',
    left: 10,
    right: 10,
    top: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  valueCard: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  valuePos: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 7,
    letterSpacing: 0.6,
  },
  valuePrice: {
    fontFamily: theme.fonts.displayBlack,
    fontSize: 28,
  },
  valueName: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 9,
  },
  valueVs: {
    fontFamily: theme.fonts.displayBlack,
    fontSize: 12,
  },
  xoxGrid: {
    position: 'absolute',
    left: '18%',
    right: '18%',
    top: 18,
    bottom: 34,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  xoxCell: {
    width: '33.33%',
    height: '33.33%',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  xoxMark: {
    fontFamily: theme.fonts.displayBlack,
    fontSize: 18,
  },
  xoxCircle: {
    fontFamily: theme.fonts.displayItalic,
  },
  route: {
    position: 'absolute',
    left: 12,
    right: 12,
    top: 36,
    alignItems: 'center',
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  routeItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  routeBadge: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 5,
  },
  routeBadgeText: {
    fontFamily: theme.fonts.displayBlack,
    fontSize: 13,
  },
  routeArrow: {
    marginHorizontal: 3,
    fontSize: 12,
  },
  routeCaption: {
    marginTop: 10,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 7,
    letterSpacing: 0.8,
  },
  speech: {
    position: 'absolute',
    left: 14,
    top: 28,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    transform: [{ rotate: '-5deg' }],
  },
  speechSecond: {
    left: undefined,
    right: 14,
    top: 68,
    backgroundColor: 'transparent',
    borderWidth: 1,
    transform: [{ rotate: '6deg' }],
  },
  speechText: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 12,
  },
  speechOk: {
    color: '#2e4220',
  },
  speechTimer: {
    fontSize: 10,
    opacity: 0.7,
  },
  field: {
    position: 'absolute',
    left: 16,
    right: 16,
    top: 14,
    bottom: 30,
    borderWidth: 1,
    borderRadius: 8,
  },
  fieldMid: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '50%',
    height: 1,
  },
  fieldSlot: {
    position: 'absolute',
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fieldSlotText: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 9,
  },
  numbers: {
    position: 'absolute',
    left: 12,
    right: 12,
    top: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  numGuess: {
    fontFamily: theme.fonts.displayBlack,
    fontSize: 28,
  },
  numReal: {
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    transform: [{ rotate: '-3deg' }],
  },
  numRealBig: {
    color: '#f5f2e8',
    fontFamily: theme.fonts.displayBlack,
    fontSize: 30,
    lineHeight: 30,
    textAlign: 'center',
  },
  numRealSmall: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 7,
    letterSpacing: 0.6,
  },
  ladder: {
    position: 'absolute',
    left: 14,
    right: 14,
    top: 24,
    gap: 8,
  },
  ladderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    paddingBottom: 6,
    gap: 10,
  },
  ladderRank: {
    fontFamily: theme.fonts.displayBlack,
    fontSize: 16,
    width: 28,
  },
  ladderMask: {
    flex: 1,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 14,
    letterSpacing: 2,
  },
  ladderPts: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 12,
  },
  letterBoard: {
    position: 'absolute',
    left: 10,
    right: 10,
    top: 28,
    gap: 8,
  },
  letterRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 4,
  },
  letterTile: {
    width: 28,
    height: 32,
    borderRadius: 5,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterCh: {
    fontFamily: theme.fonts.displayBlack,
    fontSize: 14,
  },
  caption: {
    position: 'absolute',
    left: 10,
    right: 10,
    bottom: 8,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 7,
    letterSpacing: 0.9,
  },
});
