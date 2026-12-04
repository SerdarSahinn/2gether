import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DEMO_ROOM_CODE, type Friend } from '../../constants/friends';
import { theme } from '../../constants/theme';
import { FriendAvatar } from './FriendAvatar';

export type FriendsModalKind = 'addfriend' | 'room' | 'friendchallenge';

type Props = {
  kind: FriendsModalKind;
  opponent: Friend | null;
  onClose: () => void;
  onNotify: (message: string) => void;
  invited: string[];
  onInvite: (username: string) => void;
};

export function FriendsModals({
  kind,
  opponent,
  onClose,
  onNotify,
  invited,
  onInvite,
}: Props) {
  const insets = useSafeAreaInsets();
  const [username, setUsername] = useState('');
  const [roomCreated, setRoomCreated] = useState(false);
  const [roomCode, setRoomCode] = useState('');

  function submitInvite() {
    const name = username.trim();
    if (name.length < 3) {
      onNotify('En az 3 karakterlik bir kullanıcı adı gir.');
      return;
    }
    const key = name.replace(/^@/, '').toLocaleLowerCase('tr-TR');
    if (invited.includes(key)) {
      onNotify('Bu kişiye zaten davet gönderdin.');
      return;
    }
    onInvite(key);
    onNotify(`@${key} için deneme daveti oluşturuldu.`);
    onClose();
  }

  function joinRoom() {
    if (roomCode.replace(/[^a-zA-Z0-9]/g, '').length < 4) {
      onNotify('En az 4 karakterlik bir oda kodu gir.');
      return;
    }
    onNotify('Oda sahibine bağlanılıyor… (simülasyon)');
    onClose();
  }

  function startChallenge() {
    const name = opponent?.name ?? 'Rakip';
    onClose();
    router.push({
      pathname: '/auction',
      params: { opponent: name },
    });
  }

  function copyRoomCode() {
    onNotify(`Oda kodun: ${DEMO_ROOM_CODE}`);
  }

  return (
    <Modal
      visible
      animationType="slide"
      transparent
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable
        style={styles.backdrop}
        onPress={onClose}
        accessibilityLabel="Kapat"
      />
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
          accessibilityLabel="Kapat"
        >
          <Ionicons name="close" size={20} color="#c8cec2" />
        </Pressable>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.body}
        >
          {kind === 'addfriend' ? (
            <>
              <Text style={styles.kicker}>TAYFAYI BÜYÜT</Text>
              <Text style={styles.title}>İyi rakip, iyi arkadaş.</Text>
              <Text style={styles.copy}>
                Kullanıcı adıyla bir arkadaşını bul ve davet gönder.
              </Text>
              <Text style={styles.label}>KULLANICI ADI</Text>
              <TextInput
                style={styles.input}
                value={username}
                onChangeText={setUsername}
                placeholder="@oyuncuadı"
                placeholderTextColor="#6f766c"
                autoCapitalize="none"
                autoCorrect={false}
                accessibilityLabel="Kullanıcı adı"
                returnKeyType="done"
                onSubmitEditing={submitInvite}
              />
              <Pressable
                style={styles.primary}
                onPress={submitInvite}
                accessibilityRole="button"
              >
                <Text style={styles.primaryLabel}>Davet gönder</Text>
                <Ionicons name="arrow-forward" size={18} color="#1a2411" />
              </Pressable>
              <Text style={styles.note}>
                Davetler yalnızca bu oturumda gösterilir.
              </Text>
            </>
          ) : null}

          {kind === 'room' ? (
            <>
              <View style={styles.symbol}>
                <Ionicons name="people" size={28} color={theme.colors.mint} />
              </View>
              <Text style={styles.kicker}>SİZE ÖZEL BİR REKABET</Text>
              <Text style={styles.title}>
                {roomCreated ? 'Odan hazır.' : 'Senin odan, senin oyunun.'}
              </Text>
              <Text style={styles.copy}>
                {roomCreated
                  ? 'Kodu arkadaşınla paylaş. Buluşma noktası belli.'
                  : 'Bir oda oluştur veya arkadaşının koduyla oyuna katıl.'}
              </Text>

              {roomCreated ? (
                <>
                  <View style={styles.roomCode}>
                    <Text style={styles.roomCodeText}>{DEMO_ROOM_CODE}</Text>
                    <Pressable
                      style={styles.iconBtn}
                      onPress={copyRoomCode}
                      accessibilityRole="button"
                      accessibilityLabel="Oda kodunu kopyala"
                    >
                      <Ionicons
                        name="copy-outline"
                        size={18}
                        color="#c8cec2"
                      />
                    </Pressable>
                  </View>
                  <View style={styles.roomWait}>
                    <View style={styles.pulse} />
                    <Text style={styles.roomWaitText}>
                      Arkadaşın bekleniyor...
                    </Text>
                  </View>
                  <Pressable
                    style={styles.primary}
                    onPress={() => {
                      onNotify(
                        'Misafir ile Futbol Müzayedesi düellosu simüle edildi.',
                      );
                      onClose();
                    }}
                    accessibilityRole="button"
                  >
                    <Text style={styles.primaryLabel}>
                      Deneme rakibiyle başlat
                    </Text>
                    <Ionicons name="arrow-forward" size={18} color="#1a2411" />
                  </Pressable>
                </>
              ) : (
                <>
                  <Pressable
                    style={styles.primary}
                    onPress={() => setRoomCreated(true)}
                    accessibilityRole="button"
                  >
                    <Ionicons name="add" size={20} color="#1a2411" />
                    <Text style={styles.primaryLabel}>Yeni oda oluştur</Text>
                  </Pressable>
                  <View style={styles.orRow}>
                    <View style={styles.orLine} />
                    <Text style={styles.orText}>veya bir odaya katıl</Text>
                    <View style={styles.orLine} />
                  </View>
                  <Text style={styles.label}>DAVET KODU</Text>
                  <TextInput
                    style={styles.input}
                    value={roomCode}
                    onChangeText={(v) => setRoomCode(v.toUpperCase())}
                    placeholder="Örn. 2G-X7K9"
                    placeholderTextColor="#6f766c"
                    autoCapitalize="characters"
                    maxLength={10}
                    accessibilityLabel="Davet kodu"
                    returnKeyType="done"
                    onSubmitEditing={joinRoom}
                  />
                  <Pressable
                    style={styles.secondary}
                    onPress={joinRoom}
                    accessibilityRole="button"
                  >
                    <Text style={styles.secondaryLabel}>Odaya katıl</Text>
                    <Ionicons
                      name="arrow-forward"
                      size={18}
                      color="#e1e5da"
                    />
                  </Pressable>
                  <Text style={styles.note}>
                    Özel odalar bu prototipte simüle edilir.
                  </Text>
                </>
              )}
            </>
          ) : null}

          {kind === 'friendchallenge' && opponent ? (
            <>
              <Text style={styles.kicker}>REKABETİ PAYLAŞ</Text>
              <Text style={styles.title}>
                {opponent.name}, hazır mısın?
              </Text>
              <Text style={styles.copy}>
                {opponent.name} ile Futbol Müzayedesi düellosuna katıl.
              </Text>
              <View style={styles.challengeRow}>
                <FriendAvatar
                  initials={opponent.initials}
                  color={opponent.color}
                  size="md"
                />
                <View style={styles.challengeMeta}>
                  <Text style={styles.challengeName}>{opponent.name}</Text>
                  <Text style={styles.challengeStatus}>{opponent.status}</Text>
                </View>
              </View>
              <Pressable
                style={styles.primary}
                onPress={startChallenge}
                accessibilityRole="button"
              >
                <Text style={styles.primaryLabel}>Düelloyu başlat</Text>
                <Ionicons name="flash" size={18} color="#1a2411" />
              </Pressable>
              <Text style={styles.note}>
                Arkadaş düelloları bu prototipte simüle edilir.
              </Text>
            </>
          ) : null}
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(8, 11, 8, 0.72)',
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    maxHeight: '93%',
    backgroundColor: '#1c211a',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: '#404b35',
  },
  handle: {
    alignSelf: 'center',
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#3a4334',
    marginTop: 10,
  },
  close: {
    position: 'absolute',
    top: 14,
    right: 14,
    zIndex: 2,
    width: 31,
    height: 31,
    borderRadius: 16,
    backgroundColor: 'rgba(23, 32, 17, 0.74)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    paddingHorizontal: 26,
    paddingTop: 28,
    paddingBottom: 18,
  },
  symbol: {
    alignSelf: 'flex-start',
    backgroundColor: '#303e25',
    padding: 14,
    borderRadius: 13,
    marginBottom: 18,
  },
  kicker: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodyBlack,
    fontSize: 9,
    letterSpacing: 1.4,
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 31,
    letterSpacing: -1,
    lineHeight: 34,
    marginTop: 12,
  },
  copy: {
    color: '#a2ae96',
    fontFamily: theme.fonts.body,
    fontSize: 12,
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 18,
  },
  label: {
    color: '#8d938c',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 9,
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  input: {
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#404b35',
    backgroundColor: '#171b16',
    paddingHorizontal: 14,
    color: theme.colors.text,
    fontFamily: theme.fonts.body,
    fontSize: 14,
    marginBottom: 12,
  },
  primary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    minHeight: 46,
    borderRadius: 7,
    backgroundColor: theme.colors.mint,
    borderWidth: 1,
    borderColor: theme.colors.mint,
    marginTop: 4,
  },
  primaryLabel: {
    color: '#1a2411',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 12,
  },
  secondary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    minHeight: 46,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#41463c',
    marginTop: 4,
  },
  secondaryLabel: {
    color: '#e1e5da',
    fontFamily: theme.fonts.bodyBold,
    fontSize: 12,
  },
  note: {
    textAlign: 'center',
    color: '#7d8b70',
    fontFamily: theme.fonts.body,
    fontSize: 9,
    lineHeight: 15,
    marginTop: 18,
  },
  orRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 22,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#35432c',
  },
  orText: {
    color: '#788b68',
    fontFamily: theme.fonts.body,
    fontSize: 10,
  },
  roomCode: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#6a8451',
    borderRadius: 10,
    backgroundColor: '#283620',
    paddingVertical: 22,
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  roomCodeText: {
    color: theme.colors.mint,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 28,
    letterSpacing: 3,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(23, 32, 17, 0.55)',
  },
  roomWait: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 14,
  },
  pulse: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: theme.colors.mint,
  },
  roomWaitText: {
    color: '#a2ae96',
    fontFamily: theme.fonts.body,
    fontSize: 12,
  },
  challengeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    paddingVertical: 12,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#35402c',
  },
  challengeMeta: {
    flex: 1,
  },
  challengeName: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 13,
  },
  challengeStatus: {
    color: '#93a37f',
    fontFamily: theme.fonts.body,
    fontSize: 10,
    marginTop: 4,
  },
});
