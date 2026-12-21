import "../global.css";
import {
  IBMPlexSansHebrew_400Regular,
  IBMPlexSansHebrew_500Medium,
  IBMPlexSansHebrew_600SemiBold,
} from "@expo-google-fonts/ibm-plex-sans-hebrew";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { HeroUINativeProvider } from "heroui-native/provider";
import { useEffect } from "react";
import { AppState } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Uniwind } from "uniwind";
import { useHouseholdStore } from "@/store/household-store";

SplashScreen.preventAutoHideAsync();
// One theme for now. A dark one means adding `@variant dark` in global.css.
Uniwind.setTheme("light");

export default function RootLayout() {
  const [loaded, error] = useFonts({
    "IBMPlexSansHebrew-Regular": IBMPlexSansHebrew_400Regular,
    "IBMPlexSansHebrew-Medium": IBMPlexSansHebrew_500Medium,
    "IBMPlexSansHebrew-SemiBold": IBMPlexSansHebrew_600SemiBold,
  });
  const ready = loaded || error !== null;
  const refresh = useHouseholdStore((s) => s.refresh);

  useEffect(() => {
    if (ready) SplashScreen.hide();
  }, [ready]);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") refresh();
    });
    return () => subscription.remove();
  }, [refresh]);

  if (!ready) return null;
  return (
    // app.json forces right to left in our own builds. Expo Go ignores that, so the direction is set here too.
    <GestureHandlerRootView style={{ flex: 1, direction: "rtl" }}>
      <HeroUINativeProvider config={{ isRTL: true }}>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false }} />
      </HeroUINativeProvider>
    </GestureHandlerRootView>
  );
}
