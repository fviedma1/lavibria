import { c as createComponent, a as createAstro, e as renderTemplate, b as addAttribute, m as maybeRenderHead, d as renderComponent, u as unescapeHTML } from './astro/server_C8xdwYet.mjs';
import 'kleur/colors';
import 'clsx';
import { $ as $$Picture } from './_astro_assets_DheO63aT.mjs';

const SUPPORTED_LANGS = ["ca", "es", "en"];
const DEFAULT_LANG = "ca";
const LANGUAGE_NAMES = {
  ca: "CAT",
  es: "ES",
  en: "EN"
};

const domain$1 = "https://wp.voltic.dev/";
const apiURL$1 = `${domain$1}/wp-json/wp/v2`;
const languageHomepages = {
  ca: "vibria",
  es: "inicio",
  en: "home"
};
const getHomepageSlug = (lang) => {
  return languageHomepages[lang] || languageHomepages[DEFAULT_LANG];
};
const getPageInfo = async (slug, lang) => {
  try {
    const response = await fetch(
      `${apiURL$1}/pages?slug=${slug}&lang=${lang}&_fields=title,content,slug`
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
  featuredImage: "",
  categories: []
});
const getPostContent = async (slug, lang) => {
  try {
    const response = await fetch(
      `${apiURL$1}/posts?slug=${slug}&lang=${lang}&_embed&_fields=id,title,content,slug,featured_media_url`
    );
    if (!response.ok) return fallbackContent(lang);
    const [post] = await response.json();
    return post ? {
      id: post.id,
      title: post.title.rendered,
      content: post.content.rendered,
      slug: post.slug,
      featuredImage: post.featured_media_url || post?._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "",
      categories: post.categories || []
    } : fallbackContent(lang);
  } catch (error) {
    console.error("Error fetching post content:", error);
    return fallbackContent(lang);
  }
};
const getWhatsAppContent = async (language) => {
  try {
    const whatsappCategorySlug = `canal-whatsapp-${language}`;
    const whatsappResponse = await fetch(`${apiURL$1}/categories?slug=${whatsappCategorySlug}`);
    const whatsappData = await whatsappResponse.json();
    const whatsappCategoryId = whatsappData[0]?.id;
    if (!whatsappCategoryId) {
      throw new Error(`Categoría '${whatsappCategorySlug}' no encontrada`);
    }
    const response = await fetch(`${apiURL$1}/posts?categories=${whatsappCategoryId}&per_page=100&_embed`);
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
      featuredImage: post.featured_media_url || post?._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "",
      categories: post.categories || []
    };
  } catch (error) {
    console.error("Error fetching WhatsApp content:", error);
    return fallbackContent(language);
  }
};

const WP_DOMAIN = "https://wp.voltic.dev/";
const WP_API_URL = `${WP_DOMAIN}wp-json/wp/v2`;
async function getHeaderMenu(lang) {
  try {
    const headerCategoryId = await getHeaderCategoryId(lang);
    if (!headerCategoryId) {
      console.error('No se encontró la categoría "header"');
      return [];
    }
    const subcategories = await getHeaderSubcategories(headerCategoryId, lang);
    const menuItems = await Promise.all(
      subcategories.map(async (subcategory) => {
        const submenuItems = await getSubmenuItems(subcategory.id, lang);
        return {
          id: subcategory.id,
          name: subcategory.name,
          slug: subcategory.slug,
          description: subcategory.description,
          link: `/${lang}/${subcategory.slug}/`,
          submenu: submenuItems
        };
      })
    );
    return menuItems;
  } catch (error) {
    console.error("Error al obtener el menú del header:", error);
    throw error;
  }
}
async function getHeaderCategoryId(lang) {
  try {
    const headerSlug = lang ? `header-${lang}` : "header";
    const response = await fetch(`${WP_API_URL}/categories?slug=${headerSlug}`);
    const categories = await response.json();
    if (categories.length > 0) {
      return categories[0].id;
    }
    return null;
  } catch (error) {
    console.error('Error al obtener el ID de la categoría "header":', error);
    return null;
  }
}
async function getHeaderSubcategories(parentId, lang) {
  try {
    const response = await fetch(`${WP_API_URL}/categories?parent=${parentId}${lang ? `&lang=${lang}` : ""}`);
    const subcategories = await response.json();
    return subcategories;
  } catch (error) {
    console.error("Error al obtener las subcategorías:", error);
    throw error;
  }
}
async function getSubmenuItems(categoryId, lang) {
  try {
    const response = await fetch(`${WP_API_URL}/posts?categories=${categoryId}${lang ? `&lang=${lang}` : ""}`);
    const posts = await response.json();
    return posts.map((post) => ({
      id: post.id,
      title: post.title.rendered,
      slug: post.slug,
      link: `/${lang}/${post.slug}/`
    }));
  } catch (error) {
    console.error("Error al obtener los posts del submenú:", error);
    throw error;
  }
}

const getCurrentLanguage = (path) => {
  if (path.startsWith("/es") || path.startsWith("/es/")) return "es";
  if (path.startsWith("/ca") || path.startsWith("/ca/")) return "ca";
  if (path.startsWith("/en") || path.startsWith("/en/")) return "en";
  return "ca";
};

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(raw || cooked.slice()) }));
var _a;
const $$Astro$1 = createAstro();
const $$HeaderComponent = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$HeaderComponent;
  const path = Astro2.url.pathname;
  const currentLang = getCurrentLanguage(path);
  const { lang = currentLang } = Astro2.props;
  let menuItems = [];
  try {
    menuItems = await getHeaderMenu(lang);
  } catch (err) {
    console.error("Error al cargar el men\xFA:", err);
  }
  const languages = SUPPORTED_LANGS.map((lng) => ({
    code: lng,
    name: LANGUAGE_NAMES[lng],
    flag: `/images/lang/${lng}.png`,
    href: `/${lng}/`
  }));
  const socialLinks = [
    {
      name: "instagram",
      url: "https://www.instagram.com/vibria.intercultural/",
      icon: "instagram"
    },
    { name: "tiktok", url: "https://www.tiktok.com/@lavibria", icon: "tiktok" },
    {
      name: "spotify",
      url: "https://radiovibria.com/tots-els-podcasts/",
      icon: "spotify"
    },
    {
      name: "youtube",
      url: "https://www.youtube.com/@LaVibria",
      icon: "youtube"
    },
    {
      name: "facebook",
      url: "https://www.facebook.com/vibria.intercultural/",
      icon: "facebook"
    }
  ];
  return renderTemplate(_a || (_a = __template(["", '<header class="bg-[var(--color-primary)] fixed top-0 left-0 right-0 w-full z-50 shadow-md font-poppins"> <div class="flex items-center justify-between h-14 px-4"> <!-- Mobile Menu Button --> <button id="mobile-menu-button" class="text-white focus:outline-none" aria-label="Obrir men\xFA"> <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path> </svg> </button> <!-- Logo --> <a', ' class="flex justify-center"> <img src="/images/logo.png" alt="Logo" class="w-10 h-10 rounded-full p-1"> </a> <!-- Language Selector --> <div class="relative"> <button id="lang-toggle" class="focus:outline-none focus:ring-2 focus:ring-gray-500" aria-label="Canviar idioma"> <img id="current-flag"', ' alt="Idioma" class="h-6 w-6 rounded-full transition-transform duration-300 hover:scale-110"> </button> <div id="language-dropdown" class="absolute right-0 mt-2 w-24 bg-white rounded-md shadow-lg z-50 opacity-0 invisible transform -translate-y-2 transition-all duration-300"> ', ' </div> </div> </div> <!-- Mobile Menu --> <div id="mobile-menu" class="fixed left-0 right-0 bottom-0 bg-white z-40 top-14 transform translate-y-full transition-transform duration-300 ease-in-out"> <div class="bg-yellow-400 w-full py-2"> <div class="container mx-auto flex justify-center items-center gap-6 px-4"> <a', ' class="text-white font-medium hover:underline">Contact</a> <a', ' class="text-white font-bold  border border-white px-3 py-1 rounded-full">ASSESSORIES</a> <a', ' class="text-white font-medium hover:underline">Tienda</a> </div> </div> <!-- Menu Sections --> <div class="overflow-y-auto h-[calc(100vh-3.5rem-2.5rem)] pb-20"> ', ' <div class="bg-yellow-400 w-full py-3 text-center"> <a', ' class="text-white font-medium hover:underline">\nSigues voluntari/a local\n</a> </div> <div class="bg-white w-full py-3"> <div class="container mx-auto flex justify-center items-center gap-4"> ', ' </div> </div> </div> </div> </header> <script>\n  document.addEventListener("DOMContentLoaded", () => {\n    // Mobile Menu Toggle\n    const mobileMenuButton = document.querySelector("#mobile-menu-button");\n    const mobileMenu = document.querySelector("#mobile-menu");\n    const sectionToggles = document.querySelectorAll(".section-toggle");\n    const langToggle = document.querySelector("#lang-toggle");\n    const languageDropdown = document.querySelector("#language-dropdown");\n\n    // Toggle mobile menu\n    mobileMenuButton.addEventListener("click", () => {\n      mobileMenu.classList.toggle("translate-y-0");\n      mobileMenu.classList.toggle("translate-y-full");\n    });\n\n    // Toggle menu sections\n    sectionToggles.forEach((toggle) => {\n      toggle.addEventListener("click", () => {\n        const sectionIndex = toggle.dataset.section;\n        const section = document.querySelector(\n          `[data-section="${sectionIndex}"]`,\n        );\n        section.classList.toggle("expanded");\n      });\n    });\n\n    // Toggle language selector\n    langToggle.addEventListener("click", () => {\n      languageDropdown.classList.toggle("opacity-100");\n      languageDropdown.classList.toggle("visible");\n      languageDropdown.classList.toggle("translate-y-0");\n      languageDropdown.classList.toggle("-translate-y-2");\n    });\n\n    // Close dropdown when clicking outside\n    document.addEventListener("click", (e) => {\n      if (\n        !langToggle.contains(e.target) &&\n        !languageDropdown.contains(e.target)\n      ) {\n        languageDropdown.classList.remove(\n          "opacity-100",\n          "visible",\n          "translate-y-0",\n        );\n        languageDropdown.classList.add("-translate-y-2");\n      }\n    });\n\n    // Prevent dropdown from closing when clicking inside\n    languageDropdown.addEventListener("click", (e) => {\n      e.stopPropagation();\n    });\n  });\n<\/script>'], ["", '<header class="bg-[var(--color-primary)] fixed top-0 left-0 right-0 w-full z-50 shadow-md font-poppins"> <div class="flex items-center justify-between h-14 px-4"> <!-- Mobile Menu Button --> <button id="mobile-menu-button" class="text-white focus:outline-none" aria-label="Obrir men\xFA"> <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path> </svg> </button> <!-- Logo --> <a', ' class="flex justify-center"> <img src="/images/logo.png" alt="Logo" class="w-10 h-10 rounded-full p-1"> </a> <!-- Language Selector --> <div class="relative"> <button id="lang-toggle" class="focus:outline-none focus:ring-2 focus:ring-gray-500" aria-label="Canviar idioma"> <img id="current-flag"', ' alt="Idioma" class="h-6 w-6 rounded-full transition-transform duration-300 hover:scale-110"> </button> <div id="language-dropdown" class="absolute right-0 mt-2 w-24 bg-white rounded-md shadow-lg z-50 opacity-0 invisible transform -translate-y-2 transition-all duration-300"> ', ' </div> </div> </div> <!-- Mobile Menu --> <div id="mobile-menu" class="fixed left-0 right-0 bottom-0 bg-white z-40 top-14 transform translate-y-full transition-transform duration-300 ease-in-out"> <div class="bg-yellow-400 w-full py-2"> <div class="container mx-auto flex justify-center items-center gap-6 px-4"> <a', ' class="text-white font-medium hover:underline">Contact</a> <a', ' class="text-white font-bold  border border-white px-3 py-1 rounded-full">ASSESSORIES</a> <a', ' class="text-white font-medium hover:underline">Tienda</a> </div> </div> <!-- Menu Sections --> <div class="overflow-y-auto h-[calc(100vh-3.5rem-2.5rem)] pb-20"> ', ' <div class="bg-yellow-400 w-full py-3 text-center"> <a', ' class="text-white font-medium hover:underline">\nSigues voluntari/a local\n</a> </div> <div class="bg-white w-full py-3"> <div class="container mx-auto flex justify-center items-center gap-4"> ', ' </div> </div> </div> </div> </header> <script>\n  document.addEventListener("DOMContentLoaded", () => {\n    // Mobile Menu Toggle\n    const mobileMenuButton = document.querySelector("#mobile-menu-button");\n    const mobileMenu = document.querySelector("#mobile-menu");\n    const sectionToggles = document.querySelectorAll(".section-toggle");\n    const langToggle = document.querySelector("#lang-toggle");\n    const languageDropdown = document.querySelector("#language-dropdown");\n\n    // Toggle mobile menu\n    mobileMenuButton.addEventListener("click", () => {\n      mobileMenu.classList.toggle("translate-y-0");\n      mobileMenu.classList.toggle("translate-y-full");\n    });\n\n    // Toggle menu sections\n    sectionToggles.forEach((toggle) => {\n      toggle.addEventListener("click", () => {\n        const sectionIndex = toggle.dataset.section;\n        const section = document.querySelector(\n          \\`[data-section="\\${sectionIndex}"]\\`,\n        );\n        section.classList.toggle("expanded");\n      });\n    });\n\n    // Toggle language selector\n    langToggle.addEventListener("click", () => {\n      languageDropdown.classList.toggle("opacity-100");\n      languageDropdown.classList.toggle("visible");\n      languageDropdown.classList.toggle("translate-y-0");\n      languageDropdown.classList.toggle("-translate-y-2");\n    });\n\n    // Close dropdown when clicking outside\n    document.addEventListener("click", (e) => {\n      if (\n        !langToggle.contains(e.target) &&\n        !languageDropdown.contains(e.target)\n      ) {\n        languageDropdown.classList.remove(\n          "opacity-100",\n          "visible",\n          "translate-y-0",\n        );\n        languageDropdown.classList.add("-translate-y-2");\n      }\n    });\n\n    // Prevent dropdown from closing when clicking inside\n    languageDropdown.addEventListener("click", (e) => {\n      e.stopPropagation();\n    });\n  });\n<\/script>'])), maybeRenderHead(), addAttribute(`/${lang}/`, "href"), addAttribute(`/images/lang/${lang}.png`, "src"), languages.map((language) => renderTemplate`<a${addAttribute(language.href, "href")} class="lang-option block w-full text-left px-4 py-2 hover:bg-gray-100"> <div class="flex items-center"> <img${addAttribute(language.flag, "src")}${addAttribute(language.code, "alt")} class="w-5 h-5 rounded-full mr-2"> <span class="uppercase text-sm">${language.name}</span> </div> </a>`), addAttribute(`/${lang}/contact`, "href"), addAttribute(`/${lang}/assessories`, "href"), addAttribute(`/${lang}/tienda`, "href"), menuItems.map((item, sectionIndex) => renderTemplate`<div class="border-b border-gray-200"> <div${addAttribute(`flex justify-between items-center px-4 py-3 bg-white ${item.expanded ? "bg-white text-teal-800" : "bg-teal-100 text-teal-800"}`, "class")}> <h2 class=" text-lg font-bold">${item.name}</h2> ${item.submenu.length > 0 && renderTemplate`<button class="section-toggle"${addAttribute(sectionIndex, "data-section")}> <svg${addAttribute(`h-5 w-5 transform transition-transform duration-200 ${item.expanded ? "rotate-180" : ""}`, "class")} fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path> </svg> </button>`} </div> ${item.submenu.length > 0 && renderTemplate`<div class="px-4 bg-[var(--color-secondary)] text-white"> ${item.submenu.map((submenuItem) => renderTemplate`<a${addAttribute(submenuItem.link, "href")} class="block w-full text-left font-bold px-4 py-2"> ${submenuItem.title} </a>`)} </div>`} </div>`), addAttribute(`/${lang}/volunteer`, "href"), socialLinks.map((social) => renderTemplate`<a${addAttribute(social.url, "href")} target="_blank" rel="noopener noreferrer" class="w-8 h-8 flex items-center justify-center bg-teal-600 text-white rounded-md hover:bg-teal-700 transition-colors"${addAttribute(`Visit our ${social.name}`, "aria-label")}> <img${addAttribute(`/images/rrss/${social.icon}.png`, "src")}${addAttribute(social.name, "alt")} class="w-5 h-5" onerror="this.style.display='none'"> </a>`));
}, "C:/Users/iamno/Desktop/lavibria/astro-vibria.org/src/components/HeaderComponent.astro", void 0);

const domain = "https://wp.voltic.dev/";
const apiURL = `${domain}wp-json/wp/v2`;
const getFooterInfo = async (language) => {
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

const $$Astro = createAstro();
const $$FooterComponent = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$FooterComponent;
  const path = Astro2.url.pathname;
  const language = getCurrentLanguage(path);
  const footerData = await getFooterInfo(language);
  const sanitizeContent = (content) => {
    return content.replace(/<\/?(strong|em|s)>/gi, "");
  };
  const extractImageAndRemove = (content) => {
    if (!content) return { img: null, cleanContent: content };
    const imgRegex = /<img.*?src=["'](.*?)["'].*?>/i;
    const match = content.match(imgRegex);
    return {
      img: match ? match[1] : null,
      cleanContent: content.replace(imgRegex, "")
      // Elimina la imagen del contenido
    };
  };
  const postsWithImages = footerData.map((post) => {
    const { img, cleanContent } = extractImageAndRemove(post.content.rendered);
    return { ...post, img, cleanContent: sanitizeContent(cleanContent) };
  });
  return renderTemplate`${maybeRenderHead()}<footer class="bg-[var(--color-primary)] text-white py-8 font-poppins"> <div class="container mx-auto px-4"> <div class="flex flex-col space-y-8 md:flex-row md:space-y-0 md:space-x-8"> <!-- Sección Redes Sociales (solo móvil) --> <div class="mt-8 flex justify-center space-x-6 md:hidden"> <a href="https://instagram.com" target="_blank" class="text-white hover:text-gray-200"> ${renderComponent($$result, "Picture", $$Picture, { "src": "/images/rrss/instagram.png", "formats": ["avif", "webp"], "alt": "Icona Instagram", "width": "35", "height": "35" })} </a> <a href="https://tiktok.com" target="_blank" class="text-white hover:text-gray-200"> ${renderComponent($$result, "Picture", $$Picture, { "src": "/images/rrss/tiktok.png", "formats": ["avif", "webp"], "alt": "Icona Tiktok", "width": "35", "height": "35" })} </a> <a href="https://spotify.com" target="_blank" class="text-white hover:text-gray-200"> ${renderComponent($$result, "Picture", $$Picture, { "src": "/images/rrss/spotify.png", "formats": ["avif", "webp"], "alt": "Icona Spotify", "width": "35", "height": "35" })} </a> <a href="https://youtube.com" target="_blank" class="text-white hover:text-gray-200"> ${renderComponent($$result, "Picture", $$Picture, { "src": "/images/rrss/youtube.png", "formats": ["avif", "webp"], "alt": "Icona Youtube", "width": "35", "height": "35" })} </a> <a href="https://facebook.com" target="_blank" class="text-white hover:text-gray-200"> ${renderComponent($$result, "Picture", $$Picture, { "src": "/images/rrss/facebook.png", "formats": ["avif", "webp"], "alt": "Icona Facebook", "width": "35", "height": "35" })} </a> </div> <!-- Sección Contacto --> <div class="flex-1"> <div class="space-y-2 p-6"> ${postsWithImages.map((post) => renderTemplate`<div class="text-white-400 flex items-center gap-2"> ${post.img && renderTemplate`${renderComponent($$result, "Picture", $$Picture, { "src": post.img, "formats": ["avif", "webp"], "alt": "Imagen del footer", "width": "25", "height": "25" })}`} <div>${unescapeHTML(post.cleanContent)}</div> </div>`)} </div> </div> </div> <!-- Derechos de autor --> <div class="mt-8 border-t border-white-700 pt-8 text-center"> <p class="text-white-400">
&copy; all rights reserved / La Vibria Intercultural
</p> </div> </div> </footer>`;
}, "C:/Users/iamno/Desktop/lavibria/astro-vibria.org/src/components/FooterComponent.astro", void 0);

export { $$HeaderComponent as $, DEFAULT_LANG as D, SUPPORTED_LANGS as S, $$FooterComponent as a, getCurrentLanguage as b, getWhatsAppContent as c, getPageInfo as d, getHomepageSlug as e, getPostContent as g };
