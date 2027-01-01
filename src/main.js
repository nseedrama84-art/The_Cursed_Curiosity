(function () {
  var CC = window.CC;
  if (!window.Phaser) {
    window.showError('کتابخانهٔ Phaser بارگذاری نشد. اینترنت را بررسی و صفحه را دوباره باز کنید.');
    return;
  }
  CC.Controls.init();
  CC.game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game',
    backgroundColor: '#15110F',
    scale: { mode: Phaser.Scale.RESIZE, width: '100%', height: '100%' },
    physics: { default: 'arcade', arcade: { gravity: { x: 0, y: 0 }, debug: false } },
    scene: [CC.BootScene, CC.MenuScene, CC.ForestScene]
  });
})();
