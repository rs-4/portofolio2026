"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { IntlProvider } from "next-intl";
import frMessages from "@/i18n/messages/fr.json";
import enMessages from "@/i18n/messages/en.json";

type Locale = "fr" | "en";

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
}>({
  locale: "fr",
  setLocale: () => {},
});

export const useLocale = () => useContext(LocaleContext);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("fr");

  const messages = locale === "fr" ? frMessages : enMessages;

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      <IntlProvider locale={locale} messages={messages} timeZone="Europe/Paris">
        {children}
      </IntlProvider>
    </LocaleContext.Provider>
  );
}

