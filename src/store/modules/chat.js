import { startChat, sendText, sendVoice } from "@/services/chat.service";
import { isValidLanguage } from "@/utils/languages";
import { safeJsonParse } from "@/utils/storage";
import { t } from "@/i18n";

const LS_LANGUAGE = "medidesk.language";
const LS_MODE = "medidesk.inputMode";
const LS_SESSION_ID = "medidesk.sessionId";
const LS_MESSAGES = "medidesk.messages";

function nowIso() {
  return new Date().toISOString();
}

function loadLanguage() {
  const v = localStorage.getItem(LS_LANGUAGE);
  return isValidLanguage(v) ? v : null;
}

function loadMode() {
  const v = localStorage.getItem(LS_MODE);
  return v === "voice" || v === "text" ? v : "text";
}

function loadSessionId() {
  const v = localStorage.getItem(LS_SESSION_ID);
  return v ? String(v) : null;
}

function loadMessages() {
  const raw = localStorage.getItem(LS_MESSAGES);
  const arr = safeJsonParse(raw || "[]", []);
  return Array.isArray(arr) ? arr : [];
}

function persistSessionId(sessionId) {
  if (sessionId) localStorage.setItem(LS_SESSION_ID, sessionId);
  else localStorage.removeItem(LS_SESSION_ID);
}

function persistMessages(messages) {
  localStorage.setItem(LS_MESSAGES, JSON.stringify(messages || []));
}

function buildAudioDataUrl(mime, base64) {
  if (!mime || !base64) return null;
  return `data:${mime};base64,${base64}`;
}

export default {
  namespaced: true,

  state: () => ({
    language: loadLanguage(),
    inputMode: loadMode(),

    sessionId: loadSessionId(),
    messages: loadMessages(),

    loading: false,
    error: null,
  }),

  getters: {
    hasLanguage(state) {
      return Boolean(state.language);
    },
    hasSession(state) {
      return Boolean(state.sessionId);
    },
  },

  mutations: {
    setLanguage(state, v) {
      state.language = v;
      localStorage.setItem(LS_LANGUAGE, v);
    },
    setInputMode(state, v) {
      state.inputMode = v;
      localStorage.setItem(LS_MODE, v);
    },

    setSessionId(state, v) {
      state.sessionId = v;
      persistSessionId(v);
    },

    setLoading(state, v) {
      state.loading = v;
    },
    setError(state, v) {
      state.error = v;
    },

    addMessage(state, msg) {
      state.messages.push(msg);
      persistMessages(state.messages);
    },

    replaceMessages(state, msgs) {
      state.messages = msgs;
      persistMessages(state.messages);
    },

    resetChat(state) {
      state.sessionId = null;
      state.messages = [];
      state.loading = false;
      state.error = null;
      persistSessionId(null);
      persistMessages([]);
    },
  },

  actions: {
    async setLanguage({ commit }, language) {
      commit("setLanguage", language);
      commit("resetChat");
    },

    setMode({ commit }, mode) {
      commit("setInputMode", mode);
    },

    hydrate({ state, commit }) {
      commit("setSessionId", state.sessionId);
      commit("replaceMessages", state.messages);
    },

    async startSession({ state, commit }) {
      if (!state.language) {
        commit("setError", t(state.language, "errors.chooseLanguageFirst"));
        return false;
      }

      commit("setLoading", true);
      commit("setError", null);

      try {
        const res = await startChat({
          language: state.language,
          input_mode: state.inputMode,
        });

        const sid = res?.session_id || null;
        if (!sid) throw new Error("No session_id returned from /chat/start");

        commit("setSessionId", sid);

        if (!state.messages || state.messages.length === 0) {
          commit("addMessage", {
            id: crypto.randomUUID(),
            role: "assistant",
            text: t(state.language, "chat.greeting"),
            ts: nowIso(),
            meta: {},
          });
        }

        return true;
      } catch (e) {
        commit("setError", e?.message || t(state.language, "errors.startFailed"));
        return false;
      } finally {
        commit("setLoading", false);
      }
    },

    async sendText({ state, commit }, { text }) {
      const message = String(text || "").trim();
      if (!message) return;

      if (!state.sessionId) {
        commit("setError", t(state.language, "errors.noSession"));
        return;
      }
      if (!state.language) {
        commit("setError", t(state.language, "errors.chooseLanguageFirst"));
        return;
      }

      commit("setError", null);

      commit("addMessage", {
        id: crypto.randomUUID(),
        role: "user",
        text: message,
        ts: nowIso(),
      });

      commit("setLoading", true);

      try {
        const res = await sendText({
          session_id: state.sessionId,
          language: state.language, // ✅ NEW
          message,
        });

        const reply = res?.reply_text;
        if (!reply) throw new Error("No reply_text returned from /chat/text");

        const audioUrl = buildAudioDataUrl(res?.audio_mime, res?.audio_base64);

        commit("addMessage", {
          id: crypto.randomUUID(),
          role: "assistant",
          text: String(reply),
          ts: nowIso(),
          meta: {
            audioUrl,
            voice: res?.voice || null,
          },
        });
      } catch (e) {
        commit("setError", e?.message || t(state.language, "errors.sendTextFailed"));
        commit("addMessage", {
          id: crypto.randomUUID(),
          role: "assistant",
          text: t(state.language, "errors.serverUnreachable"),
          ts: nowIso(),
        });
      } finally {
        commit("setLoading", false);
      }
    },

    async sendVoice({ state, commit }, { audioBase64, audioDataUrl, audioMime }) {
      if (!state.sessionId) {
        commit("setError", t(state.language, "errors.noSession"));
        return;
      }
      if (!state.language) {
        commit("setError", t(state.language, "errors.chooseLanguageFirst"));
        return;
      }
      if (!audioBase64) return;

      commit("setError", null);

      // user voice bubble (replayable)
      commit("addMessage", {
        id: crypto.randomUUID(),
        role: "user",
        text: t(state.language, "chat.voiceUserBubble"),
        ts: nowIso(),
        meta: {
          kind: "voice",
          audioUrl: audioDataUrl || null,
        },
      });

      commit("setLoading", true);

      try {
        const res = await sendVoice({
          session_id: state.sessionId,
          language: state.language, // ✅ NEW
          audio_base64: audioBase64,
          audio_mime: audioMime || null, // ✅ NEW optional
        });

        const reply = res?.reply_text || res?.message;
        if (!reply) throw new Error("No message returned from /chat/voice");

        const audioUrl = buildAudioDataUrl(res?.audio_mime, res?.audio_base64);

        commit("addMessage", {
          id: crypto.randomUUID(),
          role: "assistant",
          text: String(reply),
          ts: nowIso(),
          meta: {
            audioUrl,
            voice: res?.voice || null,
            transcript: res?.transcript || null,
            normalized_text: res?.normalized_text || null,
          },
        });
      } catch (e) {
        commit("setError", e?.message || t(state.language, "errors.sendVoiceFailed"));
        commit("addMessage", {
          id: crypto.randomUUID(),
          role: "assistant",
          text: t(state.language, "errors.voiceProcessFail"),
          ts: nowIso(),
        });
      } finally {
        commit("setLoading", false);
      }
    },


    resetChatOnly({ commit }) {
      commit("resetChat");
    },
  },
};
