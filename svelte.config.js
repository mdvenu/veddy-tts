import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";

import adapterVercel from "@sveltejs/adapter-vercel";
import adapterStatic from "@sveltejs/adapter-static";

// https://svelte.dev/docs/kit/adapter-vercel
let adapter = adapterVercel();

// https://svelte.dev/docs/kit/adapter-static
if (process.env.ADAPTER === "static") {
  adapter = adapterStatic({
    strict: false,
    fallback: "index.html",
  });
}

/** @type {import('@sveltejs/kit').Config} */
const config = {
  // Consult https://svelte.dev/docs/kit/integrations
  // for more information about preprocessors
  preprocess: vitePreprocess(),

  kit: {
    // See https://svelte.dev/docs/kit/adapters for more information about adapters.
    adapter: adapter,

    // See https://svelte.dev/docs/kit/configuration#env
    env: {
      privatePrefix: "KW_SECRET_",
      publicPrefix: "KW_PUBLIC_",
    },
  },
};

export default config;
