// run: node tests/logic.test.js
const assert = require('assert');
const store = {};
global.localStorage = { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = v; }, removeItem: k => delete store[k] };
require('../src/config.js'); require('../src/systems/SaveSystem.js'); require('../src/systems/InteractionSystem.js');
const C = CC.CONFIG, S = CC.SaveSystem;

assert.strictEqual(S.load(), null);
const st = S.defaults(); st.x = 500; st.items.mushroom = 2;
assert(S.save(st)); assert.deepStrictEqual(S.load(), st);
store['cursed-curiosity-save-v1'] = '{broken'; assert.strictEqual(S.load(), null);
assert.strictEqual(S.clean({ health: 999, x: 'a' }).health, 100);

// Every interaction point must be reachable on foot from the spawn.
const { width: bw, height: bh } = C.player.body;
const free = (x, y) => x - bw / 2 >= 0 && x + bw / 2 <= C.world.width && y <= C.world.height &&
  !C.colliders.some(([cx, cy, w, h]) => x + bw / 2 > cx && x - bw / 2 < cx + w && y > cy && y - bh < cy + h);
assert(free(C.spawn.x, C.spawn.y), 'spawn blocked');
const STEP = 5, seen = new Set(), q = [[C.spawn.x, C.spawn.y]], pts = [];
while (q.length) {
  const [x, y] = q.pop(), k = x + ',' + y;
  if (seen.has(k) || !free(x, y)) continue;
  seen.add(k); pts.push([x, y]);
  q.push([x + STEP, y], [x - STEP, y], [x, y + STEP], [x, y - STEP]);
}
const sys = new CC.InteractionSystem(); C.interactions.forEach(i => sys.add(i));
for (const i of C.interactions)
  assert(pts.some(([x, y]) => sys.nearest(x, y)?.id === i.id), 'unreachable: ' + i.id);
console.log('logic tests passed; walkable cells:', pts.length);
