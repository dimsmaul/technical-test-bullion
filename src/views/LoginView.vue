<script setup lang="ts">
import { Input } from "@/components/ui/input";
import AuthAttr from "../components/AuthAttr.vue";
import { Button } from "@/components/ui/button";
import { useForm } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import * as z from "zod";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useMutation } from "@tanstack/vue-query";
import { loginApi } from "@/api/login.api";
import { useAuthStore } from "@/store/useAuthStore";
import { ref } from "vue";
import router from "@/router";
import { loginFormSchema } from "@/components/validation/login.validation";

const { setData } = useAuthStore();

const error = ref<string | null>(null);



type validationSchema = z.infer<typeof loginFormSchema>;
const form = useForm({
  validationSchema: toTypedSchema(loginFormSchema),
});

const { mutate } = useMutation({
  mutationFn: (values: { email: string; password: string }) =>
    loginApi(values.email, values.password),
  onSuccess: (data) => {
    setData(data);
    router.push("/dashboard");
  },
  onError: (err) => {
    console.error("Login failed:", err);
    error.value = err.message || "Terjadi kesalahan.";
  },
});

const onSubmit = form.handleSubmit((values: validationSchema) => {
  mutate(values as { email: string; password: string });
});
</script>

<template>
  <div class="w-screen h-screen flex overflow-hidden">
    <AuthAttr color="primary" />
    <form
      @submit="onSubmit"
      class="w-2/3 h-screen justify-center items-center flex"
    >
      <div class="flex flex-col gap-5 w-1/2">
        <div>
          <h1 class="text-4xl font-semibold">
            Login Admin
          </h1>

          <div v-if="error" class="text-red-500 text-sm">
            {{ error }}
          </div>
        </div>

        <FormField v-slot="{ componentField }" name="email">
          <FormItem>
            <FormLabel>Email</FormLabel>
            <FormControl>
              <Input placeholder="Masukkan Email" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
        <FormField v-slot="{ componentField }" name="password">
          <FormItem>
            <FormLabel>Passsword</FormLabel>
            <FormControl>
              <Input
                type="password"
                placeholder="Masukkan Password"
                v-bind="componentField"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
        <Button type="submit">Masuk</Button>
        <div>
          <p class="text-sm text-muted-foreground">
            Belum punya akun?
            <router-link to="/register" class="text-primary"
              >Daftar</router-link
            >
          </p>
        </div>
      </div>
    </form>
  </div>
</template>
