import { StyleSheet, Text, View } from 'react-native';
import type { GameArtType } from '../../constants/home';
import { theme } from '../../constants/theme';

type Props = { type: GameArtType };

export function GameArt({ type }: Props) {
  return (
    <View style={[styles.art, artBg[type]]}>
      {type === 'auction' ? (
        <>
          <View style={styles.artOrbit} />
          <View style={styles.auctionSilhouette} />
          <Text style={styles.miniRating}>
            92{'\n'}
            <Text style={styles.miniRatingSmall}>FVT</Text>
          </Text>
          <Text style={styles.artSpark}>✦</Text>
        </>
      ) : null}

      {type === 'mystery' ? (
        <>
          <View style={[styles.mysteryCard, styles.mysteryRear]}>
            <Text style={styles.mysteryRearMark}>?</Text>
          </View>
          <View style={[styles.mysteryCard, styles.mysteryFront]}>
            <View style={styles.silhouette}>
              <View style={styles.silhouetteHead} />
            </View>
            <Text style={styles.mysteryFrontMark}>?</Text>
          </View>
          <Text style={[styles.artSpark, { color: '#473253' }]}>✦</Text>
        </>
      ) : null}

      {type === 'draft' ? (
        <>
          <View style={styles.draftPitch}>
            <View style={styles.draftCircle} />
            <View style={styles.draftLine} />
          </View>
          <View style={[styles.jersey, styles.j1]}>
            <Text style={[styles.jerseyText, styles.j1Text]}>10</Text>
          </View>
          <View style={[styles.jersey, styles.j2]}>
            <Text style={styles.jerseyText}>7</Text>
          </View>
          <View style={[styles.jersey, styles.j3]}>
            <Text style={[styles.jerseyText, styles.j3Text]}>9</Text>
          </View>
        </>
      ) : null}

      {type === 'higher' ? (
        <>
          <Text style={styles.bigUp}>↗</Text>
          <Text style={styles.bigDown}>↘</Text>
          <View style={styles.numberBubble}>
            <Text style={styles.numberBubbleText}>87</Text>
          </View>
        </>
      ) : null}

      {type === 'trivia' ? (
        <>
          <Text style={styles.triviaStar}>✳</Text>
          <Text style={styles.triviaQ}>?</Text>
          <View style={styles.triviaDots}>
            <Text style={styles.triviaDotsText}>···</Text>
          </View>
        </>
      ) : null}
    </View>
  );
}

const artBg: Record<GameArtType, { backgroundColor: string }> = {
  auction: { backgroundColor: theme.colors.mint },
  mystery: { backgroundColor: '#b9a2dc' },
  draft: { backgroundColor: '#dbb292' },
  higher: { backgroundColor: '#a4bbdf' },
  trivia: { backgroundColor: '#d9acc2' },
};

const styles = StyleSheet.create({
  art: {
    height: 122,
    overflow: 'hidden',
    position: 'relative',
  },
  artOrbit: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 1,
    borderColor: 'rgba(46, 66, 32, 0.25)',
    right: -30,
    top: -20,
  },
  auctionSilhouette: {
    position: 'absolute',
    right: 18,
    bottom: -8,
    width: 88,
    height: 110,
    borderTopLeftRadius: 44,
    borderTopRightRadius: 44,
    backgroundColor: 'rgba(30, 43, 21, 0.28)',
  },
  miniRating: {
    position: 'absolute',
    top: 14,
    left: 18,
    fontSize: 40,
    lineHeight: 40,
    fontFamily: theme.fonts.displayBlack,
    color: '#2e4220',
  },
  miniRatingSmall: {
    fontSize: 9,
    letterSpacing: 2,
    fontFamily: theme.fonts.displayBlack,
  },
  artSpark: {
    position: 'absolute',
    top: 10,
    right: '11%',
    color: '#2e4220',
    fontSize: 26,
    transform: [{ rotate: '15deg' }],
  },
  mysteryCard: {
    width: 70,
    height: 95,
    position: 'absolute',
    left: '50%',
    top: 15,
    borderRadius: 8,
    marginLeft: -35,
    borderWidth: 1,
    borderColor: '#e5d4fc',
  },
  mysteryRear: {
    marginLeft: -56,
    transform: [{ rotate: '-16deg' }],
    backgroundColor: '#8c72ac',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mysteryRearMark: {
    fontSize: 55,
    color: '#e0cdee',
    fontFamily: theme.fonts.displayBlack,
  },
  mysteryFront: {
    backgroundColor: '#d9c9ed',
    transform: [{ rotate: '13deg' }],
    overflow: 'hidden',
    shadowColor: '#806497',
    shadowOffset: { width: 3, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
  silhouette: {
    position: 'absolute',
    bottom: -10,
    left: 5,
    width: 65,
    height: 52,
    backgroundColor: '#3e2e51',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  },
  silhouetteHead: {
    position: 'absolute',
    height: 34,
    width: 28,
    borderRadius: 14,
    backgroundColor: '#3e2e51',
    top: -26,
    left: 17,
    transform: [{ rotate: '-13deg' }],
  },
  mysteryFrontMark: {
    position: 'absolute',
    zIndex: 2,
    color: '#f3e8ff',
    fontFamily: theme.fonts.displayItalic,
    fontSize: 49,
    left: 22,
    bottom: 0,
    textShadowColor: '#443053',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
  },
  draftPitch: {
    position: 'absolute',
    top: 13,
    right: 12,
    bottom: 13,
    left: 12,
    borderWidth: 1,
    borderColor: 'rgba(168, 120, 88, 0.5)',
    borderRadius: 4,
    transform: [{ rotate: '-12deg' }],
  },
  draftCircle: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(168, 120, 88, 0.5)',
    left: '50%',
    top: '50%',
    marginLeft: -24,
    marginTop: -24,
  },
  draftLine: {
    position: 'absolute',
    height: 1,
    width: '100%',
    backgroundColor: 'rgba(168, 120, 88, 0.5)',
    top: '50%',
  },
  jersey: {
    position: 'absolute',
    width: 70,
    height: 80,
    left: '50%',
    marginLeft: -35,
    top: 18,
    borderRadius: 8,
    backgroundColor: '#ece8db',
    alignItems: 'center',
    paddingTop: 21,
    transform: [{ rotate: '10deg' }],
  },
  jerseyText: {
    fontFamily: theme.fonts.displayBlack,
    fontSize: 32,
    color: '#684631',
  },
  j1: {
    transform: [{ translateX: -34 }, { rotate: '-15deg' }, { scale: 0.8 }],
    top: 29,
    backgroundColor: '#694d3a',
  },
  j1Text: { color: '#ddbe9c' },
  j2: {},
  j3: {
    transform: [{ translateX: 34 }, { rotate: '20deg' }, { scale: 0.8 }],
    top: 29,
    backgroundColor: '#bb7d56',
    zIndex: -1,
  },
  j3Text: { color: '#f5dfc3' },
  bigUp: {
    position: 'absolute',
    left: '6%',
    top: -9,
    fontSize: 100,
    lineHeight: 110,
    fontFamily: theme.fonts.bodyBold,
    color: '#2f4667',
    transform: [{ rotate: '-6deg' }],
  },
  bigDown: {
    position: 'absolute',
    right: '4%',
    top: 17,
    fontSize: 80,
    lineHeight: 90,
    fontFamily: theme.fonts.bodyBold,
    color: '#e4edf9',
  },
  numberBubble: {
    position: 'absolute',
    left: '51%',
    top: 19,
    backgroundColor: '#e0eafa',
    borderWidth: 1,
    borderColor: '#314969',
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingVertical: 3,
    transform: [{ rotate: '9deg' }],
  },
  numberBubbleText: {
    fontFamily: theme.fonts.displayBlack,
    fontSize: 22,
    color: '#314969',
  },
  triviaStar: {
    position: 'absolute',
    fontSize: 120,
    color: '#925471',
    lineHeight: 120,
    top: -15,
    left: '8%',
    transform: [{ rotate: '-10deg' }],
  },
  triviaQ: {
    position: 'absolute',
    color: '#f0dfeb',
    fontFamily: theme.fonts.displayItalic,
    fontSize: 80,
    top: -3,
    left: '36%',
    transform: [{ rotate: '12deg' }],
    textShadowColor: '#583b4b',
    textShadowOffset: { width: 4, height: 3 },
    textShadowRadius: 0,
  },
  triviaDots: {
    position: 'absolute',
    right: '10%',
    top: 16,
    backgroundColor: '#f2ddeb',
    borderWidth: 1,
    borderColor: '#734b64',
    borderRadius: 12,
    paddingHorizontal: 7,
    transform: [{ rotate: '14deg' }],
  },
  triviaDotsText: {
    color: '#75455e',
    fontSize: 17,
    lineHeight: 20,
  },
});
