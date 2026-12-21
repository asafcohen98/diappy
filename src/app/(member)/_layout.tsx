import { Redirect, Stack } from "expo-router";
import { useHouseholdStore } from "@/store/household-store";

/** Everything in here can rely on a household. Cancelling lands back on the welcome screen. */
export default function MemberLayout() {
  const exists = useHouseholdStore((s) => s.household !== null);
  return exists ? <Stack screenOptions={{ headerShown: false }} /> : <Redirect href="/" />;
}
