
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";

import fr from "@/locales/fr";
import en from "@/locales/en";

const LanguageContext = createContext(null);

const dictionaries = { fr, en };

const STORAGE_KEY = "josunico-language";
const LANGUAGE_EVENT = "josunico-language-change";

// Valeur de secours lorsque localStorage est indisponible.
let currentLanguage = "fr";
let memoryLanguageOverride = false;

// Lecture de la langue sauvegardée.
function getLanguageSnapshot() {
  if (memoryLanguageOverride) {
    return currentLanguage;
  }

  try {
    const savedLanguage = localStorage.getItem(STORAGE_KEY);

    if (savedLanguage === "fr" || savedLanguage === "en") {
      currentLanguage = savedLanguage;
      return savedLanguage;
    }
  } catch {
    // On utilise la valeur conservée en mémoire.
  }

  return currentLanguage;
}

// Valeur utilisée pendant le rendu serveur et l'hydratation.
function getServerLanguageSnapshot() {
  return "fr";
}

// Abonnement aux changements de langue.
function subscribeToLanguage(callback) {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleStorageChange = (event) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      if (event.newValue === "fr" || event.newValue === "en") {
        currentLanguage = event.newValue;
      } else {
        currentLanguage = "fr";
      }

      memoryLanguageOverride = false;
      callback();
    }
  };

  const handleLocalChange = () => {
    callback();
  };

  window.addEventListener("storage", handleStorageChange);
  window.addEventListener(LANGUAGE_EVENT, handleLocalChange);

  return () => {
    window.removeEventListener("storage", handleStorageChange);
    window.removeEventListener(LANGUAGE_EVENT, handleLocalChange);
  };
}

export function LanguageProvider({ children }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot
  );

  // Sélection et mémorisation de la langue.
  const changeLanguage = (newLanguage) => {
    if (newLanguage !== "fr" && newLanguage !== "en") return;

    currentLanguage = newLanguage;

    try {
      localStorage.setItem(STORAGE_KEY, newLanguage);
      memoryLanguageOverride = false;
    } catch {
      // La sélection reste active en mémoire.
      memoryLanguageOverride = true;
    }

    // Informe les composants du même onglet.
    window.dispatchEvent(new Event(LANGUAGE_EVENT));
  };

  // Synchronise la langue du document HTML.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = dictionaries[language];

  return (
    <LanguageContext.Provider
      value={{ language, changeLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage doit être utilisé dans LanguageProvider"
    );
  }

  return context;
}
