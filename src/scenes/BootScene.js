(function () {
  var CC = window.CC;
  CC.BootScene = class extends Phaser.Scene {
    constructor() { super('Boot'); }
    preload() {
      var c = CC.CONFIG, failed = this.failed = [];
      this.load.on('progress', function (p) {
        CC.UI.$('loading').textContent = 'در حال بارگذاری… ' + Math.round(p * 100).toLocaleString('fa-IR') + '٪';
      });
      this.load.on('loaderror', function (file) { failed.push(file.key); });
      this.load.image(c.background.key, c.background.url);
      c.occluders.forEach(function (o) { this.load.image(o.key, 'assets/environment/' + o.key + '.png'); }, this);
      this.load.spritesheet(c.player.texture, 'assets/characters/player_placeholder.png',
        { frameWidth: c.player.frameWidth, frameHeight: c.player.frameHeight });
      this.load.image('glow', 'assets/effects/fire_glow.png');
    }
    create() {
      if (this.failed.length) {
        window.showError('این فایل‌ها بارگذاری نشدند: ' + this.failed.join('، '));
        return;
      }
      CC.Player.createAnimations(this);
      CC.UI.show('loading', false);
      this.scene.start('Menu');
    }
  };
})();
