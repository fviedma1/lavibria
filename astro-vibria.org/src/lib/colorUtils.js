import { COLORS, CATEGORY_FAMILIES, CATEGORY_RELATIONSHIPS, DEFAULT_COLOR } from "./categoryConfig"

/**
 * Obtiene el color para una categoría basado en su slug e ID
 * Utiliza un enfoque más sofisticado con coincidencia de patrones y relaciones
 */
export function getCategoryColor(id, slug) {
  // Primero, comprueba si el slug coincide directamente con un patrón de familia de categoría
  for (const family of Object.values(CATEGORY_FAMILIES)) {
    if (family.slugPattern.test(slug)) {
      return family.color.hex
    }
  }

  // Segundo, comprueba si es una subcategoría con una relación padre definida
  for (const [parentSlug, childSlugs] of Object.entries(CATEGORY_RELATIONSHIPS)) {
    if (childSlugs.includes(slug)) {
      // Encuentra el color del padre
      for (const family of Object.values(CATEGORY_FAMILIES)) {
        if (family.slugPattern.test(parentSlug)) {
          return family.color.hex
        }
      }
    }
  }

  // Si tenemos un ID de categoría padre, también podemos verificar las relaciones padre-hijo
  // Esto requeriría llamadas adicionales a la API de WordPress para obtener la categoría padre
  // Podrías implementar esto si es necesario

  // Alternativa: usa un enfoque determinista basado en ID o slug
  if (id) {
    const colorKeys = Object.keys(COLORS)
    const index = id % colorKeys.length
    return COLORS[colorKeys[index]].hex
  }

  // Última alternativa
  return DEFAULT_COLOR
}

/**
 * Obtiene el color para tipos de contenido especiales
 */
export function getContentTypeColor(contentType) {
  switch (contentType) {
    case "ofertes":
      return COLORS.brand.hex
    case "experiencies-voluntariat":
      return COLORS.brand.hex
    case "experiencies-erasmus":
      return COLORS.soft.hex
    case "formacions-internacionals":
      return COLORS.soft.hex
    case "intercanvis-juvenils":
      return COLORS.soft.hex
    default:
      return DEFAULT_COLOR
  }
}

/**
 * Determina si un slug pertenece a un tipo de contenido especial
 */
export function getContentType(slug, lang) {
  // Comprueba tipos de contenido especiales
  if (slug === "ofertes" || slug === `ofertes-${lang}`) {
    return "ofertes"
  }
  if (slug === "experiencies" || slug === `experiencies-voluntariat-${lang}`) {
    return "experiencies-voluntariat"
  }
  if (slug === "experiencies-erasmus" || slug === `experiencies-erasmus-${lang}`) {
    return "experiencies-erasmus"
  }
  if (slug === "formacions-internacionals" || slug === `formacions-internacionals-${lang}`) {
    return "formacions-internacionals"
  }
  if (slug === "intercanvis-juvenils" || slug === `intercanvis-juvenils-${lang}`) {
    return "intercanvis-juvenils"
  }

  return null
}
