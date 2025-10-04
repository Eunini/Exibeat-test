"use client";

import { create } from "zustand";
import { CURRENT_USER } from "@/lib/mockData";

type User = {
  _id: string;
  name: string;
  email: string;
  profilePicture?: string;
  bio?: string;
  location?: string;
  genres?: string[];
  followersCount?: number;
  followingCount?: number;
};

type Store = {
  user: User;
  isLoading: boolean;
  setUser: (user?: User) => void;
  patchUser: (user?: Partial<User>) => void;
  reset: () => void;
};

export const useUserStore = create<Store>((set) => ({
  user: CURRENT_USER, // Always start with mock current user
  isLoading: false,
  setUser: (user) => set((state) => ({ ...state, user: user || CURRENT_USER })),
  patchUser: (user) =>
    set((state) => ({ ...state, user: { ...state.user, ...user } })),
  reset: () => set({ user: CURRENT_USER, isLoading: false }),
}));

export default useUserStore;
