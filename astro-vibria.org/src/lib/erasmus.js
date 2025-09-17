const domain = import.meta.env.WP_DOMAIN
const apiURL = `${domain}/wp-json/wp/v2`

export async function getLastOffers(lang = "ca") {
  try {
    const response = await fetch(`${apiURL}/posts?categories=126`)

    if (!response.ok) {
      // console.error("Error fetching posts:", response.statusText)
      return [] // Devolver array vacío en caso de error
    }

    const posts = await response.json()
    const processedPosts = await Promise.all(
      posts.map(async (post) => {
        // Extraer la URL de la imagen del contenido si existe
        let imageUrl = ""
        const imgMatch = post.content?.rendered?.match(/<img[^>]+src="([^">]+)"/)
        if (imgMatch && imgMatch[1]) {
          imageUrl = imgMatch[1]
        }

        // Usar la imagen de ACF si está disponible
        if (post.acf && post.acf.imatge) {
          // Si imatge es un ID, hacer una solicitud a la API de medios para obtener la URL
          if (typeof post.acf.imatge === "number") {
            try {
              const mediaEndpoint = `https://wp.voltic.dev/wp-json/wp/v2/media/${post.acf.imatge}`
              const mediaResponse = await fetch(mediaEndpoint)

              if (mediaResponse.ok) {
                const mediaData = await mediaResponse.json()
                // Obtener la URL de la imagen del objeto de medios
                if (mediaData.source_url) {
                  imageUrl = mediaData.source_url
                } else if (mediaData.guid && mediaData.guid.rendered) {
                  imageUrl = mediaData.guid.rendered
                }
              }
            } catch {
            // } catch (mediaError) {
            //   console.error("Error fetching media:", mediaError)
              // Si falla, intentamos encontrar la URL en el contenido como fallback
              const imgMatches = post.content?.rendered?.match(/<img[^>]+src="([^">]+)"/g)
              if (imgMatches && imgMatches.length > 0) {
                const firstImgMatch = imgMatches[0].match(/src="([^">]+)"/)
                if (firstImgMatch && firstImgMatch[1]) {
                  imageUrl = firstImgMatch[1]
                }
              }
            }
          } else if (typeof post.acf.imatge === "object" && post.acf.imatge.url) {
            imageUrl = post.acf.imatge.url
          } else if (typeof post.acf.imatge === "string") {
            imageUrl = post.acf.imatge
          }
        }

        // Procesar tags del ACF
        let tags = []

        // Si hay tags en ACF como array, procesarlos
        if (post.acf && post.acf.tags && Array.isArray(post.acf.tags)) {
          // Procesar cada tag del array
          tags = post.acf.tags.flatMap((tagItem) => {
            // Si es un string, dividirlo por comas
            if (typeof tagItem === "string") {
              return tagItem.split(",").map((tag) => ({
                id: tag.trim().toLowerCase().replace(/\s+/g, "-"),
                name: tag.trim(),
              }))
            }
            // Si es un número o tiene otro formato, mantenerlo como está
            return {
              id: tagItem,
              name: `Tag ${tagItem}`,
            }
          })
        }

        // Si hay un campo de tags como string, procesarlo
        if (post.acf && post.acf.tags && typeof post.acf.tags === "string") {
          tags = post.acf.tags.split(",").map((tag) => ({
            id: tag.trim().toLowerCase().replace(/\s+/g, "-"),
            name: tag.trim(),
          }))
        }

        

        // Crear el objeto de experiencia
        return {
          id: post.id,
          slug: post.slug,
          date: new Date(post.date).toLocaleDateString(lang === "ca" ? "ca-ES" : "es-ES"),
          title: post.acf?.titol || post.title?.rendered || "",
          description: post.acf?.descripcio_breu || "",
          content: post.content?.rendered || "",
          imageUrl,
          tags,
          location: "Bulgària", // Valor por defecto según la imagen
        }
      }),
    )
    return processedPosts // Return the processed posts
    } catch {
  // } catch (error) {
  //   console.error("Error in getLastOffers:", error)
    return [] // Devolver array vacío en caso de error
  }
}


export async function getFormacionsInternacionals(lang = "ca") {
  try {
    const catResponse = await fetch(`${apiURL}/categories?slug=formacions-internacionals-${lang}`);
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

}
