import { SUPPORTED_LANGS, DEFAULT_LANG } from "../lib/config";

const domain = import.meta.env.WP_DOMAIN;
const apiURL = `${domain}/wp-json/wp/v2`;

export const getVolunteerOpportunities = async (lang = DEFAULT_LANG) => {
  if (!SUPPORTED_LANGS.includes(lang)) {
    lang = DEFAULT_LANG;
  }

  try {
    const catResponse = await fetch(`${apiURL}/categories?slug=ofertes-${lang}`);
    const [category] = await catResponse.json();

    if (!category?.id) {
      return [];
    }

    const postsResponse = await fetch(
      `${apiURL}/posts?categories=${category.id}&_fields=id,date,slug,title,content,excerpt,link,acf`
    );

    if (!postsResponse.ok) {
      throw new Error(`Error al obtener posts: ${postsResponse.status}`);
    }

    const posts = await postsResponse.json();

    const processedPosts = await Promise.all(posts.map(async (post) => {
      // Procesar imagen
      if (typeof post.acf?.imagen === 'number') {
        try {
          const mediaResponse = await fetch(`${apiURL}/media/${post.acf.imagen}`);
          if (mediaResponse.ok) {
            const media = await mediaResponse.json();
            post.acf.imagen = media.source_url;
          }
        } catch {
        // } catch (error) {
        //   console.error(`Error obteniendo media ${post.acf.imagen}:`, error);
          post.acf.imagen = '';
        }
      }

      // Construir URL
      const constructedUrl = post.link || `/${lang}/${post.slug}` || `/${lang}`;

      return {
        ...post,
        constructedUrl
      };
    }));

    return processedPosts.filter(post => post !== null);
  
  } catch {
  // } catch (error) {
  //   console.error('Error en getVolunteerOpportunities:', error);
    return [];
  }
};

export const getVolunteerOpportunity = async (slug, lang = DEFAULT_LANG) => {
  if (!SUPPORTED_LANGS.includes(lang)) {
    lang = DEFAULT_LANG;
  }

  try {
    const catResponse = await fetch(`${apiURL}/categories?slug=ofertes-${lang}`);
    const [category] = await catResponse.json();
    
    if (!category?.id) {
      return null;
    }

    const response = await fetch(
      `${apiURL}/posts?slug=${slug}&categories=${category.id}&_fields=id,date,slug,title,content,excerpt,link,acf`
    );
    
    const posts = await response.json();
    
    if (!posts || posts.length === 0) {
      return null;
    }

    // Procesar la imagen si es necesario
    if (typeof posts[0].acf?.imagen === 'number') {
      try {
        const mediaResponse = await fetch(`${apiURL}/media/${posts[0].acf.imagen}`);
        if (mediaResponse.ok) {
          const media = await mediaResponse.json();
          posts[0].acf.imagen = media.source_url;
        }
      } catch {
      // } catch (error) {
      //   console.error(`Error obteniendo media ${posts[0].acf.imagen}:`, error);
        posts[0].acf.imagen = '';
      }
    }

    // Construir URL
    const constructedUrl = posts[0].link || `/${lang}/${posts[0].slug}` || `/${lang}`;

    return {
      ...posts[0],
      constructedUrl
    };
  } catch {
  // } catch (error) {
  //   console.error('Error al obtener la oportunidad de voluntariado:', error);
    return null;
  }
};