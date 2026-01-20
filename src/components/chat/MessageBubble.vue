<template>
  <div class="flex" :class="isUser ? 'justify-end' : 'justify-start'">
    <div
      class="max-w-[80%] rounded-2xl px-4 py-3 shadow-sm"
      :class="isUser ? 'bg-cyan-700 text-white' : 'bg-slate-100 text-slate-900'"
    >
      <div class="whitespace-pre-wrap text-sm">{{ message.text }}</div>

      <!-- ✅ Audio under the text -->
      <div v-if="audioUrl" class="mt-3">
        <audio :src="audioUrl" controls class="w-full" />
      </div>

      <div class="mt-2 text-[11px]" :class="isUser ? 'text-white/70' : 'text-slate-500'">
        {{ timeText }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  message: { type: Object, required: true },
});

const isUser = computed(() => props.message.role === "user");
const audioUrl = computed(() => props.message?.meta?.audioUrl || "");

const timeText = computed(() => {
  try {
    return new Date(props.message.ts).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
});
</script>
