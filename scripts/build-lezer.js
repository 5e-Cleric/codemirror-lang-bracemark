import { execSync } from "node:child_process"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const grammar = path.join(__dirname, "../src/bracemark.grammar")
const out = path.join(__dirname, "../gen/bracemark.js")

execSync(`lezer-generator "${grammar}" -o "${out}"`, {
  stdio: "inherit"
})

console.log("✔ bracemark grammar built")