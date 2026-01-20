import { LANG_OPTIONS } from "@/utils/languages";

/**
 * Translation keys:
 * - ui.* for UI labels
 * - chat.* for chat text
 * - errors.* for errors
 */

const M = {
  "en-US": {
    ui: {
      home: "Home",
      chat: "Chat",
      language: "Language",
      startMode: "Start mode",
      continueToChat: "Continue to Chat",
      starting: "Starting...",
      text: "Text",
      voice: "Voice",
      reset: "Reset",
      typing: "Typing…",
      tipSwitch: "Tip: You can switch Text ↔ Voice anytime without losing the conversation.",
    },
    home: {
      chooseLanguage: "Choose your language",
      chooseLanguageHelp: "Select the language you’re comfortable with.",
      startModeHelp: "You can switch between text and voice anytime.",
    },
    chat: {
      headerTitle: "MediDesk Assistant",
      askExamples:
        'Ask: “Where is the pharmacy?” • “Where is Dr John Carter?” • “I have chest pain”',
      greeting:
        "Hi! I can help with directions, doctor lookup, and symptom triage. What do you need?",
      voiceUserBubble: "🎤 Voice message",
    },
    recorder: {
      start: "Start Recording",
      stop: "Stop Recording",
      send: "Send Voice",
      recording: "Recording…",
      tip: "Tip: Record, preview, then send.",
    },
    errors: {
      chooseLanguageFirst: "Please choose a language first.",
      noSession: "No active session. Please start chat again.",
      startFailed: "Failed to start chat session.",
      sendTextFailed: "Failed to send message",
      sendVoiceFailed: "Failed to send voice",
      serverUnreachable: "Sorry — I couldn’t reach the server. Please try again.",
      voiceProcessFail:
        "Sorry — I couldn’t process the voice message. Please try again.",
    },
    dialog: {
      unableToStart: "Unable to start chat",
      ok: "OK",
    },
  },

  "ms-MY": {
    ui: {
      home: "Laman Utama",
      chat: "Sembang",
      language: "Bahasa",
      startMode: "Mod permulaan",
      continueToChat: "Teruskan ke Sembang",
      starting: "Memulakan...",
      text: "Teks",
      voice: "Suara",
      reset: "Tetapkan Semula",
      typing: "Menaip…",
      tipSwitch: "Tip: Anda boleh tukar Teks ↔ Suara bila-bila masa tanpa hilang perbualan.",
    },
    home: {
      chooseLanguage: "Pilih bahasa anda",
      chooseLanguageHelp: "Pilih bahasa yang anda selesa.",
      startModeHelp: "Anda boleh bertukar antara teks dan suara bila-bila masa.",
    },
    chat: {
      headerTitle: "Pembantu MediDesk",
      askExamples:
        'Tanya: “Di mana farmasi?” • “Di mana Dr John Carter?” • “Saya sakit dada”',
      greeting:
        "Hai! Saya boleh membantu arah lokasi, cari doktor, dan triage simptom. Apa yang anda perlukan?",
      voiceUserBubble: "🎤 Mesej suara",
    },
    recorder: {
      start: "Mula Rakam",
      stop: "Hentikan Rakam",
      send: "Hantar Suara",
      recording: "Sedang merakam…",
      tip: "Tip: Rakam, semak, kemudian hantar.",
    },
    errors: {
      chooseLanguageFirst: "Sila pilih bahasa dahulu.",
      noSession: "Tiada sesi aktif. Sila mula semula.",
      startFailed: "Gagal memulakan sesi sembang.",
      sendTextFailed: "Gagal menghantar mesej",
      sendVoiceFailed: "Gagal menghantar suara",
      serverUnreachable: "Maaf — tidak dapat menghubungi pelayan. Sila cuba lagi.",
      voiceProcessFail:
        "Maaf — tidak dapat memproses mesej suara. Sila cuba lagi.",
    },
    dialog: {
      unableToStart: "Tidak dapat memulakan sembang",
      ok: "OK",
    },
  },

  "zh-CN": {
    ui: {
      home: "主页",
      chat: "聊天",
      language: "语言",
      startMode: "开始模式",
      continueToChat: "继续聊天",
      starting: "正在开始…",
      text: "文字",
      voice: "语音",
      reset: "重置",
      typing: "正在输入…",
      tipSwitch: "提示：你可以随时在文字↔语音之间切换，不会丢失对话。",
    },
    home: {
      chooseLanguage: "选择语言",
      chooseLanguageHelp: "请选择你最熟悉的语言。",
      startModeHelp: "你可以随时在文字和语音之间切换。",
    },
    chat: {
      headerTitle: "MediDesk 助手",
      askExamples:
        "你可以问：“药房在哪里？” • “林医生在哪里？” • “我胸口疼”",
      greeting:
        "你好！我可以帮助你指路、查找医生以及症状分诊。你需要什么帮助？",
      voiceUserBubble: "🎤 语音消息",
    },
    recorder: {
      start: "开始录音",
      stop: "停止录音",
      send: "发送语音",
      recording: "录音中…",
      tip: "提示：录音、预听，然后发送。",
    },
    errors: {
      chooseLanguageFirst: "请先选择语言。",
      noSession: "没有有效会话，请重新开始。",
      startFailed: "无法开始聊天会话。",
      sendTextFailed: "发送消息失败",
      sendVoiceFailed: "发送语音失败",
      serverUnreachable: "抱歉—无法连接服务器，请重试。",
      voiceProcessFail: "抱歉—无法处理语音消息，请重试。",
    },
    dialog: {
      unableToStart: "无法开始聊天",
      ok: "确定",
    },
  },

  "ta-IN": {
    ui: {
      home: "முகப்பு",
      chat: "அரட்டை",
      language: "மொழி",
      startMode: "தொடக்க முறை",
      continueToChat: "அரட்டைக்கு செல்லுங்கள்",
      starting: "தொடங்குகிறது…",
      text: "உரை",
      voice: "குரல்",
      reset: "மீட்டமை",
      typing: "தட்டச்சு செய்கிறது…",
      tipSwitch: "குறிப்பு: உரை ↔ குரல் எப்போது வேண்டுமானாலும் மாற்றலாம்; உரையாடல் இழக்காது.",
    },
    home: {
      chooseLanguage: "உங்கள் மொழியைத் தேர்வு செய்யவும்",
      chooseLanguageHelp: "உங்களுக்கு வசதியான மொழியைத் தேர்வு செய்யவும்.",
      startModeHelp: "உரை/குரல் எப்போது வேண்டுமானாலும் மாற்றலாம்.",
    },
    chat: {
      headerTitle: "MediDesk உதவியாளர்",
      askExamples:
        "கேளுங்கள்: “மருந்தகம் எங்கே?” • “டாக்டர் லிம் எங்கே?” • “எனக்கு மார்பு வலி”",
      greeting:
        "வணக்கம்! வழிகாட்டல், மருத்துவர் தேடல், மற்றும் அறிகுறி முறைப்படுத்தல் உதவி செய்கிறேன். உங்களுக்கு என்ன வேண்டும்?",
      voiceUserBubble: "🎤 குரல் செய்தி",
    },
    recorder: {
      start: "பதிவு தொடங்கு",
      stop: "பதிவு நிறுத்து",
      send: "குரல் அனுப்பு",
      recording: "பதிவாகிறது…",
      tip: "குறிப்பு: பதிவு செய்து, கேட்டு, பிறகு அனுப்பவும்.",
    },
    errors: {
      chooseLanguageFirst: "முதலில் மொழியைத் தேர்வு செய்யவும்.",
      noSession: "செயலில் உள்ள அமர்வு இல்லை. மீண்டும் தொடங்கவும்.",
      startFailed: "அரட்டை அமர்வை தொடங்க முடியவில்லை.",
      sendTextFailed: "செய்தி அனுப்ப முடியவில்லை",
      sendVoiceFailed: "குரல் அனுப்ப முடியவில்லை",
      serverUnreachable: "மன்னிக்கவும் — சேவையகத்தை அணுக முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
      voiceProcessFail: "மன்னிக்கவும் — குரல் செய்தியை செயலாக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    },
    dialog: {
      unableToStart: "அரட்டை தொடங்க முடியவில்லை",
      ok: "சரி",
    },
  },

  "my-MM": {
    ui: {
      home: "ပင်မ",
      chat: "စကားပြော",
      language: "ဘာသာစကား",
      startMode: "စတင်ပုံစံ",
      continueToChat: "စကားပြောသို့ ဆက်သွားမည်",
      starting: "စတင်နေသည်…",
      text: "စာ",
      voice: "အသံ",
      reset: "ပြန်စမည်",
      typing: "ရေးနေသည်…",
      tipSwitch: "အကြံပြုချက်: စာ ↔ အသံ ကို အချိန်မရွေး ပြောင်းနိုင်ပြီး စကားဝိုင်း မပျောက်ပါ။",
    },
    home: {
      chooseLanguage: "ဘာသာစကားရွေးချယ်ပါ",
      chooseLanguageHelp: "သင့်အတွက်အဆင်ပြေသော ဘာသာစကားကို ရွေးပါ။",
      startModeHelp: "စာနှင့်အသံကို အချိန်မရွေး ပြောင်းနိုင်ပါသည်။",
    },
    chat: {
      headerTitle: "MediDesk အကူအညီ",
      askExamples:
        'မေးပါ: “ဆေးဆိုင် ဘယ်မှာလဲ?” • “Dr John Carter ဘယ်မှာလဲ?” • “ရင်ဘတ် နာတယ်”',
      greeting:
        "မင်္ဂလာပါ! လမ်းညွှန်မှု၊ ဆရာဝန်ရှာဖွေမှု၊ နှင့် ရောဂါလက္ခဏာ ခွဲခြားပေးနိုင်ပါတယ်။ ဘာလိုအပ်ပါသလဲ?",
      voiceUserBubble: "🎤 အသံမက်ဆေ့ချ်",
    },
    recorder: {
      start: "အသံဖမ်း စတင်မည်",
      stop: "အသံဖမ်း ရပ်မည်",
      send: "အသံပို့မည်",
      recording: "အသံဖမ်းနေသည်…",
      tip: "အကြံပြုချက်: ဖမ်းပြီး နားထောင်ပြီးမှ ပို့ပါ။",
    },
    errors: {
      chooseLanguageFirst: "အရင်ဆုံး ဘာသာစကားရွေးပါ။",
      noSession: "စကားဝိုင်းမရှိပါ။ ပြန်စတင်ပါ။",
      startFailed: "စကားဝိုင်း စတင်မရပါ။",
      sendTextFailed: "စာပို့မရပါ",
      sendVoiceFailed: "အသံပို့မရပါ",
      serverUnreachable: "စိတ်မကောင်းပါ — ဆာဗာမရနိုင်ပါ။ ထပ်ကြိုးစားပါ။",
      voiceProcessFail: "စိတ်မကောင်းပါ — အသံကို မလုပ်ဆောင်နိုင်ပါ။ ထပ်ကြိုးစားပါ။",
    },
    dialog: {
      unableToStart: "စကားဝိုင်း စတင်မရပါ",
      ok: "အိုကေ",
    },
  },
};

// fallback order: exact -> base (en) -> en-US
function normalize(lang) {
  if (!lang) return "en-US";
  if (M[lang]) return lang;
  const base = String(lang).split("-")[0];
  // map base to one of our codes if present
  if (base === "en") return "en-US";
  if (base === "ms") return "ms-MY";
  if (base === "zh") return "zh-CN";
  if (base === "ta") return "ta-IN";
  if (base === "my") return "my-MM";
  return "en-US";
}

export function t(lang, key) {
  const L = M[normalize(lang)] || M["en-US"];
  const parts = String(key).split(".");
  let cur = L;
  for (const p of parts) {
    cur = cur?.[p];
    if (cur == null) break;
  }
  return cur ?? key;
}

export function languageLabel(langCode) {
  const found = LANG_OPTIONS.find((x) => x.key === langCode);
  if (!found) return langCode || "-";
  return `${found.label} (${found.native})`;
}
