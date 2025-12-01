import { vitePlugin as remixPlugin } from "@remix-run/dev";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), remixPlugin({
    serverModuleFormat: "esm",
      ignoredRouteFiles: ["**/*"],
      future: {
        unstable_optimizeDeps: true,
        v3_fetcherPersist: true,
        v3_routeConfig: true,
        v3_lazyRouteDiscovery: true,
        v3_relativeSplatPath: true,
        v3_singleFetch: true,
        v3_throwAbortReason: true,
      },
  })],
  resolve: {
    tsconfigPaths: true,
  }
});
