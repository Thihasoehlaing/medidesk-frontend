<template>
  <div class="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
    <button
      type="button"
      class="rounded-lg px-3 py-2 text-sm"
      :class="mode === 'text' ? active : inactive"
      @click="$emit('change', 'text')"
    >
      Text
    </button>

    <button
      type="button"
      class="rounded-lg px-3 py-2 text-sm"
      :class="mode === 'voice' ? active : inactive"
      @click="$emit('change', 'voice')"
    >
      Voice
    </button>
  </div>
</template>

<script setup>
defineProps({
  mode: { type: String, default: "text" },
});

defineEmits(["change"]);

const active = "bg-cyan-700 text-white";
const inactive = "text-slate-700 hover:bg-slate-50";
</script>
