/**
 * Funciones para obtener datos de WordPress para el slideshow
 */

// URL base de la API de WordPress usando la variable de entorno WP_DOMAIN
const WP_DOMAIN = import.meta.env.WP_DOMAIN || "https://wp.voltic.dev/";
const WP_API_URL = `${WP_DOMAIN}wp-json/wp/v2`;

/**
 * Obtiene las entradas con la categoría "hero" desde WordPress
 */
export const getSlides = async (language) => {
  try {
    // Obtener el ID de la categoría "hero" para el idioma
    const categorySlug = `hero-${language}`;
    const categoryResponse = await fetch(`${WP_API_URL}/categories?slug=${categorySlug}`);
    const categories = await categoryResponse.json();
    const heroCategoryId = categories[0]?.id;

    if (!heroCategoryId) {
      throw new Error(`Categoría 'hero-${language}' no encontrada`);
    }

    // Obtener posts con ACF y featured images
    const postsResponse = await fetch(
      `${WP_API_URL}/posts?acf_format=standard&_embed=wp:featuredmedia&categories=${heroCategoryId}`
    );

    if (!postsResponse.ok) {
      throw new Error(`Error al obtener posts: ${postsResponse.status}`);
    }

    return await postsResponse.json();

  } catch {
  // } catch (error) {
  //   console.error("Error al obtener slides de WordPress:", error);
    return [];
  }
}
