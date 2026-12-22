// https://nuxt.com/docs/api/configuration/nuxt-config
import { fileURLToPath } from "url";
import { dirname, join } from "path";

export default defineNuxtConfig({
  ssr: false,
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },

  css: [join(dirname(fileURLToPath(import.meta.url)), "app/assets/css/main.css")],

  app: {
    head: {
      htmlAttrs: { lang: "en" },
      title: "Irving Bermúdez — Founder, One Click Hermes · Full-Stack & Linux Specialist",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content:
            "Founder of One Click Hermes. Full-stack engineer and Linux specialist with 20+ years designing and shipping high-availability systems, from bare metal to the browser.",
        },
        { name: "theme-color", content: "#fdf6e3" },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Irving Bermúdez" },
        { property: "og:url", content: "https://chirvo.com/" },
        { property: "og:title", content: "Irving Bermúdez — Founder, One Click Hermes · Full-Stack & Linux Specialist" },
        {
          property: "og:description",
          content:
            "Founder of One Click Hermes. 20+ years of high-availability systems: Linux, distributed systems, cloud, and the whole stack in between.",
        },
        { property: "og:image", content: "https://chirvo.com/og-image.png" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "Irving Bermúdez — Founder, One Click Hermes · Full-Stack & Linux Specialist" },
        {
          name: "twitter:description",
          content:
            "Founder of One Click Hermes. 20+ years of high-availability systems: Linux, distributed systems, cloud, and the whole stack in between.",
        },
        { name: "twitter:image", content: "https://chirvo.com/og-image.png" },
      ],
      link: [
        { rel: "canonical", href: "https://chirvo.com/" },
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico", sizes: "16x16 32x32 48x48" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
        { rel: "preload", as: "image", href: "/images/irving.jpg" },
        { rel: "preload", as: "font", type: "font/woff2", href: "/fonts/newsreader.woff2", crossorigin: "anonymous" },
      ],
    },
  },
});
