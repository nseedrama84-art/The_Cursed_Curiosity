(function (root) {
  var CC = root.CC = root.CC || {};
  var KEY = 'cursed-curiosity-save-v1';

  function num(v, min, max, fallback) {
    return typeof v === 'number' && isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;
  }

  CC.SaveSystem = {
    defaults: function () {
      var c = CC.CONFIG;
      return { x: c.spawn.x, y: c.spawn.y, health: c.stats.health, energy: c.stats.energy,
               items: {}, collected: [], flags: {} };
    },
    // Repairs damaged or old data instead of crashing on it.
    clean: function (d) {
      var c = CC.CONFIG, base = this.defaults();
      if (!d || typeof d !== 'object') return base;
      return {
        x: num(d.x, 0, c.world.width, base.x),
        y: num(d.y, 0, c.world.height, base.y),
        health: num(d.health, 0, 100, base.health),
        energy: num(d.energy, 0, 100, base.energy),
        items: d.items && typeof d.items === 'object' ? d.items : {},
        collected: Array.isArray(d.collected) ? d.collected : [],
        flags: d.flags && typeof d.flags === 'object' ? d.flags : {}
      };
    },
    load: function () {
      try {
        var raw = root.localStorage.getItem(KEY);
        return raw ? this.clean(JSON.parse(raw)) : null;
      } catch (e) { return null; }
    },
    save: function (state) {
      try { root.localStorage.setItem(KEY, JSON.stringify(state)); return true; }
      catch (e) { return false; }
    },
    clear: function () {
      try { root.localStorage.removeItem(KEY); } catch (e) { /* storage blocked */ }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
