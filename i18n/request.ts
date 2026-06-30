import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async () => {
  // En mode build, utiliser la locale par défaut
  const locale = 'fr';
  
  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
    timeZone: 'Europe/Paris',
    now: new Date()
  };
});

