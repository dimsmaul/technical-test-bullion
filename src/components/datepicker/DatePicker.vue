<script setup lang="ts">
import type { DateValue } from "@internationalized/date";
import {
  DateFormatter,
  getLocalTimeZone,
  parseDate,
} from "@internationalized/date";
import { CalendarIcon } from "lucide-vue-next";
import { computed } from "vue";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import MonthYearCalender from "../month-year-calender/MonthYearCalender.vue";

const df = new DateFormatter("en-US", {
  dateStyle: "long",
});

const props = defineProps<{
  modelValue?: DateValue | Date;
  placeholder?: string;
}>();

const emit = defineEmits<{
  (e: "update:modelValue", value: DateValue | undefined): void;
}>();

const value = computed(() => {
  if (!props.modelValue) return undefined;

  if ("calendar" in props.modelValue) {
    return props.modelValue as DateValue;
  }

  if (props.modelValue instanceof Date) {
    const year = props.modelValue.getFullYear();
    const month = String(props.modelValue.getMonth() + 1).padStart(2, "0");
    const day = String(props.modelValue.getDate()).padStart(2, "0");
    return parseDate(`${year}-${month}-${day}`);
  }

  return undefined;
});

const handleValueChange = (newValue: DateValue | undefined) => {
  emit("update:modelValue", newValue);
};
</script>

<template>
  <Popover>
    <PopoverTrigger as-child>
      <Button
        variant="outline"
        :class="
          cn(
            'w-full justify-between text-left font-normal',
            !value && 'text-muted-foreground'
          )
        "
      >
        {{
          value
            ? df.format(value.toDate(getLocalTimeZone()))
            : placeholder || "Pick a date"
        }}
        <CalendarIcon class="mr-2 h-4 w-4" />
      </Button>
    </PopoverTrigger>
    <PopoverContent class="w-auto p-0">
      <MonthYearCalender
        :model-value="value"
        @update:model-value="handleValueChange"
        initial-focus
      />
    </PopoverContent>
  </Popover>
</template>
