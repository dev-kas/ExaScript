import { context } from "esbuild";
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const pkg = JSON.parse(readFileSync(join(__dirname, '../package.json'), 'utf-8'));

const buildOptions = {
    entryPoints: ["src/index.ts"],
    bundle: true,
    platform: "node",
    format: "esm",
    outfile: pkg.main || "dist/bundle.js",
    external: ["typescript"],
    define: {
        __VERSION__: JSON.stringify(pkg.version),
    },
};

const isDev = process.argv.includes("--dev");

const ctx = await context(buildOptions);

if (isDev) {
    await ctx.watch();
    console.log("� Watching for changes...");
} else {
    await ctx.rebuild();
    await ctx.dispose();
    console.log("✅ Build complete");
}
