import { Tabs } from 'expo-router';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '../../icons';
import { useApp } from '../../store';
import { F } from '../../theme';

export default function TabsLayout() {
  const { t } = useApp();
  const ins = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: t.ink,
        tabBarInactiveTintColor: t.mu,
        tabBarStyle: {
          backgroundColor: t.bg,
          borderTopColor: t.ln,
          borderTopWidth: StyleSheet.hairlineWidth,
          height: 58 + ins.bottom,
          paddingTop: 6,
          paddingBottom: ins.bottom + 4,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarLabelStyle: {
          fontFamily: F.sb,
          fontSize: 10.5,
          letterSpacing: 0.2,
        },
        tabBarItemStyle: { paddingVertical: 0 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <Icon name="home" size={21} color={color} strokeWidth={1.6} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => (
            <Icon name="compass" size={21} color={color} strokeWidth={1.6} />
          ),
        }}
      />
      <Tabs.Screen
        name="trips"
        options={{
          title: 'Trips',
          tabBarIcon: ({ color }) => (
            <Icon name="cal" size={21} color={color} strokeWidth={1.6} />
          ),
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: 'Mon Maroc',
          tabBarIcon: ({ color }) => (
            <Icon name="heart" size={21} color={color} strokeWidth={1.6} />
          ),
        }}
      />
    </Tabs>
  );
}
