import Storage from "expo-sqlite/kv-store";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { today, type Day } from "@/core/dates";
import { advance, type Box, type Household } from "@/core/household";
import { savedState } from "@/store/schema";

type State = {
  household: Household | null;
  /** False until the plan is confirmed, so leaving in the middle starts over with the details filled in. */
  onboarded: boolean;
  today: Day;
  start: (household: Household) => void;
  finishOnboarding: () => void;
  update: (change: (h: Household) => Household) => void;
  updateBox: (change: Partial<Box>) => void;
  /** Call when the app comes back to the front. A phone app stays open for days. */
  refresh: () => void;
  cancel: () => void;
};

/** Local only for now. Task 27 puts a server behind this file, and the screens stay as they are. */
export const useHouseholdStore = create<State>()(
  persist(
    (set) => ({
      household: null,
      onboarded: false,
      today: today(),
      start: (household) => set({ household }),
      finishOnboarding: () => set({ onboarded: true }),
      update: (change) => set((s) => (s.household ? { household: change(s.household) } : s)),
      updateBox: (change) =>
        set((s) => (s.household ? { household: { ...s.household, box: { ...s.household.box, ...change } } } : s)),
      refresh: () =>
        set((s) => {
          const now = today();
          if (now === s.today) return s;
          return { today: now, household: s.household && advance(s.household, now) };
        }),
      cancel: () => set({ household: null, onboarded: false }),
    }),
    {
      name: "diappy.household",
      version: 1,
      storage: createJSONStorage(() => ({
        getItem: (key) => Storage.getItemSync(key),
        setItem: (key, value) => Storage.setItemSync(key, value),
        removeItem: (key) => Storage.removeItemSync(key),
      })),
      partialize: ({ household, onboarded }) => ({ household, onboarded }),
      merge: (persisted, current) => {
        const saved = savedState.safeParse(persisted);
        if (!saved.success) return current;
        const { household, onboarded } = saved.data;
        return { ...current, onboarded, household: household && advance(household, current.today) };
      },
    },
  ),
);

/** For screens under (member), which only render once a household exists. */
export function useHousehold(): Household {
  const household = useHouseholdStore((s) => s.household);
  if (!household) throw new Error("useHousehold needs a household. Is this screen outside (member)?");
  return household;
}
