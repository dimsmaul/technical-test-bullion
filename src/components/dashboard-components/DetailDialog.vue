<script setup lang="ts">
import { useMutation, useQuery, useQueryClient } from "@tanstack/vue-query";
import PreviewDetail from "../preview-detail/PreviewDetail.vue";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { userDeleteApi, userDetailsApi } from "@/api/dashboard.api";
import { watch } from "vue";
import { Label } from "../ui/label";
import { Button } from "../ui/button";

const props = defineProps<{
  id: string;
  open: boolean;
}>();

const emit = defineEmits<{
  (e: "update:open", value: boolean): void;
  (e: "close"): void;
  (e: "edited:open", value: string): void;
}>();

const { data, isLoading, refetch } = useQuery({
  queryKey: ["userDetails", props.id, props.open],
  queryFn: () => userDetailsApi(props.id as string),
  enabled: !!props.id && props.open,
  staleTime: 0,
  refetchOnMount: true,
  refetchOnWindowFocus: false,
});

const queryClient = useQueryClient();
const { mutate } = useMutation({
  mutationFn: () => userDeleteApi(props.id),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["userList"] });
    emit("close");
  },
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

const handleEdited = () => {
  emit("edited:open", props.id);
};
</script>

<template>
  <Dialog :open="props.open" @update:open="handleOpenChange">
    <DialogContent>
      <DialogHeader>
        <DialogTitle>
          Lihat User
        </DialogTitle>
      </DialogHeader>
      <div v-if="isLoading">
        <div class="flex flex-col gap-3">
          <div class="h-10 bg-gray-200 animate-pulse"></div>
          <div class="h-10 bg-gray-200 animate-pulse"></div>
          <div class="h-10 bg-gray-200 animate-pulse"></div>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-6" v-else>
        <div class="col-span-2 flex flex-col gap-2 items-center justify-center">
          <Label>Foto Profil</Label>
          <img
            :src="'data:image/png;base64,' + data?.photo"
            alt="base64 image"
            class="h-36 w-36 rounded-full"
          />
        </div>
        <PreviewDetail label="Nama Depan" :value="data?.first_name || ''" />
        <PreviewDetail label="Nama Belakang" :value="data?.last_name || ''" />
        <PreviewDetail
          label="Jenis Kelamin"
          :value="data?.gender == 'male' ? 'Laki-laki' : 'Perempuan'"
        />
        <PreviewDetail
          label="Tanggal Lahir"
          :value="
            Intl.DateTimeFormat('en-GB', {
              month: 'long',
              year: 'numeric',
              day: 'numeric',
            }).format(new Date(data?.date_of_birth || ''))
          "
        />
        <PreviewDetail
          label="Email"
          :value="data?.email || ''"
          class="col-span-2"
        />
        <PreviewDetail
          label="Nomor Telepon"
          :value="data?.phone || ''"
          class="col-span-2"
        />
        <PreviewDetail
          label="Alamat"
          :value="data?.address || ''"
          class="col-span-2"
        />
        <Button @click="handleEdited">Edit</Button>
        <Button @click="mutate" variant="destructive">Delete</Button>
      </div>
    </DialogContent>
  </Dialog>
</template>
