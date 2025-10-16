import { defineStore } from 'pinia';
import { ref, computed, watch } from 'vue';
import i18n from '@/i18n';

export const useLanguageStore = defineStore('language', () => {
  const STORAGE_KEY = 'vaLang';

  const lang = ref(localStorage.getItem(STORAGE_KEY) || 'fr');

  const languages = [
    {
      code: 'en',
      name: {
        fr: 'Anglais',
        en: 'English',
      },
      flag: 'gb',
    },
    {
      code: 'fr',
      name: {
        fr: 'Français',
        en: 'French',
      },
      flag: 'fr',
    },
  ];

  watch(
    lang,
    (newLang) => {
      i18n.global.locale.value = newLang;
      localStorage.setItem(STORAGE_KEY, newLang);
    },
    { immediate: true }
  );

  const currentLanguage = computed(() => {
    return languages.find((l) => l.code === lang.value);
  });

  return {
    lang,
    languages,
    currentLanguage,
  };
});
