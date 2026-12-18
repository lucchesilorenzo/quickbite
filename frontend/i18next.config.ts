export default {
  locales: ["en", "it"],
  extract: {
    input: "src/**/*.{ts,tsx}",
    output: "src/lib/i18n/translations/{{language}}.json",
    defaultNS: false,
    removeUnusedKeys: false,
    sort: false,
  },
};
