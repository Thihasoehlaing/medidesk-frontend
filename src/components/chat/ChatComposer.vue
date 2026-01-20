<template>
  <form class="flex items-end gap-2" @submit.prevent="submit">
    <textarea
      v-model="text"
      :disabled="disabled"
      rows="1"
      class="min-h-10.5 flex-1 resize-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm
             text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-200"
      placeholder="Type your message…"
      @keydown.enter.exact.prevent="submit"
      @keydown.enter.shift.exact.stop
    />

    <button
      type="submit"
      :disabled="disabled || !canSend"
      class="h-10.5 rounded-xl bg-cyan-700 px-4 text-sm font-medium text-white hover:bg-cyan-800
             disabled:cursor-not-allowed disabled:opacity-60"
    >
      Send
    </button>
  </form>

  <div class="mt-2 text-xs text-slate-500">
    Enter to send • Shift+Enter for new line
  </div>
</template>

<script setup>
import { computed, ref } from "vue";

const props = defineProps({
  disabled: { type: Boolean, default: false },
});

const emit = defineEmits(["send"]);

const text = ref("");

const canSend = computed(() => text.value.trim().length > 0);

function submit() {
  const msg = text.value.trim();
  if (!msg || props.disabled) return;
  emit("send", msg);
  text.value = "";
}
</script>
