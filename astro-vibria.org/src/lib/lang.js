const DEFAULT_LANG = 'ca'; // Idioma predeterminado

export const getCurrentLanguage = (path) => {
    // Elimina el dominio si está presente
    const cleanPath = path.replace(/^https?:\/\/[^\/]+/, '');
  
    if (cleanPath.startsWith('/es') || cleanPath.startsWith('/es/')) return 'es';
    if (cleanPath.startsWith('/ca') || cleanPath.startsWith('/ca/')) return 'ca';
    if (cleanPath.startsWith('/en') || cleanPath.startsWith('/en/')) return 'en';
    return DEFAULT_LANG;
};