import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

// export const unstable_settings = {
//   anchor: '(tabs)',
// };

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="auth/welcome" options={{ headerShown: false }} />
        <Stack.Screen name="auth/mobile" options={{ headerShown: false }} />
        <Stack.Screen name="auth/otp" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        
        {/* Send Flow Routes */}
        {/* <Stack.Screen name="send/amount" options={{ headerShown: false }} />
        <Stack.Screen name="send/receiver" options={{ headerShown: false }} />
        <Stack.Screen name="send/confirm" options={{ headerShown: false }} />
        <Stack.Screen name="send/success" options={{ headerShown: false }} /> */}
        
        {/* Withdraw Flow Routes */}
        {/* <Stack.Screen name="withdraw/amount" options={{ headerShown: false }} />
        <Stack.Screen name="withdraw/method" options={{ headerShown: false }} />
        <Stack.Screen name="withdraw/confirm" options={{ headerShown: false }} />
        <Stack.Screen name="withdraw/success" options={{ headerShown: false }} /> */}
        
        {/* Pay Flow Routes */}
        {/* <Stack.Screen name="pay/amount" options={{ headerShown: false }} />
        <Stack.Screen name="pay/merchant" options={{ headerShown: false }} />
        <Stack.Screen name="pay/confirm" options={{ headerShown: false }} />
        <Stack.Screen name="pay/success" options={{ headerShown: false }} /> */}
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
