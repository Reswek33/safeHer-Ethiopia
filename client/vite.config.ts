import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig(({ command, mode }) => {
  if (command === "build" && mode !== "development") {
    // Production SSR bundles break if NODE_ENV=development is set in hosting env vars
    // because React omits jsxDEV in production runtime.
    process.env["NODE_ENV"] = "production";
  }

  return {
    server: {
      port: 8081,
    },
    ...(command === "build"
      ? {
          oxc: {
            jsx: {
              runtime: "automatic" as const,
              development: false,
            },
          },
        }
      : {}),
    resolve: {
      alias: {
        "@": resolve(process.cwd(), "src"),
      },
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    plugins: [
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      tanstackStart({
        server: { entry: "server" },
      }),
      ...(command === "build" ? [nitro()] : []),
      viteReact(),
    ],
  };
});
