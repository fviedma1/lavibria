import { SUPPORTED_LANGS, DEFAULT_LANG } from "../lib/config";

// URL base de la API de WordPress usando la variable de entorno WP_DOMAIN
const domain = import.meta.env.WP_DOMAIN;
const apiURL = `${domain}/wp-json/wp/v2`;

// Función para obtener las categorías por slug
export const getCategoryBySlug = async (slug) => {
  try {
    const response = await fetch(`${apiURL}/posts?slug=${slug}`);
    if (!response.ok) return [];

    const data = await response.json();
    return data[0]?.categories || [];
  } catch {
  // } catch (error) {
  //   console.error("Error obtenint les categories:", error);
    return [];
  }
};

// Función para obtener los slugs y nombres de las categorías por IDs
export const getCategorySlugsByIds = async (categoryIds) => {
  try {
    const requests = categoryIds.map(id =>
      fetch(`${apiURL}/categories/${id}`)
        .then(res => res.json())
        .then(category => ({
          slug: category.slug,
          name: category.name,
          id: category.id
        }))
    );

    const categories = await Promise.all(requests);
    return categories.filter(category => category.slug !== 'header' && category.name !== 'Header');
  } catch {
  // } catch (error) {
  //   console.error("Error obtenint els slugs i noms de les categories:", error);
    return [];
  }
};

// Función para obtener todas las subcategorías y posts de la categoría actual
export const getSubcategoriesAndPosts = async (id) => {
  try {
    const response = await fetch(`${apiURL}/posts?id=${id}`);
    if (!response.ok) return [];

    const data = await response.json();
    return data[0]?.categories || [];
  } catch {
  // } catch (error) {
  //   console.error("Error obtenint les subcategories i posts:", error);
    return [];
  }
};

// Función para obtener la categoría y su categoría padre
export const getCategoryAndParent = async (slug) => {
  try {
    const response = await fetch(`${apiURL}/categories?slug=${slug}`);
    if (!response.ok) return null;

    const category = (await response.json())[0];
    if (!category) return null;

    let parentCategory = null;
    if (category.parent && category.parent !== 0) {
      const parentRes = await fetch(`${apiURL}/categories/${category.parent}`);
      if (parentRes.ok) {
        parentCategory = await parentRes.json();
      }
    }

    return {
      category,
      parent: parentCategory,
    };
  } catch {
  // } catch (error) {
  //   console.error("Error obtenint la categoria i el pare:", error);
    return null;
  }
};

