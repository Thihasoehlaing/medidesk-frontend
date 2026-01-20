<template>
  <div class="space-y-4">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div class="space-y-1">
        <h1 class="text-xl font-semibold text-slate-900">{{ tt("ui.chat") }}</h1>
        <div class="text-sm text-slate-600">
          {{ tt("ui.language") }}:
          <span class="font-medium text-slate-900">{{ languageDisplay }}</span>
        </div>
      </div>

      <div class="flex items-center gap-2">
        <ModeToggle :mode="mode" @change="setMode" />

        <button
          type="button"
          class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
          @click="reset"
        >
          {{ tt("ui.reset") }}
        </button>
      </div>
    </div>

    <div
      v-if="error"
      class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
    >
      {{ error }}
    </div>

    <ChatWindow />
  </div>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useStore } from "vuex";

import ChatWindow from "@/components/chat/ChatWindow.vue";
import ModeToggle from "@/components/chat/ModeToggle.vue";
import { t, languageLabel } from "@/i18n";

const router = useRouter();
const store = useStore();

const language = computed(() => store.state.chat.language);
const mode = computed(() => store.state.chat.inputMode);
const sessionId = computed(() => store.state.chat.sessionId);
const error = computed(() => store.state.chat.error);

const languageDisplay = computed(() => languageLabel(language.value));

function tt(k) {
  return t(language.value, k);
}

function setMode(m) {
  store.dispatch("chat/setMode", m);
}

function reset() {
  store.dispatch("chat/resetChatOnly");
  router.replace("/");
}

onMounted(() => {
  store.dispatch("chat/hydrate");

  if (!language.value) router.replace("/");
  else if (!sessionId.value) router.replace("/");
});
</script>
