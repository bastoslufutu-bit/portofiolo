import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export statique : le site est une page unique sans code serveur,
  // déploiement ultra-léger (aucune dépendance native requise)
  output: "export",
  // Images servies telles quelles (aucune dépendance native sharp requise)
  images: { unoptimized: true },
  // Page 404 commune aux deux langues (le layout racine est sous app/[lang])
  experimental: { globalNotFound: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
