// vite.config.js
import {
  vitePlugin as remix,
  cloudflareDevProxyVitePlugin as remixCloudflareDevProxy
} from "file:///C:/Users/MANAR%20KADRI/Downloads/portfolio-master/new-web-portfolio/node_modules/@remix-run/dev/dist/index.js";
import { defineConfig } from "file:///C:/Users/MANAR%20KADRI/Downloads/portfolio-master/new-web-portfolio/node_modules/vite/dist/node/index.js";
import { fileURLToPath } from "node:url";
import jsconfigPaths from "file:///C:/Users/MANAR%20KADRI/Downloads/portfolio-master/new-web-portfolio/node_modules/vite-jsconfig-paths/dist/index.mjs";
import mdx from "file:///C:/Users/MANAR%20KADRI/Downloads/portfolio-master/new-web-portfolio/node_modules/@mdx-js/rollup/index.js";
import remarkFrontmatter from "file:///C:/Users/MANAR%20KADRI/Downloads/portfolio-master/new-web-portfolio/node_modules/remark-frontmatter/index.js";
import remarkMdxFrontmatter from "file:///C:/Users/MANAR%20KADRI/Downloads/portfolio-master/new-web-portfolio/node_modules/remark-mdx-frontmatter/index.js";
import rehypeImgSize from "file:///C:/Users/MANAR%20KADRI/Downloads/portfolio-master/new-web-portfolio/node_modules/rehype-img-size/index.js";
import rehypeSlug from "file:///C:/Users/MANAR%20KADRI/Downloads/portfolio-master/new-web-portfolio/node_modules/rehype-slug/index.js";
import rehypePrism from "file:///C:/Users/MANAR%20KADRI/Downloads/portfolio-master/new-web-portfolio/node_modules/@mapbox/rehype-prism/index.js";
var __vite_injected_original_import_meta_url = "file:///c:/Users/MANAR%20KADRI/Downloads/portfolio-master/new-web-portfolio/vite.config.js";
var appDirectory = fileURLToPath(new URL("./app/", __vite_injected_original_import_meta_url)).replace(/\\/g, "/");
var vite_config_default = defineConfig({
  resolve: {
    alias: [{ find: /^~\//, replacement: appDirectory }]
  },
  assetsInclude: ["**/*.glb", "**/*.hdr", "**/*.glsl"],
  build: {
    assetsInlineLimit: 1024
  },
  server: {
    port: 7777
  },
  plugins: [
    mdx({
      rehypePlugins: [[rehypeImgSize, { dir: "public" }], rehypeSlug, rehypePrism],
      remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter],
      providerImportSource: "@mdx-js/react"
    }),
    remixCloudflareDevProxy(),
    remix({
      routes(defineRoutes) {
        return defineRoutes((route) => {
          route("/", "routes/home/route.js", { index: true });
        });
      }
    }),
    jsconfigPaths()
  ]
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJjOlxcXFxVc2Vyc1xcXFxNQU5BUiBLQURSSVxcXFxEb3dubG9hZHNcXFxccG9ydGZvbGlvLW1hc3RlclxcXFxuZXctd2ViLXBvcnRmb2xpb1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiYzpcXFxcVXNlcnNcXFxcTUFOQVIgS0FEUklcXFxcRG93bmxvYWRzXFxcXHBvcnRmb2xpby1tYXN0ZXJcXFxcbmV3LXdlYi1wb3J0Zm9saW9cXFxcdml0ZS5jb25maWcuanNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL2M6L1VzZXJzL01BTkFSJTIwS0FEUkkvRG93bmxvYWRzL3BvcnRmb2xpby1tYXN0ZXIvbmV3LXdlYi1wb3J0Zm9saW8vdml0ZS5jb25maWcuanNcIjtpbXBvcnQge1xuICB2aXRlUGx1Z2luIGFzIHJlbWl4LFxuICBjbG91ZGZsYXJlRGV2UHJveHlWaXRlUGx1Z2luIGFzIHJlbWl4Q2xvdWRmbGFyZURldlByb3h5LFxufSBmcm9tICdAcmVtaXgtcnVuL2Rldic7XG5pbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tICd2aXRlJztcbmltcG9ydCB7IGZpbGVVUkxUb1BhdGggfSBmcm9tICdub2RlOnVybCc7XG5pbXBvcnQganNjb25maWdQYXRocyBmcm9tICd2aXRlLWpzY29uZmlnLXBhdGhzJztcbmltcG9ydCBtZHggZnJvbSAnQG1keC1qcy9yb2xsdXAnO1xuaW1wb3J0IHJlbWFya0Zyb250bWF0dGVyIGZyb20gJ3JlbWFyay1mcm9udG1hdHRlcic7XG5pbXBvcnQgcmVtYXJrTWR4RnJvbnRtYXR0ZXIgZnJvbSAncmVtYXJrLW1keC1mcm9udG1hdHRlcic7XG5pbXBvcnQgcmVoeXBlSW1nU2l6ZSBmcm9tICdyZWh5cGUtaW1nLXNpemUnO1xuaW1wb3J0IHJlaHlwZVNsdWcgZnJvbSAncmVoeXBlLXNsdWcnO1xuaW1wb3J0IHJlaHlwZVByaXNtIGZyb20gJ0BtYXBib3gvcmVoeXBlLXByaXNtJztcblxuY29uc3QgYXBwRGlyZWN0b3J5ID0gZmlsZVVSTFRvUGF0aChuZXcgVVJMKCcuL2FwcC8nLCBpbXBvcnQubWV0YS51cmwpKS5yZXBsYWNlKC9cXFxcL2csICcvJyk7XG5cbmV4cG9ydCBkZWZhdWx0IGRlZmluZUNvbmZpZyh7XG4gIHJlc29sdmU6IHtcbiAgICBhbGlhczogW3sgZmluZDogL15+XFwvLywgcmVwbGFjZW1lbnQ6IGFwcERpcmVjdG9yeSB9XSxcbiAgfSxcbiAgYXNzZXRzSW5jbHVkZTogWycqKi8qLmdsYicsICcqKi8qLmhkcicsICcqKi8qLmdsc2wnXSxcbiAgYnVpbGQ6IHtcbiAgICBhc3NldHNJbmxpbmVMaW1pdDogMTAyNCxcbiAgfSxcbiAgc2VydmVyOiB7XG4gICAgcG9ydDogNzc3NyxcbiAgfSxcbiAgcGx1Z2luczogW1xuICAgIG1keCh7XG4gICAgICByZWh5cGVQbHVnaW5zOiBbW3JlaHlwZUltZ1NpemUsIHsgZGlyOiAncHVibGljJyB9XSwgcmVoeXBlU2x1ZywgcmVoeXBlUHJpc21dLFxuICAgICAgcmVtYXJrUGx1Z2luczogW3JlbWFya0Zyb250bWF0dGVyLCByZW1hcmtNZHhGcm9udG1hdHRlcl0sXG4gICAgICBwcm92aWRlckltcG9ydFNvdXJjZTogJ0BtZHgtanMvcmVhY3QnLFxuICAgIH0pLFxuICAgIHJlbWl4Q2xvdWRmbGFyZURldlByb3h5KCksXG4gICAgcmVtaXgoe1xuICAgICAgcm91dGVzKGRlZmluZVJvdXRlcykge1xuICAgICAgICByZXR1cm4gZGVmaW5lUm91dGVzKHJvdXRlID0+IHtcbiAgICAgICAgICByb3V0ZSgnLycsICdyb3V0ZXMvaG9tZS9yb3V0ZS5qcycsIHsgaW5kZXg6IHRydWUgfSk7XG4gICAgICAgIH0pO1xuICAgICAgfSxcbiAgICB9KSxcbiAgICBqc2NvbmZpZ1BhdGhzKCksXG4gIF0sXG59KTtcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBbVk7QUFBQSxFQUNqWSxjQUFjO0FBQUEsRUFDZCxnQ0FBZ0M7QUFBQSxPQUMzQjtBQUNQLFNBQVMsb0JBQW9CO0FBQzdCLFNBQVMscUJBQXFCO0FBQzlCLE9BQU8sbUJBQW1CO0FBQzFCLE9BQU8sU0FBUztBQUNoQixPQUFPLHVCQUF1QjtBQUM5QixPQUFPLDBCQUEwQjtBQUNqQyxPQUFPLG1CQUFtQjtBQUMxQixPQUFPLGdCQUFnQjtBQUN2QixPQUFPLGlCQUFpQjtBQVo2TixJQUFNLDJDQUEyQztBQWN0UyxJQUFNLGVBQWUsY0FBYyxJQUFJLElBQUksVUFBVSx3Q0FBZSxDQUFDLEVBQUUsUUFBUSxPQUFPLEdBQUc7QUFFekYsSUFBTyxzQkFBUSxhQUFhO0FBQUEsRUFDMUIsU0FBUztBQUFBLElBQ1AsT0FBTyxDQUFDLEVBQUUsTUFBTSxRQUFRLGFBQWEsYUFBYSxDQUFDO0FBQUEsRUFDckQ7QUFBQSxFQUNBLGVBQWUsQ0FBQyxZQUFZLFlBQVksV0FBVztBQUFBLEVBQ25ELE9BQU87QUFBQSxJQUNMLG1CQUFtQjtBQUFBLEVBQ3JCO0FBQUEsRUFDQSxRQUFRO0FBQUEsSUFDTixNQUFNO0FBQUEsRUFDUjtBQUFBLEVBQ0EsU0FBUztBQUFBLElBQ1AsSUFBSTtBQUFBLE1BQ0YsZUFBZSxDQUFDLENBQUMsZUFBZSxFQUFFLEtBQUssU0FBUyxDQUFDLEdBQUcsWUFBWSxXQUFXO0FBQUEsTUFDM0UsZUFBZSxDQUFDLG1CQUFtQixvQkFBb0I7QUFBQSxNQUN2RCxzQkFBc0I7QUFBQSxJQUN4QixDQUFDO0FBQUEsSUFDRCx3QkFBd0I7QUFBQSxJQUN4QixNQUFNO0FBQUEsTUFDSixPQUFPLGNBQWM7QUFDbkIsZUFBTyxhQUFhLFdBQVM7QUFDM0IsZ0JBQU0sS0FBSyx3QkFBd0IsRUFBRSxPQUFPLEtBQUssQ0FBQztBQUFBLFFBQ3BELENBQUM7QUFBQSxNQUNIO0FBQUEsSUFDRixDQUFDO0FBQUEsSUFDRCxjQUFjO0FBQUEsRUFDaEI7QUFDRixDQUFDOyIsCiAgIm5hbWVzIjogW10KfQo=
