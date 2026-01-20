<template>
  <div class="space-y-3">
    <div>
      <h2 class="text-lg font-semibold text-slate-900">Choose your language</h2>
      <p class="text-sm text-slate-600">Select the language you’re comfortable with.</p>
    </div>

    <div class="grid gap-3 sm:grid-cols-2">
      <button
        v-for="opt in LANG_OPTIONS"
        :key="opt.key"
        type="button"
        class="rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm hover:bg-slate-50"
        :class="selected === opt.key ? 'ring-2 ring-cyan-200 border-cyan-200' : ''"
        @click="$emit('select', opt.key)"
      >
        <div class="text-sm font-semibold text-slate-900">{{ opt.label }}</div>
        <div class="text-sm text-slate-600">{{ opt.native }}</div>
        <div class="mt-2 text-[11px] text-slate-400">{{ opt.key }}</div>
      </button>
    </div>
  </div>
</template>

<script setup>
import { LANG_OPTIONS } from "@/utils/languages";

defineProps({
  selected: { type: String, default: null },
});

defineEmits(["select"]);
</script>
