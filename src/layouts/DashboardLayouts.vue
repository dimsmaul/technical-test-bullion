<script setup lang="ts">
import { cn } from "@/lib/utils";
import { Menu } from "lucide-vue-next";
import { useRoute } from "vue-router";

const location = useRoute();

const menu = [
  {
    title: "User Aktif",
    path: "/dashboard",
  },
  {
    title: "Menu 2",
    path: "/menu-2",
  },
  {
    title: "Menu 3",
    path: "/menu-3",
  },
  {
    title: "Menu 4",
    path: "/menu-4",
  },
  {
    title: "Menu 5",
    path: "/menu-5",
  },
];
</script>

<template>
  <div class="flex h-screen w-screen overflow-hidden">
    <!-- Sidebar -->
    <div class="h-screen overflow-hidden sticky top-0 w-[25vw] pt-10">
      <div class="px-5 flex justify-between items-center">
        <img src="../assets/logo-bei-1.png" alt="" />

        <Menu class="size-5" />
      </div>
      <div class="flex flex-col mt-5">
        <div v-for="item in menu" :key="item.path">
          <router-link :to="item.path">
            <div
              :class="
                cn('py-2 px-4 ', {
                  'bg-primary text-white': location.path === item.path,
                })
              "
            >
              {{ item.title }}
            </div>
          </router-link>
        </div>
      </div>
    </div>
    <div class="bg-[#f2f3fc] min-h-screen p-5 flex flex-col gap-5 w-[75vw]">
      <!-- Header -->
      <div class="p-5 rounded-md bg-white">
        <h1 class="text-3xl font-bold">User Aktif</h1>
      </div>
      <!-- Content -->
      <div class="p-3 rounded-md bg-white h-fit">
        <router-view />
      </div>
    </div>
  </div>
</template>
