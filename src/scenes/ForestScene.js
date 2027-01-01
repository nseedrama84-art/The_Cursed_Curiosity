(function () {
  var CC = window.CC;

  var TEXT = {
    campfire: 'کنار آتش نشستید. انرژی شما کامل شد.',
    pot: 'خوراک گرم بود. سلامت شما بیشتر شد.',
    ladder: 'نردبان محکم به نظر می‌رسد. راه بالا هنوز بسته است.',
    backpack: 'کولهٔ چرمی کهنه. صاحبش همین نزدیکی بوده است.',
    lantern: 'فانوس هنوز گرم است.',
    mushroom: 'یک قارچ جنگلی برداشتید.'
  };

  CC.ForestScene = class extends Phaser.Scene {
    constructor() { super('Forest'); }
    init(data) {
      this.state = CC.SaveSystem.clean(data && data.state);
      this.frozen = false;
      this.sinceSave = 0;
    }

    create() {
      var c = CC.CONFIG, self = this;
      this.physics.world.setBounds(0, 0, c.world.width, c.world.height);
      this.add.image(0, 0, c.background.key).setOrigin(0).setDepth(-10);
      c.occluders.forEach(function (o) {
        this.add.image(o.x, o.y, o.key).setOrigin(0).setDepth(o.baseY);
      }, this);

      var glow = this.add.image(800, 600, 'glow').setDepth(2000).setScale(1.7).setBlendMode(Phaser.BlendModes.ADD);
      this.tweens.add({ targets: glow, alpha: 0.65, scale: 1.55, duration: 700, yoyo: true, repeat: -1 });

      this.player = new CC.Player(this, this.state.x, this.state.y);

      var solids = c.colliders.map(function (r) {
        var zone = this.add.zone(r[0] + r[2] / 2, r[1] + r[3] / 2, r[2], r[3]);
        this.physics.add.existing(zone, true);
        return zone;
      }, this);
      this.physics.add.collider(this.player.sprite, solids);

      // add ?debug=1 to the address to see collision boxes
      if (/[?&]debug=1/.test(window.location.search)) {
        var g = this.add.graphics().setDepth(5000).lineStyle(2, 0xff00ff);
        c.colliders.forEach(function (r) { g.strokeRect(r[0], r[1], r[2], r[3]); });
        c.interactions.forEach(function (i) { g.strokeCircle(i.x, i.y, i.radius); });
      }

      this.interactions = new CC.InteractionSystem();
      this.markers = {};
      c.interactions.forEach(function (def) {
        if (def.item && self.state.collected.indexOf(def.id) !== -1) return;
        self.interactions.add(Object.assign({}, def, { action: function () { self.use(def); } }));
        if (def.item) {
          var m = self.add.image(def.x, def.y - 20, 'glow').setScale(0.25).setDepth(1999).setBlendMode(Phaser.BlendModes.ADD);
          self.tweens.add({ targets: m, scale: 0.4, duration: 900, yoyo: true, repeat: -1 });
          self.markers[def.id] = m;
        }
      });

      var cam = this.cameras.main;
      cam.setBounds(0, 0, c.world.width, c.world.height);
      cam.startFollow(this.player.sprite, false, 0.1, 0.1, 0, 60);
      this.fitCamera = function () {
        var w = self.scale.width, h = self.scale.height;
        cam.setZoom(Math.max(h / c.viewHeight, w / c.world.width, h / c.world.height));
      };
      this.fitCamera();
      this.scale.on('resize', this.fitCamera);

      this.bindUI();
      CC.UI.show('hud', true);
      CC.UI.stats(this.state.health, this.state.energy);
      this.save();

      this.events.once('shutdown', function () {
        self.scale.off('resize', self.fitCamera);
        window.removeEventListener('pagehide', self.onHide);
        document.removeEventListener('visibilitychange', self.onHide);
        CC.Controls.onAction = CC.Controls.onInventory = CC.Controls.onPause = null;
        CC.Controls.reset();
        ['hud', 'pause', 'inventory', 'toast'].forEach(function (id) { CC.UI.show(id, false); });
        CC.UI.prompt(null);
      });
    }

    bindUI() {
      var UI = CC.UI, self = this;
      CC.Controls.onAction = function () {
        if (self.frozen) return;
        var target = self.interactions.nearest(self.player.sprite.x, self.player.sprite.y);
        if (target) target.action();
      };
      CC.Controls.onPause = function () { self.panel(self.frozen ? null : 'pause'); };
      CC.Controls.onInventory = function () {
        UI.inventory(self.state.items);
        self.panel(self.frozen ? null : 'inventory');
      };
      UI.$('btn-pause').onclick = function () { self.panel('pause'); };
      UI.$('btn-inventory').onclick = function () { UI.inventory(self.state.items); self.panel('inventory'); };
      UI.$('btn-resume').onclick = UI.$('btn-close-inventory').onclick = function () { self.panel(null); };
      UI.$('btn-save').onclick = function () {
        UI.$('pause-note').textContent = self.save() ? 'ذخیره شد.' : 'ذخیره نشد. مرورگر اجازهٔ ذخیره نمی‌دهد.';
      };
      UI.$('btn-quit').onclick = function () {
        if (self.save()) { self.panel(null); self.scene.start('Menu'); }
        else UI.$('pause-note').textContent = 'ذخیره نشد. مرورگر اجازهٔ ذخیره نمی‌دهد.';
      };
      this.onHide = function () { self.save(); };
      window.addEventListener('pagehide', this.onHide);
      document.addEventListener('visibilitychange', this.onHide);
    }

    panel(name) {
      this.frozen = !!name;
      CC.UI.show('pause', name === 'pause');
      CC.UI.show('inventory', name === 'inventory');
      CC.UI.$('pause-note').textContent = '';
      CC.Controls.reset();
      if (name) { this.physics.pause(); this.player.sprite.anims.pause(); this.save(); }
      else { this.physics.resume(); this.player.sprite.anims.resume(); }
    }

    use(def) {
      var s = this.state;
      if (def.id === 'campfire') s.energy = 100;
      if (def.id === 'pot') s.health = Math.min(100, s.health + 20);
      if (def.item) {
        s.items[def.item] = (s.items[def.item] || 0) + 1;
        s.collected.push(def.id);
        this.interactions.remove(def.id);
        this.markers[def.id].destroy();
      }
      s.flags[def.id] = true;
      CC.UI.toast(TEXT[def.item || def.id]);
      CC.UI.stats(s.health, s.energy);
      this.save();
    }

    save() {
      if (this.player) {
        this.state.x = Math.round(this.player.sprite.x);
        this.state.y = Math.round(this.player.sprite.y);
      }
      return CC.SaveSystem.save(this.state);
    }

    update(time, delta) {
      if (this.frozen) return;
      var dt = Math.min(delta, 100) / 1000;
      var moving = this.player.update(CC.Controls.direction(), this.state.energy);
      if (moving) this.state.energy = Math.max(0, this.state.energy - CC.CONFIG.stats.drainPerSecond * dt);
      CC.UI.stats(this.state.health, this.state.energy);
      var near = this.interactions.nearest(this.player.sprite.x, this.player.sprite.y);
      CC.UI.prompt(near ? near.prompt : null);
      this.sinceSave += dt;
      if (this.sinceSave > 3) { this.sinceSave = 0; this.save(); }
    }
  };
})();
