import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { ColorValue, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../../contexts/AuthContext';
import { theme } from '../../constants/theme';

function tint(color: ColorValue) {
  return typeof color === 'string' ? color : theme.home.tabIdle;
}

type TabIconProps = {
  color: ColorValue;
  name: keyof typeof Ionicons.glyphMap;
};

function TabIcon({ color, name }: TabIconProps) {
  return <Ionicons name={name} size={22} color={tint(color)} />;
}

function ProfileTabIcon({
  color,
  focused,
  initial,
}: {
  color: ColorValue;
  focused: boolean;
  initial: string;
}) {
  const resolved = tint(color);
  return (
    <View
      style={[
        styles.profileIcon,
        { borderColor: resolved },
        focused && styles.profileIconActive,
      ]}
    >
      <Text style={[styles.profileIconText, { color: resolved }]}>{initial}</Text>
    </View>
  );
}

export default function AppLayout() {
  const insets = useSafeAreaInsets();
  const { profile, isGuest } = useAuth();
  const profileInitial = (
    profile?.display_name?.trim()?.[0] ||
    (isGuest ? 'M' : 'D')
  ).toUpperCase();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.mint,
        tabBarInactiveTintColor: theme.home.tabIdle,
        tabBarStyle: {
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(28, 33, 27, 0.92)',
          borderTopColor: theme.home.tabBorder,
          borderTopWidth: 1,
          height: 58 + insets.bottom,
          paddingTop: 11,
          paddingBottom: Math.max(insets.bottom, 12),
          paddingHorizontal: 9,
        },
        tabBarLabelStyle: {
          fontFamily: theme.fonts.bodyMedium,
          fontSize: 8,
          marginTop: 4,
        },
        tabBarItemStyle: {
          gap: 2,
        },
        sceneStyle: {
          backgroundColor: theme.colors.background,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Oyun Alanı',
          tabBarIcon: ({ color }) => (
            <TabIcon color={color} name="home-outline" />
          ),
        }}
      />
      <Tabs.Screen
        name="discover"
        options={{
          title: 'Keşfet',
          tabBarIcon: ({ color }) => (
            <TabIcon color={color} name="compass-outline" />
          ),
        }}
      />
      <Tabs.Screen
        name="friends"
        options={{
          title: 'Arkadaşlar',
          tabBarIcon: ({ color }) => (
            <TabIcon color={color} name="people-outline" />
          ),
        }}
      />
      <Tabs.Screen
        name="ranking"
        options={{
          title: 'Sıralama',
          tabBarIcon: ({ color }) => (
            <TabIcon color={color} name="trophy-outline" />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color, focused }) => (
            <ProfileTabIcon
              color={color}
              focused={focused}
              initial={profileInitial}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  profileIcon: {
    height: 22,
    width: 22,
    borderWidth: 1.5,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileIconActive: {},
  profileIconText: {
    fontFamily: theme.fonts.bodyBold,
    fontSize: 11,
  },
});
