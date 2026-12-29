// node docs/test.cjs [folder-with-ibt-files]
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8')
const [parser, ui] = Array.from(html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g), m => m[1])
new vm.Script(ui)
const parse = vm.runInNewContext(parser + ';parseIBT', {TextDecoder})
assert.throws(() => parse(new ArrayBuffer(16), 'invalid.ibt'), /inválida/)
const math = ui.slice(ui.indexOf('function sample('), ui.indexOf('function selectPair('))
const api = vm.runInNewContext('let pair;'+math+';({prepare, gap, set:p=>pair=p, findZone})')
const rows = Array.from({length:101}, (_, i) => [i/10,i,1,1,0,36])
const make = k => api.prepare({length:100,duration:10*k,rows:rows.map(r=>[r[0]*k,...r.slice(1)])},rows[0])
api.set([make(1),make(2)])
assert.equal(api.gap(50),5)
assert(Math.abs(api.findZone(100).loss-2.5)<1e-9)
if (process.argv[2]) {
 const folder = process.argv[2], unique = new Map()
 for (const file of fs.readdirSync(folder).filter(n=>/\.ibt$/i.test(n))) {
  const b=fs.readFileSync(path.join(folder,file))
  for (const lap of parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),file)) unique.set(lap.id,lap)
 }
 const laps=[...unique.values()]
 console.table(laps.map(({no,duration,variant,incident})=>({no,duration,variant,incident})))
 assert(laps.length>0)
 if (process.argv.includes('--winton')) {
  assert.equal(laps.length,14)
  assert.equal(laps.filter(l=>l.variant).length,1)
  const [a,b]=[13,17].map(n=>laps.find(l=>l.no===n))
  assert.equal(a.duration.toFixed(4),'43.0223')
  assert.equal(b.duration.toFixed(4),'44.9926')
  api.set([a,b].map(l=>api.prepare(l,a.rows[0])))
  assert(Math.abs(api.gap(380)-api.gap(200)-2.007)<.002)
 }
}
console.log('OK')
