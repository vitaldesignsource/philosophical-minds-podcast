import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(fileURLToPath(import.meta.url));

/**
 * Plain JavaScript rather than TypeScript on purpose.
 *
 * Next compiles a next.config.ts into a temporary module before loading it,
 * and that step needs its native SWC binary. The Hostinger build host runs a
 * glibc older than the binary requires, so SWC falls back to WebAssembly and
 * the compiled config can no longer be resolved, failing the build with
 * ERR_MODULE_NOT_FOUND on a file nobody wrote. A .mjs config is loaded
 * directly, so no compilation happens and the fallback never matters.
 *
 * @type {import("next").NextConfig}
 */
const nextConfig = {
  // The Alchemies shelf was published at /library/alchemy before it was
  // broadened past the European tradition. The old path is in the wild and in
  // search indexes, so it redirects permanently rather than 404ing.
  async redirects() {
    return [{ source: "/library/alchemy", destination: "/library/alchemies", permanent: true }];
  },
  allowedDevOrigins: ["127.0.0.1", "192.168.0.253", "total-absorption-near-waters.trycloudflare.com"],
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
