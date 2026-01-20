<template>
  <button
    :type="type"
    :disabled="disabled"
    class="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition
           disabled:cursor-not-allowed disabled:opacity-60"
    :class="variantClass"
  >
    <slot />
  </button>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  type: { type: String, default: "button" },
  variant: { type: String, default: "primary" }, // primary | ghost
  disabled: { type: Boolean, default: false },
});

const variantClass = computed(() => {
  if (props.variant === "ghost") {
    return "bg-transparent text-slate-700 hover:bg-slate-100";
  }
  return "bg-cyan-700 text-white hover:bg-cyan-800";
});
</script>
