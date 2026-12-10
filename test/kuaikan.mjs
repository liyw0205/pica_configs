import assert from "node:assert/strict"
import {readFileSync} from "node:fs"
import {runInNewContext} from "node:vm"

const script = readFileSync(new URL("../kuaikan.js", import.meta.url), "utf8")
const Source = runInNewContext(script + ";Kuaikan", {ComicSource: class {}})
const source = new Source()
const parse = s => source.parseState(s)
const wrap = (body, args = "", names = "") =>
    `window.__NUXT__=(function(${names}){${body}}(${args}));`

const state = parse(wrap('a[0]="Tag";b.name="Author";return {data:[{tags:a,user:b,empty:c,n:-1,flag:true}]};', "Array(1),{},void 0", "a,b,c"))
assert.equal(state.tags[0], "Tag")
assert.equal(state.user.name, "Author")
assert.equal(state.empty, undefined)
assert.equal(state.n, -1)
assert.equal(state.flag, true)
assert.equal(parse(wrap('return {data:[{text:"\\u4e2d\\u6587",url:"https:\\u002F\\u002Fhost"}]}')).text, "中文")

const invalid = [
    wrap('run();return {data:[{}]}'),
    wrap('return {data:[run()]}'),
    wrap('return {data:[unknown]}'),
    wrap('return {data:[{x:1,x:2}]}'),
    wrap('return {data:[{__proto__:{}}]}'),
    wrap('return {data:[{}]}', 'Array(10001)', 'a'),
    wrap('return {data:[{}]}', 'Array(-1)', 'a'),
    wrap('return {data:[{}]}', 'Array(1.2)', 'a'),
    wrap('a[1]="bad";return {data:[{}]}', 'Array(1)', 'a'),
    wrap('a.__proto__={};return {data:[{}]}', '{}', 'a'),
    wrap('a.constructor={};return {data:[{}]}', '{}', 'a'),
    wrap('return {data:[{}]}', '1,2', 'a,a'),
    wrap('return {data:[{}]}', '1', 'a,b'),
    wrap('return {data:[{}]}') + 'run();',
    wrap('return {data:[{}]};run();'),
    wrap('return {data:[{} /* comment */]}'),
    wrap('return {data:[{x:1e999}]}'),
    wrap('return {data:[]}'),
    wrap('return {data:[{}]}', 'globalThis.token', 'a'),
    wrap('return {data:[' + '['.repeat(81) + '0' + ']'.repeat(81) + ']}'),
    'x'.repeat(2000001)
]
for (const payload of invalid) assert.throws(() => parse(payload))
for (const url of ['https://other.test/image/c11/1.jpg', 'https://hs1-p1.v3mh.com.evil.test/1.jpg', 'data:image/png;base64,x', 'http://hs1-p1.v3mh.com/1.jpg']) {
    assert.throws(() => source.imageUrl(url))
}
assert.throws(() => source.imageUrl('https://hs1-p1.v3mh.com/image/c12/1.jpg', '11'))
const free = {locked_code: 200, locked: false, is_free: true, need_vip: false, is_pay_comic: false, is_vip_exclusive: false}
assert.equal(source.readable(free), true)
for (const key of Object.keys(free)) {
    const missing = {...free}
    delete missing[key]
    assert.equal(source.readable(missing), false)
}
assert.equal(source.readable({...free, need_vip: true, locked: true}), false)
assert.throws(() => source.cards(new Array(1)))
console.log("Kuaikan literal decoder, limits, access and CDN checks OK")
