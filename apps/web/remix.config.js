import { flatRoutes } from "remix-flat-routes";

/**
 * @type {import('@remix-run/dev').AppConfig}
 */
export default {
  cacheDirectory: "./node_modules/.cache/remix",
  serverModuleFormat: "esm",
  serverPlatform: "node",
  tailwind: true,
  postcss: true,
  watchPaths: ["./tailwind.config.ts"],
  ignoredRouteFiles: ["**/*"],
  serverDependenciesToBundle: [
    "remix-i18next",
    "accept-language-parser",
    "intl-parse-accept-language"
  ],
  routes: async (defineRoutes) => {
    return flatRoutes("routes", defineRoutes, {
      ignoredRouteFiles: [
        ".*",
        "**/*.css",
        "**/*.test.{jsx,jsx,ts,tsx}",
        "**/__*.*",
      ],
    });
  },
};
