(function () {
  var CC = window.CC;
  CC.MenuScene = class extends Phaser.Scene {
    constructor() { super('Menu'); }
    create() {
      var UI = CC.UI, self = this, saved = CC.SaveSystem.load();
      var bg = this.add.image(0, 0, 'bg').setOrigin(0.5);
      var fit = function () {
        var w = self.scale.width, h = self.scale.height;
        bg.setPosition(w / 2, h / 2).setScale(Math.max(w / bg.width, h / bg.height));
      };
      fit();
      this.scale.on('resize', fit);
      this.events.once('shutdown', function () { self.scale.off('resize', fit); UI.show('menu', false); });

      UI.show('menu', true);
      UI.show('btn-continue', !!saved);
      UI.$('btn-continue').onclick = function () { self.begin(saved); };
      UI.$('btn-new').onclick = function () {
        if (saved && !window.confirm('پیشرفت قبلی پاک شود؟')) return;
        CC.SaveSystem.clear();
        self.begin(CC.SaveSystem.defaults());
      };
    }
    begin(state) {
      // Optional on phones; ignored where the browser does not allow it.
      try {
        if (window.matchMedia('(pointer: coarse)').matches && document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen()
            .then(function () { return screen.orientation.lock('landscape'); })
            .catch(function () {});
        }
      } catch (e) { /* not supported */ }
      this.scene.start('Forest', { state: state });
    }
  };
})();
