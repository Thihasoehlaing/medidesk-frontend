<template>
  <div ref="listEl" class="h-[55vh] overflow-y-auto px-4 py-4 space-y-3">
    <MessageBubble v-for="m in messages" :key="m.id" :message="m" />

    <div v-if="loading" class="text-sm text-slate-500">
      Typing…
    </div>
  </div>
</template>

<script setup>
import { nextTick, ref, watch } from "vue";
import MessageBubble from "@/components/chat/MessageBubble.vue";

const props = defineProps({
  messages: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
});

const listEl = ref(null);

let autoPlayer = null;
let lastAutoPlayedId = null;

function ensurePlayer() {
  if (!autoPlayer) autoPlayer = new Audio();
  return autoPlayer;
}

async function scrollToBottom() {
  await nextTick();
  if (listEl.value) listEl.value.scrollTop = listEl.value.scrollHeight;
}

watch(
  () => props.messages.length,
  async () => {
    await scrollToBottom();

    const last = props.messages[props.messages.length - 1];
    const audioUrl = last?.meta?.audioUrl;

    // ✅ Auto-play ONLY for assistant audio and only once per message
    if (last?.role === "assistant" && audioUrl && last.id !== lastAutoPlayedId) {
      try {
        lastAutoPlayedId = last.id;
        const player = ensurePlayer();
        player.pause();
        player.currentTime = 0;
        player.src = audioUrl;
        await player.play();
      } catch {
        // Autoplay may be blocked; user can still play manually.
      }
    }
  }
);
</script>
