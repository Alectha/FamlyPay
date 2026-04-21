import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { BalanceVisibilityProvider } from '@/contexts/BalanceVisibilityContext';
import { NotificationProvider } from '@/contexts/NotificationContext';
import { PocketProvider } from '@/contexts/PocketContext';
import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
 
  return (
    <PocketProvider>
      <NotificationProvider>
        <BalanceVisibilityProvider>
          <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
            <Stack>
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen name="notifications" options={{ headerShown: false }} />
              <Stack.Screen name="fam-report" options={{ headerShown: false }} />
              <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
              <Stack.Screen name="manage-family" options={{ presentation: 'modal', headerShown: false }} />
              <Stack.Screen name="add-pocket" options={{ presentation: 'modal', headerShown: false }} />
            </Stack>
            <StatusBar style="auto" />
          </ThemeProvider>
        </BalanceVisibilityProvider>
      </NotificationProvider>
    </PocketProvider>
  );
}
