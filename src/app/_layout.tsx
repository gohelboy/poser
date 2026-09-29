import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_600SemiBold,
  DMSans_700Bold,
  useFonts,
} from '@expo-google-fonts/dm-sans';
import {
  Fraunces_600SemiBold,
  Fraunces_700Bold,
} from '@expo-google-fonts/fraunces';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import * as SystemUI from 'expo-system-ui';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { Palette } from '@/constants/poseguide-theme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_600SemiBold,
    DMSans_700Bold,
    Fraunces_600SemiBold,
    Fraunces_700Bold,
  });

  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(Palette.bg);
  }, []);

  if (!fontsLoaded && !fontError) {
    return <View style={{ flex: 1, backgroundColor: Palette.bg }} />;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: Palette.bg }}>
      <StatusBar style="light" />
      <AnimatedSplashOverlay />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Palette.bg },
          animation: 'slide_from_right',
          freezeOnBlur: false,
          fullScreenGestureEnabled: true,
          gestureEnabled: true,
        }}>
        <Stack.Screen
          name="index"
          options={{ animation: 'fade', animationDuration: 220 }}
        />
        <Stack.Screen
          name="library"
          options={{ animation: 'slide_from_right', animationDuration: 320 }}
        />
        <Stack.Screen
          name="custom-pose-preview"
          options={{ animation: 'slide_from_right', animationDuration: 320 }}
        />
        <Stack.Screen
          name="camera/[poseId]"
          options={{ animation: 'fade_from_bottom', gestureEnabled: false }}
        />
        <Stack.Screen
          name="camera/custom"
          options={{ animation: 'fade_from_bottom', gestureEnabled: false }}
        />
        <Stack.Screen name="preview" options={{ animation: 'fade' }} />
      </Stack>
    </GestureHandlerRootView>
  );
}
