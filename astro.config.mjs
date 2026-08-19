// @ts-check
import { defineConfig } from "astro/config";

// Helioforge platform — static output, deployable to Cloudflare Pages or any
// static host. No framework integrations: vanilla components + the vendored
// Sunflower engine and Respiratory design system.
export default defineConfig({
  site: "https://helioforge.org",
  output: "static",
  build: {
    inlineStylesheets: "auto",
  },
  devToolbar: { enabled: false },
});
