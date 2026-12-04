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
import { useAuth } from '../../contexts/AuthContext';
import { theme } from '../../constants/theme';

type Props = {
  profileName: string;
  motto: string;
  onClose: () => void;
  onSave: (name: string, motto: string) => void;
  onNotify: (message: string) => void;
};

export function ProfileSettingsModal({
  profileName,
  motto,
  onClose,
  onSave,
  onNotify,
}: Props) {
  const insets = useSafeAreaInsets();
  const { signOut, clearGuest, session } = useAuth();
  const [name, setName] = useState(profileName);
  const [bio, setBio] = useState(motto);
  const [loggingOut, setLoggingOut] = useState(false);

  function submit() {
    const nextName = name.trim() || profileName.trim() || 'Oyuncu';
    onSave(nextName, bio.trim());
    onNotify('Profilin bu oturum için güncellendi.');
    onClose();
  }

  async function logout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      clearGuest();
      if (session) {
        await signOut();
      }
      onClose();
      router.replace('/(auth)/login');
    } finally {
      setLoggingOut(false);
    }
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
          <Text style={styles.title}>Kendi tarzınla.</Text>
          <Text style={styles.copy}>
            Deneme profili görünümünü özelleştir.
          </Text>

          <Text style={styles.label}>GÖRÜNEN AD</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            maxLength={30}
            accessibilityLabel="Görünen ad"
            returnKeyType="next"
          />

          <Text style={styles.label}>OYUN MOTTON</Text>
          <TextInput
            style={styles.input}
            value={bio}
            onChangeText={setBio}
            maxLength={80}
            accessibilityLabel="Oyun motton"
            returnKeyType="done"
            onSubmitEditing={submit}
          />

          <Pressable
            style={styles.primary}
            onPress={submit}
            accessibilityRole="button"
          >
            <Text style={styles.primaryLabel}>Tamamla</Text>
            <Ionicons name="checkmark" size={18} color="#1a2411" />
          </Pressable>

          <Text style={styles.note}>
            Bu bir demo profilidir. Değişiklikler kalıcı kaydedilmez.
          </Text>

          <Pressable
            style={[styles.secondary, loggingOut && { opacity: 0.5 }]}
            onPress={() => {
              void logout();
            }}
            disabled={loggingOut}
            accessibilityRole="button"
            accessibilityLabel={session ? 'Çıkış yap' : 'Giriş ekranına dön'}
          >
            <Ionicons name="log-out-outline" size={18} color="#e1e5da" />
            <Text style={styles.secondaryLabel}>
              {session ? 'Çıkış yap' : 'Giriş ekranına dön'}
            </Text>
          </Pressable>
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
  title: {
    color: theme.colors.text,
    fontFamily: theme.fonts.bodyBold,
    fontSize: 31,
    letterSpacing: -1,
    lineHeight: 34,
    marginTop: 4,
  },
  copy: {
    color: '#a2ae96',
    fontFamily: theme.fonts.body,
    fontSize: 12,
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 22,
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
    marginBottom: 14,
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
  note: {
    textAlign: 'center',
    color: '#7d8b70',
    fontFamily: theme.fonts.body,
    fontSize: 9,
    lineHeight: 15,
    marginTop: 18,
    marginBottom: 8,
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
});
