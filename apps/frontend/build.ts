import tailwind from "bun-plugin-tailwind";
import { rm } from "node:fs/promises";
import path from "node:path";

const outdir = path.join(process.cwd(), "dist");

await rm(outdir, {
    recursive: true,
    force: true
});

const entrypoints = [
    ...new Bun.Glob("src/**/*.html").scanSync()
];

const result = await Bun.build({

    entrypoints,

    outdir,

    plugins: [tailwind],

    minify: true,

    target: "browser",
    publicPath: "/",

    sourcemap: "none",

    define: {
        "process.env.NODE_ENV":
            JSON.stringify("production"),

        "process.env.BUN_PUBLIC_API_URL":
            JSON.stringify("/api/v1")
    }

});

if (!result.success) {

    for (const log of result.logs) {
        console.error(log);
    }

    process.exit(1);

}

for (const output of result.outputs) {

    console.log(
        `${path.relative(process.cwd(), output.path)}  ` +
        `${(output.size / 1024).toFixed(1)} KB`
    );

}

console.log("Frontend build successful");