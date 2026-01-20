<template>
  <div class="rounded-2xl border border-slate-200 bg-white shadow-sm">
    <div class="border-b border-slate-200 px-4 py-3">
      <div class="text-sm font-semibold text-slate-900">{{ tt("chat.headerTitle") }}</div>
      <div class="text-xs text-slate-500">
        {{ tt("chat.askExamples") }}
      </div>
    </div>

    <MessageList :messages="messages" :loading="loading" />

    <div class="border-t border-slate-200 px-4 py-3 space-y-3">
      <ChatComposer
        v-if="mode === 'text'"
        :disabled="loading"
        @send="handleSendText"
      />

      <VoiceRecorder v-else :disabled="loading" />

      <div class="text-xs text-slate-500">
        {{ tt("ui.tipSwitch") }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useStore } from "vuex";

import MessageList from "@/components/chat/MessageList.vue";
import ChatComposer from "@/components/chat/ChatComposer.vue";
import VoiceRecorder from "@/components/chat/VoiceRecorder.vue";
import { t } from "@/i18n";

const store = useStore();

const language = computed(() => store.state.chat.language);
const messages = computed(() => store.state.chat.messages);
const loading = computed(() => store.state.chat.loading);
const mode = computed(() => store.state.chat.inputMode);

function tt(k) {
  return t(language.value, k);
}

function handleSendText(text) {
  store.dispatch("chat/sendText", { text });
}
</script>
