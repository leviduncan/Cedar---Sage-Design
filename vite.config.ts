import { defineConfig, loadEnv, type UserConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig(({ command, mode }) => {
  const isDevBuild = command === "build" && mode === "development";

  // Expose VITE_* env vars as import.meta.env.* at build time.
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const define = Object.fromEntries(
    Object.entries(env).map(([key, value]) => [`import.meta.env.${key}`, JSON.stringify(value)]),
  );

  const config: UserConfig = {
    define,
    server: {
      host: "::",
      port: 8080,
    },
    resolve: {
      alias: { "@": `${process.cwd()}/src` },
      // A duplicate copy of React or the query client breaks hooks/context at runtime.
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "react-dom/client",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
      ],
    },
    plugins: [
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      tanstackStart({
        importProtection: {
          behavior: "error",
          client: {
            files: ["**/server/**"],
            specifiers: ["server-only"],
          },
        },
        // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error
        // wrapper); the prerenderer renders every page through it.
        server: { entry: "server" },
        // The site has no server functions or loaders, so every route can be rendered
        // to plain HTML at build time and served by any static host.
        prerender: { enabled: true, crawlLinks: true, failOnError: true },
      }),
      viteReact(),
    ],
  };

  // `build:dev` ships a development-mode client bundle with readable names.
  if (isDevBuild) {
    config.environments = {
      client: { define: { "process.env.NODE_ENV": JSON.stringify("development") } },
    };
    config.build = { rollupOptions: { output: { keepNames: true } } };
  }

  return config;
});
