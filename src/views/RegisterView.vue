<script setup lang="ts">
import AuthAttr from "../components/AuthAttr.vue";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import DatePicker from "@/components/datepicker/DatePicker.vue";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import { getLocalTimeZone } from "@internationalized/date";
import { useMutation } from "@tanstack/vue-query";
import { registerApi } from "@/api/register.api";
import type { RegisterBody } from "@/types/register.type";
import { ref } from "vue";
import router from "@/router";
import PasswordInput from "@/components/password-input/PasswordInput.vue";
import { registerFormSchema } from "@/components/validation/register.validation";

const error = ref<string | null>(null);

type validationSchema = z.infer<typeof registerFormSchema>;
const form = useForm({
  validationSchema: toTypedSchema(registerFormSchema),
});

const { mutate } = useMutation({
  mutationFn: (values: RegisterBody) => registerApi(values),
  onSuccess: () => {
    router.push("/");
  },
  onError: (err) => {
    console.error("Login failed:", err);
    error.value = err.message || "Terjadi kesalahan.";
  },
});

const onSubmit = form.handleSubmit((values: validationSchema) => {
  console.log(values);
  const { confirm_password, ...rest } = values;
  const newbody = {
    ...rest,
    date_of_birth: values.date_of_birth?.toISOString(),
  };
  mutate(newbody);
});
</script>

<template>
  <div class="w-screen h-screen flex overflow-hidden">
    <AuthAttr color="secondary" />
    <form
      @submit.prevent="onSubmit"
      class="w-2/3 min-h-screen justify-center items-center flex overflow-auto"
    >
      <div class="grid grid-cols-2 gap-5 w-1/2">
        <h1 class="text-4xl font-semibold col-span-2">
          Daftar
        </h1>
        <FormField v-slot="{ componentField }" name="first_name">
          <FormItem>
            <FormLabel>Nama Depan</FormLabel>
            <FormControl>
              <Input
                placeholder="Masukkan Nama Depan"
                v-bind="componentField"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
        <FormField v-slot="{ componentField }" name="last_name">
          <FormItem>
            <FormLabel>Nama Belakang</FormLabel>
            <FormControl>
              <Input
                placeholder="Masukkan Nama Belakang"
                v-bind="componentField"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>

        <FormField v-slot="{ componentField }" name="gender">
          <FormItem>
            <FormLabel>Jenis Kelamin</FormLabel>
            <FormControl>
              <Select v-bind="componentField">
                <SelectTrigger class="w-full">
                  <SelectValue placeholder="Pilih Jenis Kelamin" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Laki-laki</SelectItem>
                  <SelectItem value="female">Perempuan</SelectItem>
                </SelectContent>
              </Select>
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>

        <FormField v-slot="{ field, value }" name="date_of_birth">
          <FormItem>
            <FormLabel>Tanggal Lahir</FormLabel>
            <FormControl>
              <DatePicker
                placeholder="Masukkan Tanggal Lahir"
                :model-value="value"
                @update:model-value="
                  field.onChange($event?.toDate(getLocalTimeZone()))
                "
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
        <div class="col-span-2">
          <FormField v-slot="{ componentField }" name="email">
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="Masukkan Email" v-bind="componentField" />
              </FormControl>
              <FormMessage />
            </FormItem>
          </FormField>
        </div>
        <div class="col-span-2">
          <FormField
            v-slot="{ componentField }"
            name="phone"
            class="col-span-2"
          >
            <FormItem>
              <FormLabel>No. Handphone</FormLabel>
              <FormControl>
                <Input
                  placeholder="Masukkan No. Handphone"
                  v-bind="componentField"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          </FormField>
        </div>

        <div class="col-span-2">
          <FormField
            v-slot="{ componentField }"
            name="address"
            class="col-span-2"
          >
            <FormItem>
              <FormLabel>Alamat</FormLabel>
              <FormControl>
                <Input placeholder="Masukkan Alamat" v-bind="componentField" />
              </FormControl>
              <FormMessage />
            </FormItem>
          </FormField>
        </div>

        <FormField v-slot="{ componentField }" name="password">
          <FormItem>
            <FormLabel>Password</FormLabel>
            <FormControl>
              <!-- <Input
                type="password"
                placeholder="Masukkan Password"
                v-bind="componentField"
              /> -->
              <PasswordInput
                type="password"
                placeholder="Masukkan Password"
                v-bind="componentField"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>

        <FormField v-slot="{ componentField }" name="confirm_password">
          <FormItem>
            <FormLabel>Konfirmasi Password</FormLabel>
            <FormControl>
              <PasswordInput
                type="password"
                placeholder="Konfirmasi Password"
                v-bind="componentField"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
        <div class="col-span-2">
          <FormField v-slot="{ componentField }" name="photo">
            <FormItem>
              <FormLabel>Foto Profil</FormLabel>
              <FormControl>
                <Input
                  type="file"
                  placeholder="Pilih Foto Profil"
                  v-bind="componentField"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          </FormField>
        </div>

        <Button variant="secondary" class="col-span-2" type="submit">
          Tambah
        </Button>
        <div>
          <p class="text-sm text-muted-foreground">
            Sudah punya akun?
            <router-link to="/" class="text-primary">Masuk</router-link>
          </p>
        </div>
      </div>
    </form>
  </div>
</template>
