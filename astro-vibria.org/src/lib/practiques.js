const domain = import.meta.env.WP_DOMAIN
const apiURL = `${domain}/wp-json/wp/v2`

/**
 * Función para obtener las experiencias de prácticas internacionales
 * @param {string} lang - Idioma actual
 * @returns {Promise<Array>} Array de experiencias
 */
export async function getPractiquesExperiences(lang = "ca") {
  try {
    // La categoría debe corresponder a prácticas internacionales en WordPress
    const endpoint = `${apiURL}/posts?categories=132` // Asegúrate de usar el ID correcto para esta categoría

    const response = await fetch(endpoint)

    if (!response.ok) {
      throw new Error(`Error fetching practices experiences: ${response.status}`)
    }

    const posts = await response.json()

    // Si no hay posts, devolver array vacío
    if (!posts || posts.length === 0) {
      return []
    }

    // Procesar los posts para extraer la información necesaria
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
              const mediaEndpoint = `${apiURL}/media/${post.acf.imatge}`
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

        // Si no hay tags, crear algunos basados en el título o descripción
        if (tags.length === 0) {
          const title = post.acf?.titol || post.title?.rendered || ""
          const description = post.acf?.descripcio_breu || ""

          // Extraer palabras clave del título y descripción
          const words = [...title.split(/\s+/), ...description.split(/\s+/)]
            .filter((word) => word.length > 4)
            .slice(0, 3)

          tags = words.map((word) => ({
            id: word.toLowerCase().replace(/[^\w]/g, ""),
            name: word,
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
          author: post.acf?.autor || "",
          location: post.acf?.ubicacio || "Internacional",
        }
      }),
    )

    return processedPosts
  } catch {
  // } catch (error) {
  //   console.error("Error in getPractiquesExperiences:", error)
    return [] // Devolver array vacío en caso de error
  }
}

/**
 * Función para obtener todas las experiencias de prácticas y sus tags únicos
 * @param {string} lang - Idioma actual
 * @returns {Promise<Object>} - Experiencias y tags únicos
 */
export async function getPractiquesAndTags(lang = "ca") {
  const experiences = await getPractiquesExperiences(lang)
 
  // Extraer todos los tags únicos
  const allTags = experiences.flatMap((exp) => exp.tags || [])
  const uniqueTags = Array.from(new Set(allTags.map((tag) => tag.id))).map((id) => {
    const tag = allTags.find((t) => t.id === id)
    return tag || { id, name: `Tag ${id}` }
  })

  return {
    experiences,
    tags: uniqueTags,
  }
}