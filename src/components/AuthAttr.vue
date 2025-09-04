<script lang="ts" setup>
type Props = {
  color?: 'primary' | 'secondary'
}

const props = defineProps<Props>()
</script>

<template>
  <div class="px-10 py-12 w-1/3 h-screen" :class="props.color === 'primary' ? 'bg-primary' : 'bg-secondary'">
    <img
      src="./../assets/logomark-bei-white-1.png"
      class="absolute top-0 left-0 w-[300px]"
      alt=""
    />
    <img src="./../assets/logo-bei-white-1.png" alt="" />
  </div>
</template>
