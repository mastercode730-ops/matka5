// src/utils/seo.js

const BASE_URL = "https://matkasatta.site";
const SITE_PUBLISHER = "Matka Satta Site";

const DEFAULT_SEO = {
  title: "Mumbai Satta Live Updates & Monthly Charts | Matka Site",
  description:
    "Check Mumbai Satta live updates and monthly charts for Kalyan, Desawar, Gali, Faridabad, and Ghaziabad with historical guides, FAQs, and Matka Site articles.",
  canonical: `${BASE_URL}/`,
  ogType: "website",
  ogImage: `${BASE_URL}/favicon.svg`,
  twitterCard: "summary",
  keywords: "",
};

function setMeta(attr, key, value) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!value) {
    if (el && key === "keywords") el.remove();
    return;
  }
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

function setCanonical(href) {
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function setArticleSchema(post) {
  const id = "blog-article-ldjson";
  let script = document.getElementById(id);
  if (!post) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = id;
    document.head.appendChild(script);
  }
  const canonicalUrl = `${BASE_URL}${post.path}`;
  const imageUrl = `${BASE_URL}${post.image}`;
  script.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.seoTitle,
    description: post.metaDescription,
    image: [imageUrl],
    datePublished: post.publishedDateISO,
    dateModified: post.updatedDateISO,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: SITE_PUBLISHER, url: `${BASE_URL}/` },
    mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
    keywords: [post.primaryKeyword, ...(post.supportingKeywords || [])].join(", "),
  });
}

export function applyPageSEO({ page, blogPost }) {
  if (typeof document === "undefined") return;

  if (blogPost) {
    const canonicalUrl = `${BASE_URL}${blogPost.path}`;
    const imageUrl = `${BASE_URL}${blogPost.image}`;
    const keywords = [blogPost.primaryKeyword, ...(blogPost.supportingKeywords || [])].join(", ");

    document.title = blogPost.seoTitle;
    setMeta("name", "description", blogPost.metaDescription);
    setMeta("name", "keywords", keywords);
    setCanonical(canonicalUrl);
    setMeta("property", "og:type", "article");
    setMeta("property", "og:title", blogPost.seoTitle);
    setMeta("property", "og:description", blogPost.metaDescription);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:image", imageUrl);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", blogPost.seoTitle);
    setMeta("name", "twitter:description", blogPost.metaDescription);
    setMeta("name", "twitter:image", imageUrl);
    setArticleSchema(blogPost);
    return;
  }

  setArticleSchema(null);

  const pageMeta = {
    blog: {
      title: "Editorial & Consumer Awareness Articles — Matka Satta Site",
      description:
        "Independent informational articles, regulatory summaries, and consumer awareness reports published by Matka Satta Site.",
      canonical: `${BASE_URL}/blog`,
    },
    about: {
      title: "About Us — Matka Satta Site",
      description:
        "Learn about Matka Satta Site, our informational mission, editorial verification standards, and 18+ compliance guidelines.",
      canonical: `${BASE_URL}/about`,
    },
    privacy: {
      title: "Privacy Policy — Matka Satta Site",
      description: DEFAULT_SEO.description,
      canonical: `${BASE_URL}/privacy`,
    },
    terms: {
      title: "Terms & Conditions — Matka Satta Site",
      description: DEFAULT_SEO.description,
      canonical: `${BASE_URL}/terms`,
    },
    disclaimer: {
      title: "Disclaimer — Matka Satta Site",
      description: DEFAULT_SEO.description,
      canonical: `${BASE_URL}/disclaimer`,
    },
  }[page];

  const title = pageMeta ? pageMeta.title : DEFAULT_SEO.title;
  const desc = pageMeta ? pageMeta.description : DEFAULT_SEO.description;
  const canonical = pageMeta ? pageMeta.canonical : DEFAULT_SEO.canonical;

  document.title = title;
  setMeta("name", "description", desc);
  setMeta("name", "keywords", DEFAULT_SEO.keywords);
  setCanonical(canonical);
  setMeta("property", "og:type", DEFAULT_SEO.ogType);
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", desc);
  setMeta("property", "og:url", canonical);
  setMeta("property", "og:image", DEFAULT_SEO.ogImage);
  setMeta("name", "twitter:card", DEFAULT_SEO.twitterCard);
  setMeta("name", "twitter:title", title);
  setMeta("name", "twitter:description", desc);
  setMeta("name", "twitter:image", DEFAULT_SEO.ogImage);
}
