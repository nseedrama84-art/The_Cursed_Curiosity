// Virtual joystick + keyboard. Read direction(); set onAction / onInventory / onPause.
(function () {
  var CC = window.CC;
  var $ = function (id) { return document.getElementById(id); };
  var stick = { x: 0, y: 0 }, keys = {}, pointer = null;
  var MAX = 44;

  function move(e) {
    var r = $('joystick').getBoundingClientRect();
    var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    var len = Math.hypot(dx, dy);
    if (len > MAX) { dx *= MAX / len; dy *= MAX / len; }
    $('knob').style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    var dead = Math.hypot(dx, dy) < 8;
    stick.x = dead ? 0 : dx / MAX;
    stick.y = dead ? 0 : dy / MAX;
  }

  var C = CC.Controls = {
    onAction: null, onInventory: null, onPause: null,
    reset: function () {
      pointer = null; keys = {}; stick.x = 0; stick.y = 0;
      $('knob').style.transform = '';
    },
    // Length is never above 1, so diagonals are not faster.
    direction: function () {
      var x = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0);
      var y = (keys.KeyS || keys.ArrowDown ? 1 : 0) - (keys.KeyW || keys.ArrowUp ? 1 : 0);
      if (!x && !y) { x = stick.x; y = stick.y; }
      var len = Math.hypot(x, y);
      return len > 1 ? { x: x / len, y: y / len } : { x: x, y: y };
    },
    init: function () {
      var joy = $('joystick');
      joy.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        pointer = e.pointerId;
        joy.setPointerCapture(pointer);
        move(e);
      });
      joy.addEventListener('pointermove', function (e) { if (e.pointerId === pointer) move(e); });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (name) {
        joy.addEventListener(name, function (e) { if (e.pointerId === pointer) C.reset(); });
      });
      // pointerdown lets the action button work while the other thumb holds the stick
      $('btn-action').addEventListener('pointerdown', function (e) {
        e.preventDefault();
        if (C.onAction) C.onAction();
      });
      $('btn-action').addEventListener('click', function (e) {
        if (e.detail === 0 && C.onAction) C.onAction(); // keyboard activation
      });
      window.addEventListener('keydown', function (e) {
        keys[e.code] = true;
        if (e.repeat) return;
        if ((e.code === 'KeyE' || e.code === 'Space') && C.onAction) { e.preventDefault(); C.onAction(); }
        if (e.code === 'KeyI' && C.onInventory) C.onInventory();
        if (e.code === 'Escape' && C.onPause) C.onPause();
      });
      window.addEventListener('keyup', function (e) { keys[e.code] = false; });
      window.addEventListener('blur', C.reset);
    }
  };
})();
