<script setup lang="ts">
import { useMutation, useQuery, useQueryClient } from "@tanstack/vue-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { userDetailsApi, userUpdateApi } from "@/api/dashboard.api";
import { ref, watch } from "vue";
import { Button } from "../ui/button";
import { z } from "zod";
import { useForm } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import type { RegisterBody } from "@/types/register.type";
import { Input } from "@/components/ui/input";
import DatePicker from "@/components/datepicker/DatePicker.vue";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { getLocalTimeZone } from "@internationalized/date";
import PasswordInput from "@/components/password-input/PasswordInput.vue";
import { updateFormSchema } from "../validation/edit.validation";

const error = ref<string | null>(null);

const props = defineProps<{
  id: string;
  open: boolean;
}>();

const emit = defineEmits<{
  (e: "update:open", value: boolean): void;
  (e: "close"): void;
}>();

const { data, isLoading, refetch } = useQuery({
  queryKey: ["userDetails", props.id, props.open],
  queryFn: () => userDetailsApi(props.id as string),
  enabled: !!props.id && props.open,
  staleTime: 0,
  refetchOnMount: true,
  refetchOnWindowFocus: false,
});

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen && props.id) {
      refetch();
    }
  },
  { immediate: true }
);

const handleOpenChange = (isOpen: boolean) => {
  emit("update:open", isOpen);
  if (!isOpen) {
    emit("close");
  }
};

type validationSchema = z.infer<typeof updateFormSchema>;
const form = useForm({
  validationSchema: toTypedSchema(updateFormSchema),
});

watch(
  () => data.value,
  (newData) => {
    if (newData) {
      form.resetForm({
        values: {
          first_name: newData.first_name || "",
          last_name: newData.last_name || "",
          email: newData.email || "",
          phone: newData.phone || "",
          address: newData.address || "",
          password: "",
          confirm_password: "",
          gender: newData.gender,
          date_of_birth: new Date(newData.date_of_birth),
        },
      });
    }
  },
  { immediate: true }
);

const queryClient = useQueryClient();

const { mutate } = useMutation({
  mutationFn: (values: RegisterBody) => userUpdateApi(props.id, values),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["userList"] });
    emit("close");
  },
  onError: (err) => {
    console.error("Login failed:", err);
    error.value = err.message || "Login failed. Please try again.";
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
  <Dialog :open="props.open" @update:open="handleOpenChange">
    <DialogContent>
      <DialogHeader>
        <DialogTitle>
          Edit User
        </DialogTitle>
      </DialogHeader>
      <div v-if="isLoading">
        <div class="flex flex-col gap-3">
          <div class="h-10 bg-gray-200 animate-pulse"></div>
          <div class="h-10 bg-gray-200 animate-pulse"></div>
          <div class="h-10 bg-gray-200 animate-pulse"></div>
        </div>
      </div>
      <form
        v-else
        @submit.prevent="onSubmit"
        class="justify-center items-center flex w-full overflow-auto"
      >
        <div class="grid grid-cols-2 gap-5 w-full">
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
                  <Input
                    placeholder="Masukkan Alamat"
                    v-bind="componentField"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            </FormField>
          </div>

          <FormField v-slot="{ componentField }" name="password">
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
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

          <Button class="col-span-2" type="submit">
            Simpan
          </Button>
        </div>
      </form>
    </DialogContent>
  </Dialog>
</template>
