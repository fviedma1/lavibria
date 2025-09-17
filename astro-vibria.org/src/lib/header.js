/**
 * Funciones para obtener datos de WordPress para el header
 */

// URL base de la API de WordPress usando la variable de entorno WP_DOMAIN
const WP_DOMAIN = import.meta.env.WP_DOMAIN
const WP_API_URL = `${WP_DOMAIN}wp-json/wp/v2`

/**
 * Obtiene la estructura del header desde WordPress
 * @param {string} lang - Código de idioma (opcional)
 * @returns {Promise<Array>} - Array de elementos del menú
 */
export async function getHeaderMenu(lang) {
  try {
    const headerCategoryId = await getHeaderCategoryId(lang)

    if (!headerCategoryId) {
      return []
    }

    const subcategories = await getHeaderSubcategories(headerCategoryId, lang)

    const menuItems = await Promise.all(
      subcategories.map(async (subcategory) => {
        const submenuItems = await getSubmenuItems(subcategory.id, lang)

        const subsubcategories = await getHeaderSubcategories(subcategory.id, lang)

        const subsubItems = subsubcategories.map(subsub => ({
          id: subsub.id,
          title: subsub.name,
          slug: subsub.slug,
          link: `/${lang}/${subsub.slug}/`
        }))

        return {
          id: subcategory.id,
          name: subcategory.name,
          slug: subcategory.slug,
          description: subcategory.description,
          link: `/${lang}/${subcategory.slug}/`,
          submenu: [...submenuItems, ...subsubItems]
        }
      })
    )

    return menuItems
  } catch {
  // } catch (error) {
    // console.error('Error al obtener el menú del header:', error)
    throw error
  }
}

/**
 * Obtiene el ID de la categoría "header"
 * @param {string} lang - Código de idioma (opcional)
 * @returns {Promise<number|null>} - ID de la categoría o null si no se encuentra
 */
async function getHeaderCategoryId(lang) {
  try {
    const headerSlug = lang ? `header-${lang}` : 'header'
    const response = await fetch(`${WP_API_URL}/categories?slug=${headerSlug}`)
    const categories = await response.json()

    if (categories.length > 0) {
      return categories[0].id
    }

    return null
  } catch {
  // } catch (error) {
  //   console.error('Error al obtener el ID de la categoría "header":', error)
    return null
  }
}

/**
 * Obtiene las subcategorías de la categoría "header"
 * @param {number} parentId - ID de la categoría padre (header)
 * @param {string} lang - Código de idioma (opcional)
 * @returns {Promise<Array>} - Array de subcategorías
 */
async function getHeaderSubcategories(parentId, lang) {
  try {
    const response = await fetch(`${WP_API_URL}/categories?parent=${parentId}${lang ? `&lang=${lang}` : ''}`)
    const subcategories = await response.json()
    return subcategories
  } catch {
  // } catch (error) {
  //   console.error('Error al obtener las subcategorías:', error)
    throw error
  }
}

/**
 * Obtiene los posts (elementos del submenú) para una subcategoría específica
 * @param {number} categoryId - ID de la subcategoría
 * @param {string} lang - Código de idioma (opcional)
 * @returns {Promise<Array>} - Array de elementos del submenú
 */
async function getSubmenuItems(categoryId, lang) {
  try {
    const response = await fetch(`${WP_API_URL}/posts?categories=${categoryId}${lang ? `&lang=${lang}` : ''}`)
    const posts = await response.json()

    return posts.map(post => ({
      id: post.id,
      title: post.title.rendered,
      slug: post.slug,
      link: `/${lang}/${post.slug}/`
    }))
  } catch {
  // } catch (error) {
  //   console.error('Error al obtener los posts del submenú:', error)
    throw error
  }
}

/**
 * Obtiene la estructura del header para un idioma específico
 * @param {string} lang - Código de idioma
 * @returns {Promise<Array>} - Array de elementos del menú
 */
export async function getHeaderMenuByLang(lang) {
  return getHeaderMenu(lang)
}

/**
 * Obtiene elementos específicos del header por IDs de categorías
 * @param {Array<number>} categoryIds - Array de IDs de categorías
 * @param {string} lang - Código de idioma (opcional)
 * @returns {Promise<Array>} - Array de elementos del menú
 */
export async function getHeaderMenuByCategoryIds(categoryIds, lang) {
  try {
    const menuItems = []

    for (const categoryId of categoryIds) {
      const response = await fetch(`${WP_API_URL}/categories/${categoryId}${lang ? `?lang=${lang}` : ''}`)
      const category = await response.json()
      const submenuItems = await getSubmenuItems(categoryId, lang)

      menuItems.push({
        id: category.id,
        name: category.name,
        slug: category.slug,
        description: category.description,
        link: `/${lang}/${category.slug}/`,
        submenu: submenuItems
      })
    }

    return menuItems
  } catch {
  // } catch (error) {
  //   console.error('Error al obtener el menú por IDs de categorías:', error)
    throw error
  }
}
