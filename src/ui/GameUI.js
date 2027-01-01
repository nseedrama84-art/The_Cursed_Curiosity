(function () {
  var CC = window.CC;
  var $ = function (id) { return document.getElementById(id); };
  var fa = function (n) { return Math.round(n).toLocaleString('fa-IR'); };
  var toastTimer = null, last = {};

  CC.UI = {
    $: $,
    show: function (id, on) { $(id).hidden = !on; },
    stats: function (health, energy) {
      [['health', health], ['energy', energy]].forEach(function (p) {
        var v = Math.round(p[1]);
        if (last[p[0]] === v) return;
        last[p[0]] = v;
        $(p[0] + '-fill').style.width = v + '%';
        $(p[0] + '-num').textContent = fa(v);
      });
    },
    prompt: function (text) {
      if (last.prompt === text) return;
      last.prompt = text;
      $('prompt').hidden = !text;
      $('prompt').textContent = text || '';
      $('btn-action').disabled = !text;
    },
    toast: function (text) {
      $('toast').textContent = text;
      $('toast').hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { $('toast').hidden = true; }, 3200);
    },
    inventory: function (items) {
      var ul = $('items');
      ul.textContent = '';
      var keys = Object.keys(items).filter(function (k) { return items[k] > 0; });
      (keys.length ? keys : [null]).forEach(function (k) {
        var li = document.createElement('li');
        li.textContent = k ? (CC.CONFIG.itemNames[k] || k) + ' × ' + fa(items[k])
                           : 'کوله خالی است. قارچ‌ها را بچینید.';
        ul.appendChild(li);
      });
    }
  };
})();
