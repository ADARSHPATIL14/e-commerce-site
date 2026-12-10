const renderApiUrl = process.env.RENDER_API_URL?.trim();
if (!renderApiUrl) {
  throw new Error("Set RENDER_API_URL to the HTTPS origin of the Render API service.");
}

const api = new URL(renderApiUrl);
if (api.protocol !== "https:" || api.pathname !== "/" || api.search || api.hash || api.username || api.password) {
  throw new Error("RENDER_API_URL must be an HTTPS origin without a path or credentials.");
}

export const config = {
  rewrites: [
    { source: "/api/:path*", destination: `${api.origin}/api/:path*` },
    { source: "/(.*)", destination: "/index.html" },
  ],
};
