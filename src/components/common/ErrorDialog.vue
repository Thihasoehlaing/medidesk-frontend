<template>
  <div
    v-if="open"
    class="fixed inset-0 z-50 flex items-center justify-center px-4"
    role="dialog"
    aria-modal="true"
  >
    <div class="absolute inset-0 bg-black/30" @click="$emit('close')" />

    <div class="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
      <div class="flex items-start justify-between gap-3">
        <div>
          <h3 class="text-base font-semibold text-slate-900">Unable to start chat</h3>
          <p class="mt-2 whitespace-pre-wrap text-sm text-slate-600">{{ message }}</p>
        </div>

        <button
          type="button"
          class="rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-100"
          @click="$emit('close')"
          aria-label="Close"
        >
          ✕
        </button>
      </div>

      <div class="mt-4 flex justify-end">
        <button
          type="button"
          class="rounded-xl bg-cyan-700 px-4 py-2 text-sm font-medium text-white hover:bg-cyan-800"
          @click="$emit('close')"
        >
          OK
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  open: { type: Boolean, default: false },
  message: { type: String, default: "" },
});

defineEmits(["close"]);
</script>
