import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { PublicUser } from '@jovo/shared';

type Locale = 'uz' | 'ru' | 'en';
type Theme = 'light' | 'dark';
/**
 * `accessToken` is null for an account whose token is not in memory — after a
 * reload only the account list survives, because tokens are never written to
 * disk (see `partialize`). The current session comes back from the httpOnly
 * refresh cookie instead.
 */
export type AccountSession = { accessToken: string | null; user: PublicUser };

type AppState = {
  accessToken: string | null;
  user: PublicUser | null;
  accounts: AccountSession[];
  locale: Locale;
  theme: Theme;
  notificationsEnabled: boolean;
  setSession: (accessToken: string, user: PublicUser) => void;
  /** False when that account's token is gone (e.g. after a reload). */
  switchAccount: (userId: string) => boolean;
  clearSession: () => void;
  setLocale: (locale: Locale) => void;
  setTheme: (theme: Theme) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      accessToken: null,
      user: null,
      accounts: [],
      locale: 'uz',
      theme: 'dark',
      notificationsEnabled: false,
      setSession: (accessToken, user) => set((state) => ({
        accessToken,
        user,
        accounts: [...state.accounts.filter((account) => account.user.id !== user.id), { accessToken, user }],
      })),
      switchAccount: (userId) => {
        const account = useAppStore.getState().accounts.find((item) => item.user.id === userId);
        if (!account?.accessToken) return false;
        set({ accessToken: account.accessToken, user: account.user });
        return true;
      },
      clearSession: () => set((state) => {
        const accounts = state.accounts.filter((account) => account.user.id !== state.user?.id);
        const next = accounts[0];
        return {
          accounts,
          accessToken: next?.accessToken ?? null,
          user: next?.user ?? null,
        };
      }),
      setLocale: (locale) => set({ locale }),
      setTheme: (theme) => {
        document.documentElement.dataset.theme = theme;
        set({ theme });
      },
      setNotificationsEnabled: (notificationsEnabled) => set({ notificationsEnabled }),
    }),
    {
      name: 'jovo-preferences',
      /**
       * Tokens never reach localStorage: anything stored there is readable by
       * any injected script, which would undo the point of keeping the refresh
       * token in an httpOnly cookie. Only preferences and *who* was signed in
       * are persisted, so the account switcher still has its list; the session
       * itself is restored through the refresh cookie on boot.
       */
      partialize: (state) => ({
        locale: state.locale,
        theme: state.theme,
        notificationsEnabled: state.notificationsEnabled,
        accounts: state.accounts.map((account) => ({ user: account.user, accessToken: null })),
      }),
    },
  ),
);
