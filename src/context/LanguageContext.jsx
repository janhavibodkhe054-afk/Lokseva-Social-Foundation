import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

export const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem("lokseva-language") === "mr"
        ? "mr"
        : "en";
    } catch {
      return "en";
    }
  });

  // Save selected language
  useEffect(() => {
    try {
      localStorage.setItem("lokseva-language", language);
    } catch {
      // Local storage unavailable
    }

    document.documentElement.lang = language;
  }, [language]);

  // Change website language
  const changeLanguage = (lang) => {
    if (lang === "en" || lang === "mr") {
      setLanguage(lang);
    }
  };

  // Translation function
  const t = (english, marathi) => {
    return language === "mr" ? marathi : english;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        changeLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

// Custom Language Hook
export const useLanguage = () => {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used within LanguageProvider"
    );
  }

  return context;
};