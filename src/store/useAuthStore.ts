import { defineStore } from "pinia";
import type { LoginResponseData } from "@/types/login.type";

type AuthStoreType = {
  email: string | null;
  name: string | null;
  token: string | null;
  setData: (user: LoginResponseData) => void;
  clearData: () => void;
}

export const useAuthStore = defineStore("auth", {
  state: (): Pick<AuthStoreType, "email" | "name" | "token"> => ({
    email: null,
    name: null,
    token: null
  }),

  actions: {
    setData(user: LoginResponseData) {
      this.email = user.email;
      this.name = user.name;
      this.token = user.token;
    },
    clearData() {
      this.email = null;
      this.name = null;
      this.token = null;
    },
  },

  //   persist
  persist: {
    key: "auth",
    storage: localStorage,
  },
});
