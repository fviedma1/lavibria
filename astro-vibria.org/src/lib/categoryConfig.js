// Configuración para colores de categorías y relaciones

export const COLORS = {
  primary: { name: "primary", hex: "#058279" },
  secondary: { name: "secondary", hex: "#5DC695" },
  highlight: { name: "highlight", hex: "#FFC721" },
  action: { name: "action", hex: "#F57E26" },
  soft: { name: "soft", hex: "#81AEF6" },
  romantic: { name: "romantic", hex: "#FC8975" },
  brand: { name: "brand", hex: "#D3133A" },
}

// Define familias de categorías - grupos de categorías relacionadas que deben compartir el mismo color
export const CATEGORY_FAMILIES = {
  vibria: {
    color: COLORS.secondary,
    slugPattern: /^la-vibria-(?:ca|es|en)$/,
  },
  voluntariat: {
    color: COLORS.brand,
    slugPattern: /^(?:vol-eu|experiencies-voluntariat)-(?:ca|es|en)$/,
  },
  erasmus: {
    color: COLORS.soft,
    slugPattern: /^(?:erasmus|experiencies-erasmus|formacions-internacionals)-(?:ca|es|en)$/,
  },
  practiques: {
    color: COLORS.highlight,
    slugPattern: /^practiques-internacionals-(?:ca|es|en)$/,
  },
  projectesInternacionals: {
    color: COLORS.action,
    slugPattern: /^projectes-internacionals-(?:ca|es|en)$/,
  },
  projectesLocals: {
    color: COLORS.romantic,
    slugPattern: /^projectes-locals-(?:ca|es|en)$/,
  },
}

// Define relaciones padre-hijo para categorías
// Esto permite que las subcategorías hereden colores de sus categorías padre
export const CATEGORY_RELATIONSHIPS = {
  // Ejemplo: si una subcategoría pertenece a un padre con este slug, hereda el color del padre
  "vol-eu-ca": ["subcategory-1", "subcategory-2"],
  "erasmus-ca": ["subcategory-3", "subcategory-4"],
  // Añade más según sea necesario
}

// Color predeterminado para usar si no se encuentra ninguna coincidencia
export const DEFAULT_COLOR = COLORS.brand.hex
