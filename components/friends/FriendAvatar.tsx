import { StyleSheet, Text, View } from 'react-native';
import {
  FRIEND_AVATAR,
  type FriendColor,
} from '../../constants/friends';
import { theme } from '../../constants/theme';

type Props = {
  initials: string;
  color: FriendColor;
  size?: 'md' | 'lg';
  online?: boolean;
};

export function FriendAvatar({
  initials,
  color,
  size = 'lg',
  online = true,
}: Props) {
  const palette = FRIEND_AVATAR[color];
  const dim = size === 'lg' ? 46 : 33;

  return (
    <View
      style={[
        styles.root,
        {
          width: dim,
          height: dim,
          backgroundColor: palette.bg,
        },
      ]}
    >
      <Text
        style={[
          styles.initials,
          { color: palette.ink, fontSize: size === 'lg' ? 13 : 10 },
        ]}
      >
        {initials}
      </Text>
      {online ? <View style={styles.dot} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  initials: {
    fontFamily: theme.fonts.bodyBlack,
    letterSpacing: -0.5,
  },
  dot: {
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
});
