import { defineConfig } from "vitest/config";
// Tells Vitest how to resolve TypeScript path aliases defined in tsconfig.json
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    // Tests run inside a JSDOM environment, a lightweight implementation of the browser DOM in Node.js
    environment: "jsdom",
    exclude: ["**/node_modules/**", "**/test/**", "playwright-report/**", "test-results/**"],
    deps: {
      optimizer: {
        web: {
          include: ["wagmi", "@wagmi/core"]
        },
        ssr: {
          include: ["wagmi", "@wagmi/core"]
        }
      }
    }
  }
});