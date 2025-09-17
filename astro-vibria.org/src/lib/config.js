export const SUPPORTED_LANGS = ["ca", "es", "en"]

export const DEFAULT_LANG = "ca"

export const LANGUAGE_NAMES = {
  ca: "CAT",
  es: "ES",
  en: "EN",
}

// Configuración de colores por categoría
export const categorySettings = {
  colors: {
    primary: "#058279",
    secondary: "#5DC695",
    highlight: "#FFC721",
    action: "#F57E26",
    soft: "#81AEF6",  // Este es el azul que usaremos
    romantic: "#FC8975",
    brand: "#D3133A",
    vibria: "#008080", // Color verde teal para La Víbria
  },
  colorGroups: {
    "#5DC695": ["la-vibria-ca", "la-vibria-es", "la-vibria-en"],
    "#D3133A": [
      "vol-eu-ca",
      "vol-eu-es",
      "vol-eu-en",
      "experiencies-voluntariat-ca",
      "experiencies-voluntariat-es",
      "experiencies-voluntariat-en",
    ],
    "#81AEF6": [
      "erasmus-ca",
      "erasmus-es",
      "erasmus-en",
      "experiencies-erasmus-ca",
      "experiencies-erasmus-es",
      "experiencies-erasmus-en",
      "formacions-internacionals-ca",
      "formacions-internacionals-es",
      "formacions-internacionals-en",
      // Añadir intercanvis-juvenils a este grupo de color azul
      "intercanvis-juvenils-ca",
      "intercanvis-juvenils-es",
      "intercanvis-juvenils-en",
    ],
    "#FFC721": ["practiques-internacionals-ca", "practiques-internacionals-es", "practiques-internacionals-en"],
    "#F57E26": ["projectes-internacionals-ca", "projectes-internacionals-es", "projectes-internacionals-en"],
    "#FC8975": ["projectes-locals-ca", "projectes-locals-es", "projectes-locals-en"],
  },
}

// Función para obtener el color según el slug
export const getCategoryColor = (slug) => {
  // Buscar en grupos de color primero
  const matchedColor = Object.entries(categorySettings.colorGroups).find(([_, slugs]) => slugs.includes(slug))?.[0]

  if (matchedColor) return matchedColor

  // Fallback al color de marca
  return categorySettings.colors.brand
}
