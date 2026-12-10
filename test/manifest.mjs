import assert from "node:assert/strict"
import {existsSync, readFileSync, readdirSync} from "node:fs"
import {Script} from "node:vm"

const root = new URL("../", import.meta.url)
const entries = JSON.parse(readFileSync(new URL("index.json", root), "utf8"))
const keys = new Set()
const files = new Set()
for (const entry of entries) {
    assert(!keys.has(entry.key), "Duplicate source key: " + entry.key)
    assert(!files.has(entry.fileName), "Duplicate source file: " + entry.fileName)
    assert(/^[a-zA-Z0-9_]+\.js$/.test(entry.fileName), "Invalid source file")
    const script = readFileSync(new URL(entry.fileName, root), "utf8")
    for (const field of ["name", "key", "version"]) {
        assert(script.includes(field + " = " + JSON.stringify(entry[field])),
            entry.fileName + " metadata mismatch: " + field)
    }
    assert(script.includes('url = "https://raw.githubusercontent.com/liyw0205/pica_configs/master/' + entry.fileName + '"'),
        entry.fileName + " update URL mismatch")
    keys.add(entry.key)
    files.add(entry.fileName)
}
for (const file of readdirSync(root).filter(f => f.endsWith(".js"))) {
    new Script(readFileSync(new URL(file, root), "utf8"), {filename: file})
}
assert(!keys.has("ikmmh"), "Region-blocked source must not be recommended")
assert(!keys.has("copy_manga"), "Expired API source must not be recommended")
assert(!keys.has("kaobei"), "CDN-blocked candidate must not be recommended")
assert(!keys.has("manxiaosi"), "Unstable image candidate must not be recommended")
for (const file of ["copy_manga.js", "kaobei.js"]) {
    assert(!existsSync(new URL(file, root)), "Removed source must not be published: " + file)
}
for (const key of ["zaimanhua", "xinmanhua", "biqumh", "kuaikan", "mkzhan", "dongman"]) {
    assert(!keys.has(key), "Removed source must not be recommended: " + key)
    assert(!existsSync(new URL(key + ".js", root)), "Removed source must not be published: " + key)
}
assert(!keys.has("yydsmh"), "WAF-blocked image candidate must not be recommended")
for (const key of ["baozi", "Komiic", "tuku", "antbyw", "kxmanhua", "drmh", "rourou", "wmanhua", "abamh"]) {
    assert(keys.has(key), "Missing recommended source: " + key)
}
assert.equal(keys.size, 9)
console.log("9 recommended sources: metadata, unique identities, removed sources and JS syntax OK")
