import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../constants/theme';

type Props = {
  eyebrow: string;
  title: string;
  body: string;
};

export function PlaceholderTab({ eyebrow, title, body }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.root, { paddingTop: insets.top + 24 }]}>
      <Text style={styles.eyebrow}>{eyebrow}</Text>
      <Text style={styles.title}>
        {title}
        <Text style={styles.mint}>.</Text>
      </Text>
      <Text style={styles.body}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingHorizontal: 21,
  },
  eyebrow: {
    color: '#8b9283',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 7,
    letterSpacing: 1.3,
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 32,
    letterSpacing: -1.2,
    marginTop: 12,
  },
  mint: {
    color: theme.colors.mint,
  },
  body: {
    color: '#959b8f',
    fontFamily: theme.fonts.body,
    fontSize: 10,
    lineHeight: 17,
    marginTop: 12,
    maxWidth: 280,
  },
});
