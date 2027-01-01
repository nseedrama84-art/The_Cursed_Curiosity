// All level data lives here. Coordinates are pixels on the A0 image (1672x941).
(function (root) {
  var CC = root.CC = root.CC || {};
  CC.CONFIG = {
    world: { width: 1672, height: 941 },
    viewHeight: 640,                 // smaller = closer camera
    spawn: { x: 820, y: 760 },
    player: {
      texture: 'player', frameWidth: 96, frameHeight: 150,
      speed: 230, tiredSpeed: 140,
      body: { width: 44, height: 22 } // collision box at the feet
    },
    stats: { health: 80, energy: 100, drainPerSecond: 0.8 },
    background: { key: 'bg', url: 'assets/backgrounds/campsite_a0.jpg' },
    // Temporary cut-outs from A0 so the player can walk behind them.
    occluders: [{"key": "occ_campfire", "x": 694, "y": 455, "baseY": 648},
      {"key": "occ_fence", "x": 1120, "y": 690, "baseY": 905},
      {"key": "occ_rock_front", "x": 315, "y": 763, "baseY": 905},
      {"key": "occ_rock_right", "x": 1532, "y": 800, "baseY": 915},
      {"key": "occ_rock_left", "x": 86, "y": 633, "baseY": 790},
      {"key": "occ_wheel", "x": 1448, "y": 568, "baseY": 690}],
    // [x, y, width, height]
    colliders: [
      [0, 0, 1672, 545],      // walls and far forest
      [955, 545, 135, 35],    // ladder
      [0, 545, 215, 75],      // left boulder
      [215, 545, 80, 40],     // stump
      [375, 560, 125, 55],    // bedroll
      [425, 545, 180, 50],    // crate and lantern
      [610, 545, 115, 35],    // backpack
      [0, 600, 340, 110],     // left rocks
      [0, 710, 385, 90],
      [0, 800, 320, 141],
      [320, 820, 270, 121],   // front rock
      [700, 592, 220, 60],    // campfire
      [1165, 545, 165, 55],   // right boulder
      [1340, 545, 160, 100],  // barrels
      [1450, 645, 222, 50],   // wheel
      [1500, 545, 172, 150],  // right trunk
      [1330, 755, 260, 35],   // fence, upper rail
      [1125, 860, 280, 45],   // fence, lower rail
      [1530, 815, 142, 126]   // front right rock
    ],
    interactions: [
      { id: 'campfire', x: 735, y: 672, radius: 85, prompt: 'استراحت کنار آتش' },
      { id: 'pot', x: 885, y: 672, radius: 85, prompt: 'خوردن از دیگ' },
      { id: 'ladder', x: 1022, y: 600, radius: 75, prompt: 'بررسی نردبان' },
      { id: 'backpack', x: 665, y: 602, radius: 60, prompt: 'بررسی کوله‌پشتی' },
      { id: 'lantern', x: 520, y: 622, radius: 70, prompt: 'بررسی فانوس' },
      { id: 'mushroom_left', x: 405, y: 662, radius: 70, prompt: 'چیدن قارچ', item: 'mushroom' },
      { id: 'mushroom_right', x: 1405, y: 670, radius: 75, prompt: 'چیدن قارچ', item: 'mushroom' }
    ],
    itemNames: { mushroom: 'قارچ جنگلی' }
  };
})(typeof window !== 'undefined' ? window : globalThis);
