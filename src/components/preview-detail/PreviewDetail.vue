<script setup lang="ts">
import { cn } from "@/lib/utils";
import { Label } from "../ui/label";

const props = defineProps<{
  label: string;
  value: string;
  class?: string;
}>();
</script>

<template>
  <div :class="cn(props.class)">
    <Label>{{ props.label }}</Label>
    <span>{{ props.value }}</span>
  </div>
</template>
