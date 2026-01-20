<template>
  <div class="flex flex-col gap-2">
    <div class="flex items-center gap-2">
      <button
        type="button"
        class="rounded-xl px-4 py-2 text-sm font-medium text-white"
        :class="recording ? 'bg-red-600 hover:bg-red-700' : 'bg-cyan-700 hover:bg-cyan-800'"
        :disabled="disabled"
        @click="toggle"
      >
        {{ recording ? tt("recorder.stop") : tt("recorder.start") }}
      </button>

      <button
        v-if="audioReady"
        type="button"
        class="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
        :disabled="disabled"
        @click="send"
      >
        {{ tt("recorder.send") }}
      </button>

      <span class="text-xs text-slate-500" v-if="recording">{{ tt("recorder.recording") }}</span>
    </div>

    <audio v-if="audioDataUrl" :src="audioDataUrl" controls class="w-full" />

    <div class="text-xs text-slate-500">{{ tt("recorder.tip") }}</div>

    <div v-if="err" class="text-sm text-red-600">
      {{ err }}
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useStore } from "vuex";
import { t } from "@/i18n";

defineProps({
  disabled: { type: Boolean, default: false },
});

const store = useStore();
const language = computed(() => store.state.chat.language);

function tt(k) {
  return t(language.value, k);
}

const recording = ref(false);
const err = ref("");

let mediaRecorder = null;
let chunks = [];

const audioBlob = ref(null);
const audioDataUrl = ref("");
const audioMime = ref(""); // ✅ NEW
const audioReady = computed(() => Boolean(audioBlob.value));

function cleanup() {
  audioBlob.value = null;
  audioDataUrl.value = "";
  audioMime.value = "";
}

async function toggle() {
  err.value = "";

  if (!recording.value) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunks = [];
      cleanup();

      mediaRecorder = new MediaRecorder(stream);

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());

        const mime = chunks[0]?.type || "audio/webm";
        audioMime.value = mime;

        const blob = new Blob(chunks, { type: mime });
        audioBlob.value = blob;

        audioDataUrl.value = await blobToDataUrl(blob);
      };

      mediaRecorder.start();
      recording.value = true;
    } catch (e) {
      err.value = e?.message || "Microphone permission denied.";
    }
  } else {
    try {
      if (mediaRecorder && mediaRecorder.state !== "inactive") {
        mediaRecorder.stop();
      }
      recording.value = false;
    } catch (e) {
      err.value = e?.message || "Failed to stop recorder.";
    }
  }
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read audio."));
    reader.onload = () => resolve(String(reader.result || ""));
    reader.readAsDataURL(blob);
  });
}

function dataUrlToBase64Raw(dataUrl) {
  const idx = dataUrl.indexOf("base64,");
  return idx >= 0 ? dataUrl.slice(idx + 7) : dataUrl;
}

async function send() {
  err.value = "";
  if (!audioBlob.value || !audioDataUrl.value) return;

  try {
    const audioBase64 = dataUrlToBase64Raw(audioDataUrl.value);

    await store.dispatch("chat/sendVoice", {
      audioBase64,
      audioDataUrl: audioDataUrl.value, // replay
      audioMime: audioMime.value || null, // ✅ NEW
    });

    cleanup();
  } catch (e) {
    err.value = e?.message || tt("errors.sendVoiceFailed");
  }
}
</script>
