export async function getExperienciesInternacionals(lang = 'ca') {
  try {
    // Determinar la categoría según el idioma
    const categorySlug = `experiencies-internacionals-${lang}`;
    
    // Primero obtenemos el ID de la categoría
    const categoryResponse = await fetch(
      `https://wp.voltic.dev/wp-json/wp/v2/categories?slug=${categorySlug}`
    );
    const categoryData = await categoryResponse.json();
    
    if (!categoryData || categoryData.length === 0) {
      return [];
    }
    
    const categoryId = categoryData[0].id;
    
    // Obtenemos los posts de esa categoría
    const response = await fetch(
      `https://wp.voltic.dev/wp-json/wp/v2/posts?categories=${categoryId}&_embed&per_page=100`
    );
    const posts = await response.json();
    
    // Mapeamos los datos a nuestro formato
    return posts.map(post => {
      return {
        id: post.id,
        slug: post.slug,
        title: post.title.rendered,
        content: post.content.rendered,
        description: post.acf?.descripcio_breu || '',
        date: post.date,
        author: post._embedded?.author?.[0]?.name || '',
        tags: post.acf?.tags ? post.acf.tags.split(',').map(tag => tag.trim()) : [],
        imageUrl: post.acf?.imatge || post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '',
        category: categorySlug
      };
    });
  } catch (error) {
    console.error("Error fetching international experiences:", error);
    return [];
  }
}

export async function getExperienciaBySlug(slug, lang = 'ca') {
  const experiences = await getExperienciesInternacionals(lang);
  return experiences.find(exp => exp.slug === slug);
}