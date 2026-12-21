import { Link, Stack } from 'expo-router';
import { Text, View } from 'react-native';
import { F } from '../theme';

export default function NotFoundScreen() {
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        backgroundColor: '#F6F5F2',
      }}
    >
      <Stack.Screen options={{ headerShown: false }} />
      <Text style={{ fontFamily: F.h, fontSize: 24, color: '#1B1A18' }}>
        Page not found
      </Text>
      <Link
        href="/"
        style={{
          marginTop: 12,
          fontFamily: F.sb,
          fontSize: 14,
          color: '#1B1A18',
          textDecorationLine: 'underline',
        }}
      >
        Go home
      </Link>
    </View>
  );
}
