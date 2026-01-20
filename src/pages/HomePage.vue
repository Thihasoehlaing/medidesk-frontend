<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div class="space-y-2">
        <h1 class="text-2xl font-semibold text-slate-900">MediDesk</h1>
        <p class="text-slate-600">
          A hospital front-desk assistant for directions, doctor lookup, and hybrid symptom triage.
        </p>
      </div>
    </section>

    <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <LanguagePicker :selected="language" @select="selectLang" />

      <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div class="space-y-1">
          <div class="text-sm font-semibold text-slate-900">Start mode</div>
          <div class="text-sm text-slate-600">You can switch between text and voice anytime.</div>
        </div>

        <ModeToggle :mode="mode" @change="setMode" />
      </div>

      <div class="mt-6">
        <button
          type="button"
          class="inline-flex items-center rounded-xl bg-cyan-700 px-5 py-3 text-sm font-medium text-white hover:bg-cyan-800
                 disabled:cursor-not-allowed disabled:opacity-60"
          :disabled="!language || loading"
          @click="continueToChat"
        >
          {{ loading ? "Starting..." : "Continue to Chat" }}
        </button>
      </div>
    </section>

    <ErrorDialog :open="dialogOpen" :message="dialogMsg" @close="closeDialog" />
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { useStore } from "vuex";

import LanguagePicker from "@/components/common/LanguagePicker.vue";
import ModeToggle from "@/components/chat/ModeToggle.vue";
import ErrorDialog from "@/components/common/ErrorDialog.vue";

const router = useRouter();
const store = useStore();

const language = computed(() => store.state.chat.language);
const mode = computed(() => store.state.chat.inputMode);
const loading = computed(() => store.state.chat.loading);
const storeError = computed(() => store.state.chat.error);

const dialogOpen = ref(false);
const dialogMsg = ref("");

function selectLang(code) {
  store.dispatch("chat/setLanguage", code);
}

function setMode(m) {
  store.dispatch("chat/setMode", m);
}

async function continueToChat() {
  if (!language.value) {
    dialogMsg.value = "Please choose a language first.";
    dialogOpen.value = true;
    return;
  }

  const ok = await store.dispatch("chat/startSession");

  if (ok) {
    router.push("/chat");
  } else {
    dialogMsg.value = storeError.value || "Failed to start chat session.";
    dialogOpen.value = true;
  }
}

function closeDialog() {
  dialogOpen.value = false;
}
</script>
