export const LANG_OPTIONS = [
  { key: "en-US", label: "English", native: "English" },
  { key: "ms-MY", label: "Malay", native: "Bahasa Melayu" },
  { key: "zh-CN", label: "Chinese", native: "中文" },
  { key: "ta-IN", label: "Tamil", native: "தமிழ்" },
  { key: "my-MM", label: "Burmese", native: "မြန်မာ" },
];

export function isValidLanguage(code) {
  return LANG_OPTIONS.some((x) => x.key === code);
}
