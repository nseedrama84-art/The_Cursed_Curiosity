// To use final art: replace assets/characters/player_placeholder.png with a sheet of
// 6 columns (2 idle, 4 walk) x 4 rows (down, left, right, up) and set the frame size in config.js.
(function () {
  var CC = window.CC;
  var ROWS = ['down', 'left', 'right', 'up'];
  var COLS = 6;

  CC.Player = class {
    static createAnimations(scene) {
      ROWS.forEach(function (dir, row) {
        var first = row * COLS, key = CC.CONFIG.player.texture;
        [['idle-', 0, 1, 2], ['walk-', 2, 5, 8]].forEach(function (a) {
          if (scene.anims.exists(a[0] + dir)) return;
          scene.anims.create({
            key: a[0] + dir, frameRate: a[3], repeat: -1,
            frames: scene.anims.generateFrameNumbers(key, { start: first + a[1], end: first + a[2] })
          });
        });
      });
    }

    constructor(scene, x, y) {
      var c = CC.CONFIG.player;
      this.facing = 'down';
      this.sprite = scene.physics.add.sprite(x, y, c.texture).setOrigin(0.5, 1);
      this.sprite.body.setSize(c.body.width, c.body.height);
      this.sprite.body.setOffset((c.frameWidth - c.body.width) / 2, c.frameHeight - c.body.height);
      this.sprite.setCollideWorldBounds(true);
      this.sprite.play('idle-down');
    }

    update(dir, energy) {
      var c = CC.CONFIG.player;
      var speed = energy > 0 ? c.speed : c.tiredSpeed;
      var moving = !!(dir.x || dir.y);
      this.sprite.setVelocity(dir.x * speed, dir.y * speed);
      if (moving) {
        if (Math.abs(dir.x) > Math.abs(dir.y)) this.facing = dir.x > 0 ? 'right' : 'left';
        else this.facing = dir.y > 0 ? 'down' : 'up';
      }
      this.sprite.play((moving ? 'walk-' : 'idle-') + this.facing, true);
      this.sprite.setDepth(this.sprite.y); // feet position decides what is in front
      return moving;
    }
  };
})();
