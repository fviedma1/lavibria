import { c as createComponent, a as createAstro, b as addAttribute, r as renderHead, d as renderComponent, u as unescapeHTML, e as renderTemplate } from '../../chunks/astro/server_C8xdwYet.mjs';
import 'kleur/colors';
import { g as getPostContent, $ as $$HeaderComponent, a as $$FooterComponent } from '../../chunks/FooterComponent_BLHjEup9.mjs';
/* empty css                                     */
/* empty css                                     */
export { renderers } from '../../renderers.mjs';

const domain = "https://wp.voltic.dev/";
const apiURL = `${domain}/wp-json/wp/v2`;
const getCategoryBySlug = async (slug) => {
  try {
    const response = await fetch(`${apiURL}/posts?slug=${slug}`);
    if (!response.ok) return [];
    const data = await response.json();
    return data[0]?.categories || [];
  } catch (error) {
    console.error("Error obtenint les categories:", error);
    return [];
  }
};
const getCategorySlugsByIds = async (categoryIds) => {
  try {
    const requests = categoryIds.map(
      (id) => fetch(`${apiURL}/categories/${id}`).then((res) => res.json()).then((category) => ({
        slug: category.slug,
        name: category.name,
        id: category.id
      }))
    );
    const categories = await Promise.all(requests);
    return categories.filter((category) => category.slug !== "header" && category.name !== "Header");
  } catch (error) {
    console.error("Error obtenint els slugs i noms de les categories:", error);
    return [];
  }
};
const getSubcategoriesAndPosts = async (id) => {
  try {
    const response = await fetch(`${apiURL}/posts?id=${id}`);
    if (!response.ok) return [];
    const data = await response.json();
    return data[0]?.categories || [];
  } catch (error) {
    console.error("Error obtenint les subcategories i posts:", error);
    return [];
  }
};

const $$Astro = createAstro();
const prerender = false;
const $$slug = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$slug;
  const { lang = "ca" } = Astro2.params;
  const { slug } = Astro2.params || {};
  const safeSlug = slug || "default-slug";
  const categoriesIds = await getCategoryBySlug(safeSlug);
  const categoriesSlugs = await getCategorySlugsByIds(categoriesIds);
  console.log(categoriesSlugs);
  const subcategories = await getSubcategoriesAndPosts(categoriesSlugs[0].id);
  console.log(subcategories);
  const post = await getPostContent(safeSlug, lang);
  if (!post) {
    return Astro2.redirect(`/${lang}/404`);
  }
  const categoryName = categoriesSlugs[0]?.name || "Categor\xEDa";
  return renderTemplate`<html${addAttribute(lang, "lang")} data-astro-cid-ht6whnfj> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${post.title}</title>${renderHead()}</head> <body class="bg-white" data-astro-cid-ht6whnfj> ${renderComponent($$result, "Header", $$HeaderComponent, { "lang": lang, "data-astro-cid-ht6whnfj": true })} <!-- Sección del título de categoría dinámico - ahora con color rojo como en la imagen --> <div class="bg-[#D3133A] text-white py-4" data-astro-cid-ht6whnfj> <div class="text-center" data-astro-cid-ht6whnfj> <h1 class="text-xl font-bold" data-astro-cid-ht6whnfj>${categoryName}</h1> </div> </div> <!-- Contenedor principal con padding adicional --> <main class="container mx-auto px-4 pb-8 pt-8 max-w-4xl" data-astro-cid-ht6whnfj> <!-- Se añadió padding-top de 8 --> <article class="prose prose-base max-w-none" data-astro-cid-ht6whnfj> ${post.featuredImage && renderTemplate`<img${addAttribute(post.featuredImage || "/placeholder.svg", "src")}${addAttribute(post.title, "alt")} class="w-full h-auto rounded-lg mb-6" data-astro-cid-ht6whnfj>`} <h1 class="text-2xl font-bold text-gray-900 mb-4" data-astro-cid-ht6whnfj> ${post.title} </h1> <div class="prose max-w-none text-gray-700 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:my-2" data-astro-cid-ht6whnfj>${unescapeHTML(post.content)}</div> </article> </main> ${renderComponent($$result, "Footer", $$FooterComponent, { "data-astro-cid-ht6whnfj": true })}  </body> </html> `;
}, "C:/Users/iamno/Desktop/lavibria/astro-vibria.org/src/pages/[lang]/[slug].astro", void 0);

const $$file = "C:/Users/iamno/Desktop/lavibria/astro-vibria.org/src/pages/[lang]/[slug].astro";
const $$url = "/[lang]/[slug]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$slug,
  file: $$file,
  prerender,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
