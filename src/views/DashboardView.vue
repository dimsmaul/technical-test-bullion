<script lang="ts" setup>
import DataTable from "@/components/data-table/DataTable.vue";
import { h, ref } from "vue";
import type { ColumnDef } from "@tanstack/vue-table";
import type { UserDataResponse } from "@/types/dashboard.type";
import { Eye, SquarePen } from "lucide-vue-next";
import DetailDialog from "@/components/dashboard-components/DetailDialog.vue";
import EditDialog from "@/components/dashboard-components/EditDialog.vue";
import { Button } from "@/components/ui/button";
import { userListApi } from "@/api/dashboard.api";
import { useQuery } from "@tanstack/vue-query";

const pages = ref(0);

const { data, isLoading, isFetching } = useQuery({
  queryKey: ["userList", pages.value],
  queryFn: () => userListApi({ limit: 5, offset: pages.value * 5 }),
});

const detail = ref({
  id: "",
  open: false,
});

const edit = ref({
  id: "",
  open: false,
});

const columns: ColumnDef<UserDataResponse>[] = [
  {
    accessorKey: "_id",
    header: () => h("div", { class: "text-center" }, "Account ID"),
    cell: ({ row }) =>
      h("div", { class: "text-center" }, "#" + row.getValue("_id")),
  },
  {
    accessorKey: "name",
    header: "Name",
  },

  {
    accessorKey: "date_of_birth",
    header: "Date",
    cell: ({ row }) => {
      const date = new Date(row.getValue("date_of_birth"));
      return Intl.DateTimeFormat("en-GB", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(date);
    },
  },
  {
    accessorKey: "status",
    header: () => h("div", { class: "text-center" }, "Status"),
    cell: ({}) =>
      h(
        "div",
        {
          class: "bg-green-300/20 rounded-full py-1 text-green-500 text-center",
        },
        "Registered"
      ),
  },
  {
    accessorKey: "action",
    header: () => h("div", { class: "text-center" }, "Action"),
    cell: ({ row }) =>
      h("div", { class: "flex item-center justify-center flex-row gap-5" }, [
        h(
          "button",
          {
            class: "flex items-center justify-center gap-1 text-primary",
            onClick: () => {
              detail.value.id = row.getValue("_id");
              detail.value.open = true;
            },
          },
          [h(Eye, { class: "size-5" }), "Lihat"]
        ),
        h(
          "button",
          {
            class: "flex items-center justify-center gap-1 text-primary",
            onClick: () => {
              edit.value.id = row.getValue("_id");
              edit.value.open = true;
            },
          },
          [h(SquarePen, { class: "size-5" }), "Edit"]
        ),
      ]),
  },
];

const handleOpenEdited = (id: string) => {
  edit.value.open = true;
  edit.value.id = id;

  detail.value.open = false;
  detail.value.id = "";
};
</script>

<template>
  <div class="py-3 mx-auto">
    <DataTable
      :columns="columns"
      :data="data || []"
      :isLoading="isLoading || isFetching"
    />
    <div class="flex items-center justify-end gap-2 mt-4">
      <Button
        size="icon"
        v-for="(_, index) in Array.from({ length: 3 })"
        :key="index"
        @click="pages = index"
        :variant="pages === index ? 'default' : 'outline'"
        >{{ index + 1 }}</Button
      >
    </div>
  </div>
  <DetailDialog
    :id="detail.id"
    :open="detail.open"
    @update:open="detail.open = $event"
    @close="
      () => {
        detail.open = false;
        detail.id = '';
      }
    "
    @edited:open="handleOpenEdited"
  />
  <EditDialog
    :id="edit.id"
    :open="edit.open"
    @update:open="edit.open = $event"
    @close="
      () => {
        edit.open = false;
        edit.id = '';
      }
    "
  />
</template>
