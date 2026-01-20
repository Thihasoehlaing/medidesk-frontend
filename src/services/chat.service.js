import { apiFetch } from "@/services/api";

export function startChat({ language, input_mode }) {
  return apiFetch("/chat/start", {
    method: "POST",
    body: { language, input_mode },
  });
}

/**
 * Backend expects:
 * { session_id: str, language: str, message: str }
 */
export function sendText({ session_id, language, message }) {
  return apiFetch("/chat/text", {
    method: "POST",
    body: { session_id, language, message },
  });
}

/**
 * Backend expects:
 * { session_id: str, language: str, audio_base64: str, audio_mime?: str|null }
 */
export function sendVoice({ session_id, language, audio_base64, audio_mime = null }) {
  return apiFetch("/chat/voice", {
    method: "POST",
    body: { session_id, language, audio_base64, audio_mime },
  });
}
