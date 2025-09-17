const domain = import.meta.env.WP_DOMAIN;
const apiURL = `${domain}wp-json/wp/v2`;

export const getFooterInfo = async (language) => {
    const categorySlug = `footer-${language}`;
    
    const categoriesResponse = await fetch(`${apiURL}/categories?slug=${categorySlug}`);
    const categoriesData = await categoriesResponse.json();
    const footerCategoryId = categoriesData[0]?.id;

    if (!footerCategoryId) {
        throw new Error("Categoría 'footer' no encontrada");
    }

    const response = await fetch(`${apiURL}/posts?categories=${footerCategoryId}&per_page=100&order=asc`);
    if (!response.ok) {
        throw new Error(response.statusText);
    }
    return await response.json();
};
