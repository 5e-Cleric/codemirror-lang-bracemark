import { execSync } from "node:child_process"

console.log("Building Lezer grammar...")
execSync("npm run build:lezer", { stdio: "inherit" })

console.log("Bundling with Node (ESM pass-through)...")

// very minimal "build": just copy src -> dist
import fs from "node:fs"

fs.mkdirSync("dist", { recursive: true })

fs.copyFileSync("src/index.js", "dist/index.js")
fs.copyFileSync("src/language.js", "dist/language.js")

console.log("✔ build complete")