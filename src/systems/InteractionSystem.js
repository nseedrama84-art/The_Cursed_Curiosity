// Add NPCs, doors, shops or chests with add({id, x, y, radius, prompt, action}).
(function (root) {
  var CC = root.CC = root.CC || {};
  CC.InteractionSystem = function () { this.list = []; };
  CC.InteractionSystem.prototype.add = function (obj) { this.list.push(obj); return obj; };
  CC.InteractionSystem.prototype.remove = function (id) {
    this.list = this.list.filter(function (o) { return o.id !== id; });
  };
  CC.InteractionSystem.prototype.nearest = function (x, y) {
    var best = null, bestD = Infinity;
    this.list.forEach(function (o) {
      var d = Math.hypot(o.x - x, o.y - y);
      if (d <= o.radius && d < bestD) { best = o; bestD = d; }
    });
    return best;
  };
})(typeof window !== 'undefined' ? window : globalThis);
