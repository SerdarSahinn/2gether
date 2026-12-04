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
import { FRIENDS, type Friend } from '../../constants/friends';
import { theme } from '../../constants/theme';
import { FriendAvatar } from './FriendAvatar';
import {
  FriendsModals,
  type FriendsModalKind,
} from './FriendsModals';

type Props = {
  bottomPad?: number;
};

export function FriendsScreen({ bottomPad = 110 }: Props) {
  const insets = useSafeAreaInsets();
  const [modal, setModal] = useState<FriendsModalKind | null>(null);
  const [opponent, setOpponent] = useState<Friend | null>(null);
  const [invited, setInvited] = useState<string[]>([]);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  function openChallenge(friend: Friend) {
    setOpponent(friend);
    setModal('friendchallenge');
  }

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
        <View style={styles.heading}>
          <Text style={styles.kicker}>ARKADAŞLIK BAKİ. REKABET ŞART.</Text>
          <Text style={styles.h1}>
            Senin tayfa<Text style={styles.mint}>.</Text>
          </Text>
          <Text style={styles.sub}>
            Bir davet gönder. Hesapları oyun alanında kapat.
          </Text>
        </View>

        <View style={styles.actions}>
          <Pressable
            style={styles.primary}
            onPress={() => setModal('addfriend')}
            accessibilityRole="button"
            accessibilityLabel="Arkadaş ekle"
          >
            <Ionicons name="add" size={18} color="#1a2411" />
            <Text style={styles.primaryLabel}>Arkadaş ekle</Text>
          </Pressable>
          <Pressable
            style={styles.secondary}
            onPress={() => setModal('room')}
            accessibilityRole="button"
            accessibilityLabel="Özel oda kur"
          >
            <Text style={styles.secondaryLabel}>Özel oda kur</Text>
            <Ionicons name="arrow-forward" size={16} color="#e1e5da" />
          </Pressable>
        </View>

        <View style={styles.grid}>
          {FRIENDS.map((friend) => (
            <View key={friend.handle} style={styles.card}>
              <FriendAvatar
                initials={friend.initials}
                color={friend.color}
              />
              <Text style={styles.status} numberOfLines={2}>
                {friend.status}
              </Text>
              <Text style={styles.name}>{friend.name}</Text>
              <Text style={styles.handle}>@{friend.handle}</Text>
              <View style={styles.stats}>
                <View style={styles.stat}>
                  <Text style={styles.statValue}>{friend.wins}</Text>
                  <Text style={styles.statLabel}>Galibiyet</Text>
                </View>
                <View style={styles.stat}>
                  <Text style={styles.statValue}>{friend.points}</Text>
                  <Text style={styles.statLabel}>Puan</Text>
                </View>
              </View>
              <Pressable
                style={styles.challenge}
                onPress={() => openChallenge(friend)}
                accessibilityRole="button"
                accessibilityLabel={`${friend.name} için meydan oku`}
              >
                <Ionicons name="flash" size={15} color="#e1e5da" />
                <Text style={styles.challengeLabel}>Meydan oku</Text>
              </Pressable>
            </View>
          ))}
        </View>
      </ScrollView>

      {modal ? (
        <FriendsModals
          kind={modal}
          opponent={opponent}
          invited={invited}
          onInvite={(username) =>
            setInvited((prev) => [...prev, username])
          }
          onNotify={setToast}
          onClose={() => {
            setModal(null);
            setOpponent(null);
          }}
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
  heading: {
    marginTop: 5,
    marginBottom: 25,
  },
  kicker: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodyBlack,
    fontSize: 7,
    letterSpacing: 1.3,
  },
  h1: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 32,
    letterSpacing: -1.2,
    marginTop: 12,
  },
  mint: { color: theme.colors.mint },
  sub: {
    color: '#959b8f',
    fontFamily: theme.fonts.body,
    fontSize: 10,
    lineHeight: 17,
    marginTop: 9,
    maxWidth: 280,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 22,
  },
  primary: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    minHeight: 42,
    paddingHorizontal: 12,
    borderRadius: 7,
    backgroundColor: theme.colors.mint,
    borderWidth: 1,
    borderColor: theme.colors.mint,
  },
  primaryLabel: {
    color: '#1a2411',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 10,
  },
  secondary: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    minHeight: 42,
    paddingHorizontal: 12,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#41463c',
  },
  secondaryLabel: {
    color: '#e1e5da',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  card: {
    width: '48.2%',
    paddingVertical: 18,
    paddingHorizontal: 13,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#363f2d',
    backgroundColor: '#1d221a',
    position: 'relative',
  },
  status: {
    position: 'absolute',
    right: 10,
    top: 22,
    maxWidth: 52,
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 6,
    letterSpacing: 0.2,
    textAlign: 'right',
  },
  name: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 20,
    marginTop: 14,
    letterSpacing: -0.4,
  },
  handle: {
    color: theme.home.mutedSoft,
    fontFamily: theme.fonts.body,
    fontSize: 9,
    marginTop: 4,
  },
  stats: {
    flexDirection: 'row',
    gap: 15,
    borderTopWidth: 1,
    borderTopColor: '#343d2b',
    paddingTop: 14,
    marginTop: 16,
    marginBottom: 14,
  },
  stat: {
    gap: 3,
  },
  statValue: {
    color: '#e1e9d7',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 15,
  },
  statLabel: {
    color: '#9aa78b',
    fontFamily: theme.fonts.body,
    fontSize: 7,
  },
  challenge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    minHeight: 38,
    paddingHorizontal: 8,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#41463c',
  },
  challengeLabel: {
    color: '#e1e5da',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 9,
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
