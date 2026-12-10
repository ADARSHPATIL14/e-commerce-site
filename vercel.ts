import { config as storefront } from "./apps/web/vercel.ts";

export const config = {
  ...storefront,
  framework: "vite",
  buildCommand: "npm run build --workspace @shop/web",
  outputDirectory: "apps/web/dist",
};
