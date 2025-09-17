import { SUPPORTED_LANGS, DEFAULT_LANG } from "../lib/config";

const domain = import.meta.env.WP_DOMAIN;
const apiURL = `${domain}/wp-json/wp/v2`;

const languageHomepages = {
  ca: 'vibria',
  es: 'inicio',
  en: 'home'
};

export const getHomepageSlug = (lang) => {
  return languageHomepages[lang] || languageHomepages[DEFAULT_LANG];
};

export const getPageInfo = async (slug, lang) => {
  try {
    const response = await fetch(
      `${apiURL}/pages?slug=${slug}&lang=${lang}&_fields=title,content,slug`
    );

    if (!response.ok) return fallbackContent(lang);

    const [data] = await response.json();
    return data ? {
      title: data.title.rendered,
      content: data.content.rendered,
      slug: data.slug
    } : fallbackContent(lang);

  } catch (error) {
    return fallbackContent(lang);
  }
};

const fallbackContent = (lang) => ({
  id: 0,
  title: `Vibria (${lang.toUpperCase()})`,
  content: `<p>Contingut no disponible en ${lang}</p>`,
  slug: `whatsapp-${lang}`,
  featuredImage: '',
  categories: []
});

export const getPostContent = async (slug, lang) => {
  try {
    const response = await fetch(
      `${apiURL}/posts?slug=${slug}&lang=${lang}&_embed&_fields=id,title,content,slug,featured_media_url`
    );

    if (!response.ok) return fallbackContent(lang);

    const [post] = await response.json();
    return post ? {
      id: post.id,
      title: post.title.rendered,
      content: post.content.rendered,
      slug: post.slug,
      featuredImage: post.featured_media_url ||
        post?._embedded?.['wp:featuredmedia']?.[0]?.source_url || '',
      categories: post.categories || []
    } : fallbackContent(lang);

  } catch {
  // } catch (error) {
  //   console.error('Error fetching post content:', error);
    return fallbackContent(lang);
  }
};

export const getPostsGroupedBySubcategories = async (parentCategoryId) => {
  try {
    const subcatRes = await fetch(`${apiURL}/categories?parent=${parentCategoryId}&per_page=100`);
    const subcategories = await subcatRes.json();

    if (!subcategories || subcategories.length === 0) {
      const postsRes = await fetch(`${apiURL}/posts?categories=${parentCategoryId}&per_page=100&_fields=id,title,slug`);
      const posts = await postsRes.json();

      return [{
        id: parentCategoryId,
        name: "Sense subcategoria",
        slug: "sense-subcategoria",
        posts: posts.map((post) => ({
          id: post.id,
          title: post.title.rendered,
          slug: post.slug,
        }))
      }];
    }

    const result = await Promise.all(subcategories.map(async (sub) => {
      const postsRes = await fetch(`${apiURL}/posts?categories=${sub.id}&per_page=100&_fields=id,title,slug`);
      const posts = await postsRes.json();

      return {
        id: sub.id,
        name: sub.name,
        slug: sub.slug,
        posts: posts.map((post) => ({
          id: post.id,
          title: post.title.rendered,
          slug: post.slug,
        }))
      };
    }));

    return result;
  } catch {
  // } catch (error) {
  //   console.error('Error en getPostsGroupedBySubcategories:', error);
    return [];
  }
};

export const getPostsByCategory = async (categorySlug, lang) => {
  try {
    const response = await fetch(
      `${apiURL}/posts?categories=${categorySlug}&lang=${lang}&_embed&_fields=id,title,content,slug,featured_media_url`
    );

    if (!response.ok) {
      throw new Error(response.statusText);
    }

    const posts = await response.json();

    return posts.map((post) => ({
      id: post.id,
      title: post.title.rendered,
      content: post.content.rendered,
      slug: post.slug,
      featuredImage: post.featured_media_url ||
        post?._embedded?.['wp:featuredmedia']?.[0]?.source_url || '',
      categories: post.categories || []
    }));
  } catch {
  // } catch (error) {
  //   console.error('Error en getPostsByCategory:', error);
    return [];
  }
};

export const getWhatsAppContent = async (language) => {
  try {
    const whatsappCategorySlug = `canal-whatsapp-${language}`;
    const whatsappResponse = await fetch(`${apiURL}/categories?slug=${whatsappCategorySlug}`);
    const whatsappData = await whatsappResponse.json();
    const whatsappCategoryId = whatsappData[0]?.id;

    if (!whatsappCategoryId) {
      throw new Error(`Categoría '${whatsappCategorySlug}' no encontrada`);
    }

    const response = await fetch(`${apiURL}/posts?categories=${whatsappCategoryId}&per_page=100&_embed`);

    if (!response.ok) {
      throw new Error(response.statusText);
    }

    const posts = await response.json();
    const post = posts[0];

    if (!post) {
      return fallbackContent(language);
    }

    return {
      id: post.id,
      title: post.title.rendered,
      content: post.content.rendered,
      slug: post.slug,
      featuredImage: post.featured_media_url ||
        post?._embedded?.['wp:featuredmedia']?.[0]?.source_url || '',
      categories: post.categories || []
    };

  } catch {
  // } catch (error) {
  //   console.error('Error fetching WhatsApp content:', error);
    return fallbackContent(language);
  }
};