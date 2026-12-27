/* ==========================================================================
   damage-engine.js — Paired Matchup, Speed-Race Turn System & Direct vs
   Indirect (Neighbor Splash) Two-Way Combat Damage Engine for Pokémon Mezastar
   ========================================================================== */

// Move Category: "P" = Physical (ATK vs DEF), "S" = Special (SP.A vs SP.D), "Y" = Psystrike-like (SP.A vs DEF)
// wide: true = Canonical multi-target / spread moves that deal stronger indirect splash (62% vs 45%) to neighbors!
const MOVE_CATALOG = {
  "Absorb": { cat: "S", power: 40 },
  "Acid": { cat: "S", power: 40, wide: true },
  "Acrobatics": { cat: "P", power: 85 },
  "Aerial Ace": { cat: "P", power: 60 },
  "Aeroblast": { cat: "S", power: 100 },
  "Air Cutter": { cat: "S", power: 60, wide: true },
  "Air Slash": { cat: "S", power: 75 },
  "Ancient Power": { cat: "S", power: 60 },
  "Apple Acid": { cat: "S", power: 80 },
  "Aqua Jet": { cat: "P", power: 45 },
  "Arm Thrust": { cat: "P", power: 60 },
  "Assurance": { cat: "P", power: 65 },
  "Astonish": { cat: "P", power: 35 },
  "Astral Barrage": { cat: "S", power: 120, wide: true },
  "Aura Sphere": { cat: "S", power: 80 },
  "Aurora Beam": { cat: "S", power: 65 },
  "Avalanche": { cat: "P", power: 75 },
  "Behemoth Bash": { cat: "P", power: 100 },
  "Behemoth Blade": { cat: "P", power: 100 },
  "Bite": { cat: "P", power: 60 },
  "Bitter Malice": { cat: "S", power: 75 },
  "Blaze Kick": { cat: "P", power: 85 },
  "Blizzard": { cat: "S", power: 110, wide: true },
  "Branch Poke": { cat: "P", power: 40 },
  "Brave Bird": { cat: "P", power: 120 },
  "Breaking Swipe": { cat: "P", power: 60, wide: true },
  "Brick Break": { cat: "P", power: 75 },
  "Bubble": { cat: "S", power: 40, wide: true },
  "Bubble Beam": { cat: "S", power: 65 },
  "Bug Bite": { cat: "P", power: 60 },
  "Bug Buzz": { cat: "S", power: 90 },
  "Bulldoze": { cat: "P", power: 60, wide: true },
  "Bullet Seed": { cat: "P", power: 75 },
  "Charge Beam": { cat: "S", power: 50 },
  "Clear Smog": { cat: "S", power: 50 },
  "Close Combat": { cat: "P", power: 120 },
  "Collision Course": { cat: "P", power: 100 },
  "Confusion": { cat: "S", power: 50 },
  "Core Enforcer": { cat: "S", power: 100, wide: true },
  "Covet": { cat: "P", power: 60 },
  "Cross Chop": { cat: "P", power: 100 },
  "Cross Poison": { cat: "P", power: 70 },
  "Crunch": { cat: "P", power: 80 },
  "Dark Pulse": { cat: "S", power: 80 },
  "Dark Pulse (Tag)": { cat: "S", power: 80 },
  "Dazzling Gleam": { cat: "S", power: 80, wide: true },
  "Dig": { cat: "P", power: 80 },
  "Disarming Voice": { cat: "S", power: 45, wide: true },
  "Discharge": { cat: "S", power: 80, wide: true },
  "Dive": { cat: "P", power: 80 },
  "Double Kick": { cat: "P", power: 60 },
  "Draco Meteor": { cat: "S", power: 130 },
  "Dragon Ascent": { cat: "P", power: 120 },
  "Dragon Breath": { cat: "S", power: 60 },
  "Dragon Claw": { cat: "P", power: 80 },
  "Dragon Energy": { cat: "S", power: 135, wide: true },
  "Dragon Pulse": { cat: "S", power: 85 },
  "Dragon Rush": { cat: "P", power: 100 },
  "Dragon Tail": { cat: "P", power: 60 },
  "Draining Kiss": { cat: "S", power: 55 },
  "Drill Run": { cat: "P", power: 80 },
  "Drum Beating": { cat: "P", power: 80 },
  "Dual Chop": { cat: "P", power: 80 },
  "Dynamax Cannon": { cat: "S", power: 100 },
  "Earth Power": { cat: "S", power: 90 },
  "Earthquake": { cat: "P", power: 100, wide: true },
  "Electro Drift": { cat: "S", power: 100 },
  "Ember": { cat: "S", power: 40 },
  "Fake Out": { cat: "P", power: 40 },
  "Fire Blast": { cat: "S", power: 110 },
  "Fire Fang": { cat: "P", power: 65 },
  "Fire Punch": { cat: "P", power: 75 },
  "First Impression": { cat: "P", power: 90 },
  "Flame Charge": { cat: "P", power: 50 },
  "Flame Wheel": { cat: "P", power: 60 },
  "Flamethrower": { cat: "S", power: 90 },
  "Flare Blitz": { cat: "P", power: 120 },
  "Flash Cannon": { cat: "S", power: 80 },
  "Fly": { cat: "P", power: 90 },
  "Focus Blast": { cat: "S", power: 120 },
  "Freeze-Dry": { cat: "S", power: 70 },
  "Fusion Bolt": { cat: "P", power: 100 },
  "Fusion Flare": { cat: "S", power: 100 },
  "G-Max Terror": { cat: "S", power: 135, wide: true },
  "G-Max Volt Crash": { cat: "P", power: 135, wide: true },
  "G-Max Wildfire": { cat: "S", power: 135, wide: true },
  "Giga Drain": { cat: "S", power: 75 },
  "Giga Impact": { cat: "P", power: 150 },
  "Glacial Lance": { cat: "P", power: 120, wide: true },
  "Grass Pledge": { cat: "S", power: 80 },
  "Gust": { cat: "S", power: 40 },
  "Hammer Arm": { cat: "P", power: 100 },
  "Head Smash": { cat: "P", power: 150 },
  "Headbutt": { cat: "P", power: 70 },
  "Hex": { cat: "S", power: 65 },
  "Hidden Power": { cat: "S", power: 60 },
  "Hurricane": { cat: "S", power: 110 },
  "Hydro Pump": { cat: "S", power: 110 },
  "Ice Beam": { cat: "S", power: 90 },
  "Ice Fang": { cat: "P", power: 65 },
  "Ice Punch": { cat: "P", power: 75 },
  "Icicle Crash": { cat: "P", power: 85 },
  "Icicle Spear": { cat: "P", power: 75 },
  "Icy Wind": { cat: "S", power: 55, wide: true },
  "Incinerate": { cat: "S", power: 60, wide: true },
  "Iron Head": { cat: "P", power: 80 },
  "Iron Tail": { cat: "P", power: 100 },
  "Judgment": { cat: "S", power: 100 },
  "Land's Wrath": { cat: "P", power: 90, wide: true },
  "Lava Plume": { cat: "S", power: 80, wide: true },
  "Leaf Blade": { cat: "P", power: 90 },
  "Leaf Storm": { cat: "S", power: 130 },
  "Leaf Tornado": { cat: "S", power: 65 },
  "Leafage": { cat: "P", power: 40 },
  "Let's Snuggle Forever": { cat: "P", power: 105 },
  "Low Sweep": { cat: "P", power: 65 },
  "Luster Purge": { cat: "S", power: 95 },
  "Mach Punch": { cat: "P", power: 45 },
  "Magical Leaf": { cat: "S", power: 60 },
  "Mega Drain": { cat: "S", power: 50 },
  "Megahorn": { cat: "P", power: 120 },
  "Metal Claw": { cat: "P", power: 50 },
  "Meteor Assault": { cat: "P", power: 150 },
  "Meteor Mash": { cat: "P", power: 90 },
  "Mist Ball": { cat: "S", power: 95 },
  "Moonblast": { cat: "S", power: 95 },
  "Moongeist Beam": { cat: "S", power: 100 },
  "Mud Shot": { cat: "S", power: 55 },
  "Muddy Water": { cat: "S", power: 90, wide: true },
  "Needle Arm": { cat: "P", power: 60 },
  "Night Slash": { cat: "P", power: 70 },
  "Nuzzle": { cat: "P", power: 35 },
  "Oblivion Wing": { cat: "S", power: 80 },
  "Outrage": { cat: "P", power: 120 },
  "Overdrive": { cat: "S", power: 80, wide: true },
  "Payback": { cat: "P", power: 65 },
  "Peck": { cat: "P", power: 35 },
  "Plasma Fists": { cat: "P", power: 100 },
  "Play Rough": { cat: "P", power: 90 },
  "Pluck": { cat: "P", power: 60 },
  "Poison Jab": { cat: "P", power: 80 },
  "Poison Sting": { cat: "P", power: 35 },
  "Powder Snow": { cat: "S", power: 40, wide: true },
  "Power Whip": { cat: "P", power: 120 },
  "Psybeam": { cat: "S", power: 65 },
  "Psychic": { cat: "S", power: 90 },
  "Photon Geyser": { cat: "S", power: 100 },
  "Psycho Cut": { cat: "P", power: 70 },
  "Psyshock": { cat: "Y", power: 80 },
  "Psystrike": { cat: "Y", power: 100 },
  "Pursuit": { cat: "P", power: 45 },
  "Pyro Ball": { cat: "P", power: 120 },
  "Quick Attack": { cat: "P", power: 45 },
  "Razor Leaf": { cat: "P", power: 55, wide: true },
  "Razor Shell": { cat: "P", power: 75 },
  "Roar of Time": { cat: "S", power: 150 },
  "Rock Blast": { cat: "P", power: 75 },
  "Rock Slide": { cat: "P", power: 75, wide: true },
  "Rock Smash": { cat: "P", power: 45 },
  "Sacred Fire": { cat: "P", power: 100 },
  "Sacred Sword": { cat: "P", power: 90 },
  "Sand Tomb": { cat: "P", power: 45 },
  "Scald": { cat: "S", power: 80 },
  "Scale Shot": { cat: "P", power: 75 },
  "Scratch": { cat: "P", power: 40 },
  "Secret Sword": { cat: "Y", power: 85 },
  "Seed Bomb": { cat: "P", power: 80 },
  "Shadow Ball": { cat: "S", power: 80 },
  "Shadow Claw": { cat: "P", power: 70 },
  "Shadow Punch": { cat: "P", power: 60 },
  "Shadow Sneak": { cat: "P", power: 45 },
  "Shock Wave": { cat: "S", power: 60 },
  "Sludge": { cat: "S", power: 65 },
  "Sludge Wave": { cat: "S", power: 95, wide: true },
  "Smack Down": { cat: "P", power: 50 },
  "Snarl": { cat: "S", power: 55, wide: true },
  "Snipe Shot": { cat: "S", power: 80 },
  "Solar Beam": { cat: "S", power: 120 },
  "Spacial Rend": { cat: "S", power: 100 },
  "Spark": { cat: "P", power: 65 },
  "Spirit Break": { cat: "P", power: 75 },
  "Steel Wing": { cat: "P", power: 70 },
  "Stomping Tantrum": { cat: "P", power: 75 },
  "Stone Edge": { cat: "P", power: 100 },
  "Storm Throw": { cat: "P", power: 60 },
  "Strength": { cat: "P", power: 80 },
  "Struggle Bug": { cat: "S", power: 50, wide: true },
  "Submission": { cat: "P", power: 80 },
  "Sucker Punch": { cat: "P", power: 70 },
  "Sunsteel Strike": { cat: "P", power: 100 },
  "Superpower": { cat: "P", power: 120 },
  "Surging Strikes": { cat: "P", power: 75 },
  "Swift": { cat: "S", power: 60, wide: true },
  "Tackle": { cat: "P", power: 40 },
  "Throat Chop": { cat: "P", power: 80 },
  "Thunder": { cat: "S", power: 110 },
  "Thunder Cage": { cat: "S", power: 85 },
  "Thunder Punch": { cat: "P", power: 75 },
  "Thunder Shock": { cat: "S", power: 40 },
  "Thunderbolt": { cat: "S", power: 90 },
  "Thunderbolt (Tag)": { cat: "S", power: 90 },
  "Torch Song": { cat: "S", power: 80 },
  "Venoshock": { cat: "S", power: 65 },
  "Vine Whip": { cat: "P", power: 45 },
  "Volt Switch": { cat: "S", power: 70 },
  "Water Gun": { cat: "S", power: 40 },
  "Water Pulse": { cat: "S", power: 60 },
  "Water Shuriken": { cat: "S", power: 65 },
  "Waterfall": { cat: "P", power: 80 },
  "Wicked Blow": { cat: "P", power: 75 },
  "Wild Charge": { cat: "P", power: 90 },
  "Wing Attack": { cat: "P", power: 60 },
  "X-Scissor": { cat: "P", power: 80 },
  "Zap Cannon": { cat: "S", power: 120 },
  "Zen Headbutt": { cat: "P", power: 80 },
  "Origin Pulse": { cat: "S", power: 110, wide: true },
  "Precipice Blades": { cat: "P", power: 120, wide: true },
  "Glaive Rush": { cat: "P", power: 120 },
  "Dragon Darts": { cat: "P", power: 100, wide: true },
  "Extrasensory": { cat: "S", power: 80 },
  "Energy Ball": { cat: "S", power: 90 },
  "Drain Punch": { cat: "P", power: 75 },
  "Mystical Fire": { cat: "S", power: 75 },
  "Pound": { cat: "P", power: 40 },
  "Vital Throw": { cat: "P", power: 70 },
  "Oblivion Wing": { cat: "S", power: 80 }
};

const ROULETTE_FACTOR = {
  70: 1.12, // Ô Đỏ Cực Đại (70)
  50: 1.00, // Ô Cam Chuẩn (50)
  35: 0.82  // Ô Trắng / Quay Trượt (35)
};

function getEffectiveCombatStats(tag) {
  const s = (tag && tag.stats) ? tag.stats : {};
  if (s.hp !== null && s.hp !== undefined) {
    return {
      hp: s.hp,
      atk: s.atk || 85,
      def: s.def || 80,
      sp_atk: s.sp_atk || 85,
      sp_def: s.sp_def || 80,
      speed: s.speed || 85,
      poke_energy: s.poke_energy || 100,
      isEstimated: false
    };
  }
  const sameSpecies = TAGS.filter(x => x.national_dex === tag.national_dex && x.stats.hp !== null);
  if (sameSpecies.length) {
    sameSpecies.sort((a, b) => Math.abs((a.stars || 5) - 5) - Math.abs((b.stars || 5) - 5));
    const ref = sameSpecies[0].stats;
    return {
      hp: ref.hp,
      atk: ref.atk || 95,
      def: ref.def || 85,
      sp_atk: ref.sp_atk || 95,
      sp_def: ref.sp_def || 85,
      speed: ref.speed || 90,
      poke_energy: ref.poke_energy || 110,
      isEstimated: true
    };
  }
  const stars = tag.stars || 5;
  return {
    hp: stars >= 6 ? 170 : stars === 5 ? 132 : stars === 4 ? 105 : 82,
    atk: stars >= 6 ? 135 : stars === 5 ? 105 : stars === 4 ? 85 : 62,
    def: stars >= 6 ? 108 : stars === 5 ? 86 : stars === 4 ? 70 : 54,
    sp_atk: stars >= 6 ? 135 : stars === 5 ? 105 : stars === 4 ? 85 : 62,
    sp_def: stars >= 6 ? 108 : stars === 5 ? 86 : stars === 4 ? 70 : 54,
    speed: stars >= 6 ? 120 : stars === 5 ? 98 : stars === 4 ? 82 : 64,
    poke_energy: stars >= 6 ? 152 : stars === 5 ? 116 : stars === 4 ? 92 : 70,
    isEstimated: true
  };
}

// Canonical Move Accuracy overrides (default = 100%; "∞" = Sure-Hit / Never Misses)
const MOVE_ACCURACY_OVERRIDES = {
  "Aerial Ace": "∞",
  "Aura Sphere": "∞",
  "Clear Smog": "∞",
  "Disarming Voice": "∞",
  "G-Max Terror": "∞",
  "G-Max Volt Crash": "∞",
  "G-Max Wildfire": "∞",
  "Let's Snuggle Forever": "∞",
  "Magical Leaf": "∞",
  "Shadow Punch": "∞",
  "Shock Wave": "∞",
  "Swift": "∞",
  "Vital Throw": "∞",
  "Origin Pulse": 85,
  "Precipice Blades": 85,
  "Aeroblast": 95,
  "Air Cutter": 95,
  "Air Slash": 95,
  "Blaze Kick": 90,
  "Blizzard": 70,
  "Charge Beam": 90,
  "Cross Chop": 80,
  "Draco Meteor": 90,
  "Dragon Rush": 75,
  "Dragon Tail": 90,
  "Drill Run": 95,
  "Dual Chop": 90,
  "Fire Blast": 85,
  "Fire Fang": 95,
  "Fly": 95,
  "Focus Blast": 70,
  "Giga Impact": 90,
  "Hammer Arm": 90,
  "Head Smash": 80,
  "Hurricane": 70,
  "Hydro Pump": 80,
  "Ice Fang": 95,
  "Icicle Crash": 90,
  "Icy Wind": 95,
  "Iron Tail": 75,
  "Leaf Storm": 90,
  "Leaf Tornado": 90,
  "Megahorn": 85,
  "Metal Claw": 95,
  "Meteor Mash": 90,
  "Mud Shot": 95,
  "Muddy Water": 85,
  "Play Rough": 90,
  "Power Whip": 85,
  "Pyro Ball": 90,
  "Razor Leaf": 95,
  "Razor Shell": 95,
  "Roar of Time": 90,
  "Rock Blast": 90,
  "Rock Slide": 90,
  "Sacred Fire": 95,
  "Sand Tomb": 85,
  "Scale Shot": 90,
  "Snarl": 95,
  "Spacial Rend": 95,
  "Steel Wing": 90,
  "Stone Edge": 80,
  "Submission": 80,
  "Thunder": 70,
  "Thunder Cage": 90,
  "Zap Cannon": 50,
  "Zen Headbutt": 90
};

// Critical Hit Tiers:
// - Stage 3 (100% Guaranteed Crit ×1.5): Wicked Blow, Surging Strikes
// - Stage 1 (12.5% = 1/8 High Crit Ratio, 3× normal): Stone Edge, Leaf Blade, Night Slash, Psycho Cut, etc.
// - Stage 0 (4.17% = 1/24 Standard Crit Ratio)
const GUARANTEED_CRIT_MOVES = new Set(["Wicked Blow", "Surging Strikes"]);
const HIGH_CRIT_STAGE1_MOVES = new Set([
  "Aeroblast", "Air Cutter", "Blaze Kick", "Cross Chop", "Cross Poison",
  "Drill Run", "Leaf Blade", "Night Slash", "Psycho Cut", "Razor Leaf",
  "Shadow Claw", "Slash", "Snipe Shot", "Spacial Rend", "Stone Edge"
]);

// ============================================================================
// Z-MOVE CATALOG: Mezastar Left/Right Arcade Button Sequences + Z-Move Profiles
// Note: In Pokémon Mezastar, ONLY specific 5★ Star, 6★ Superstar/Legacy, and
// Promo/Special tags carry Z-Moves, and activating Z-Move Chance triggers a
// fixed 4-step Left (← Blue) / Right (→ Orange) button combo per Z-Move!
// ============================================================================
const ZMOVE_BY_TYPE = {
  Dark:     { type: "Dark",     name: "Black Hole Eclipse",     nameVi: "Hố Đen Nhật Thực",         crystal: "Darkinium Z",  powerRange: "100–200", buttons: ["L", "R", "L", "R"], inMezastar: true },
  Electric: { type: "Electric", name: "Gigavolt Havoc",         nameVi: "Sấm Sét Vạn Vôn",          crystal: "Electrium Z",  powerRange: "100–200", buttons: ["R", "L", "R", "L"], inMezastar: true },
  Fighting: { type: "Fighting", name: "All-Out Pummeling",      nameVi: "Liên Hoàn Quyền Toàn Lực", crystal: "Fightinium Z", powerRange: "100–200", buttons: ["R", "L", "R", "L"], inMezastar: true },
  Fire:     { type: "Fire",     name: "Inferno Overdrive",      nameVi: "Hỏa Ngục Bùng Nổ",         crystal: "Firium Z",     powerRange: "100–200", buttons: ["L", "L", "R", "L"], inMezastar: true },
  Ghost:    { type: "Ghost",    name: "Never-Ending Nightmare", nameVi: "Ác Mộng Bất Tận",          crystal: "Ghostium Z",   powerRange: "100–200", buttons: ["L", "L", "R", "L"], inMezastar: true },
  Ground:   { type: "Ground",   name: "Tectonic Rage",          nameVi: "Địa Chấn Long Trời",       crystal: "Groundium Z",  powerRange: "100–200", buttons: ["R", "L", "L", "R"], inMezastar: true },
  Ice:      { type: "Ice",      name: "Subzero Slammer",        nameVi: "Băng Vĩnh Cửu Tuyệt Đối",  crystal: "Icium Z",      powerRange: "100–200", buttons: ["L", "R", "L", "L"], inMezastar: true },
  Steel:    { type: "Steel",    name: "Corkscrew Crash",        nameVi: "Mũi Khoan Thép Xoáy",      crystal: "Steelium Z",   powerRange: "100–200", buttons: ["L", "R", "R", "L"], inMezastar: true },
  Water:    { type: "Water",    name: "Hydro Vortex",           nameVi: "Xoáy Nước Đại Dương",      crystal: "Waterium Z",   powerRange: "100–200", buttons: ["R", "R", "R", "L"], inMezastar: true },
  Grass:    { type: "Grass",    name: "Bloom Doom",             nameVi: "Hoa Khai Diệt Thế",        crystal: "Grassium Z",   powerRange: "100–200", buttons: ["R", "L", "R", "R"], inMezastar: true },
  Dragon:   { type: "Dragon",   name: "Devastating Drake",      nameVi: "Long Hồn Hủy Diệt",        crystal: "Dragonium Z",  powerRange: "100–200", buttons: ["L", "R", "L", "L"], inMezastar: true },
  Flying:   { type: "Flying",   name: "Supersonic Skystrike",   nameVi: "Không Kích Siêu Thanh",    crystal: "Flyinium Z",   powerRange: "100–200", buttons: ["L", "L", "L", "R"], inMezastar: true },
  Psychic:  { type: "Psychic",  name: "Shattered Psyche",       nameVi: "Tâm Linh Không Gian Vỡ",   crystal: "Psychium Z",   powerRange: "100–200", buttons: ["R", "L", "L", "R"], inMezastar: true },
  Fairy:    { type: "Fairy",    name: "Twinkle Tackle",         nameVi: "Ánh Sao Tiên Kích",        crystal: "Fairium Z",    powerRange: "100–200", buttons: ["L", "R", "R", "R"], inMezastar: true },
  Rock:     { type: "Rock",     name: "Continental Crush",      nameVi: "Lục Địa Nghiền Nát",       crystal: "Rockium Z",    powerRange: "100–200", buttons: ["R", "R", "L", "R"], inMezastar: true },
  Normal:   { type: "Normal",   name: "Breakneck Blitz",        nameVi: "Đòn Tốc Kích Hủy Diệt",    crystal: "Normalium Z",  powerRange: "100–200", buttons: null, inMezastar: false },
  Bug:      { type: "Bug",      name: "Savage Spin-Out",        nameVi: "Tơ Thép Trói Buộc",        crystal: "Buginium Z",   powerRange: "100–200", buttons: null, inMezastar: false },
  Poison:   { type: "Poison",   name: "Acid Downpour",          nameVi: "Mưa Độc Thủy Triều",       crystal: "Poisonium Z",  powerRange: "100–200", buttons: null, inMezastar: false }
};

const ZMOVE_TYPE_BY_LOWER_NAME = Object.fromEntries(
  Object.values(ZMOVE_BY_TYPE).map(z => [z.name.toLowerCase(), z])
);

const EXCLUSIVE_ZMOVES = {
  "let's snuggle forever": {
    name: "Let's Snuggle Forever",
    nameVi: "Cái Ôm Vĩnh Cửu (Độc quyền Mimikyu)",
    type: "Fairy",
    crystal: "Mimikium Z",
    owner: "Mimikyu",
    baseMove: "Play Rough",
    cat: "P",
    zPower: 190,
    buttons: ["L", "R", "R", "R"],
    effectVi: "Tuyệt kỹ Z độc quyền của Mimikyu — Bấm phím Trái → Phải → Phải → Phải (chuẩn hệ Tiên), Tất trúng ∞ và quét 90% sát thương lan toàn sân."
  },
  "splintered stormshards": {
    name: "Splintered Stormshards",
    nameVi: "Bão Đá Xé Toạc (Độc quyền Lycanroc)",
    type: "Rock",
    crystal: "Lycanium Z",
    owner: "Lycanroc",
    baseMove: "Stone Edge",
    cat: "P",
    zPower: 190,
    buttons: ["R", "R", "L", "R"],
    effectVi: "Tuyệt kỹ Z độc quyền của Lycanroc — Bấm phím Phải → Phải → Trái → Phải (chuẩn hệ Đá), xóa hiệu ứng địa hình (Terrain), Tất trúng ∞ và quét 90% lan toàn sân."
  },
  "10,000,000 volt thunderbolt": {
    name: "10,000,000 Volt Thunderbolt",
    nameVi: "Sấm Sét Mười Triệu Vôn (Pikachu Mũ Ash)",
    type: "Electric",
    crystal: "Pikashunium Z",
    owner: "Pikachu (Cap)",
    baseMove: "Thunderbolt",
    cat: "S",
    zPower: 195,
    buttons: ["R", "R", "L", "L"],
    effectVi: "Tuyệt kỹ Z độc quyền của Pikachu đội mũ — Bấm phím Phải → Phải → Trái → Trái, tỷ lệ chí mạng cực cao, Tất trúng ∞ và quét 90% lan toàn sân."
  },
  "light that burns the sky": {
    name: "Light That Burns the Sky",
    nameVi: "Ánh Sáng Thiêu Rụi Bầu Trời (Ultra Burst Necrozma)",
    type: "Psychic",
    crystal: "Ultranecrozium Z",
    owner: "Ultra Necrozma",
    baseMove: "Photon Geyser",
    cat: "S",
    zPower: 200,
    buttons: ["R", "L", "L", "R"],
    effectVi: "Tuyệt kỹ Z-Move sau khi Ultra Burst của Necrozma — Bấm phím Phải → Trái → Trái → Phải (hệ Tâm Linh), Tất trúng ∞ và quét 90% sát thương lan toàn sân."
  }
};

function renderZMoveButtonsHtml(buttons, size = "md") {
  const en = typeof isEn === "function" && isEn();
  if (!buttons || !buttons.length) {
    return `<span style="font-size:0.72rem; color:var(--muted); font-style:italic;">${en ? "No Z-Move tag in Mezastar" : "Không có thẻ Z-Move trong Mezastar"}</span>`;
  }
  const titleVi = (en ? "Arcade button order: " : "Thứ tự bấm nút trên máy thùng: ") + buttons.map((b, i) => `${i + 1}.${b === "L" ? (en ? "Left (←)" : "Trái (←)") : (en ? "Right (→)" : "Phải (→)")}`).join("  ");
  if (size === "lg") {
    return `
      <div class="zbtn-seq zbtn-lg" title="${titleVi}">
        ${buttons.map((b, idx) => `
          <div class="zbtn-step ${b === 'L' ? 'zbtn-left' : 'zbtn-right'}">
            <span class="zbtn-step-num">${en ? `Step ${idx + 1}` : `Nhịp ${idx + 1}`}</span>
            <span class="zbtn-arrow">${b === "L" ? "←" : "→"}</span>
            <span class="zbtn-dir-lbl">${b === "L" ? (en ? "LEFT" : "TRÁI") : (en ? "RIGHT" : "PHẢI")}</span>
          </div>
        `).join("")}
      </div>
    `;
  }
  return `
    <span class="zbtn-seq ${size === 'sm' ? 'zbtn-sm' : 'zbtn-md'}" title="${titleVi}">
      ${buttons.map(b => `<span class="zbtn-box ${b === 'L' ? 'zbtn-left' : 'zbtn-right'}">${b === "L" ? "←" : "→"}</span>`).join("")}
    </span>
  `;
}

function calcCanonicalZPower(basePower) {
  const bp = Number(basePower) || 80;
  if (bp <= 55) return 100;
  if (bp <= 65) return 120;
  if (bp <= 75) return 140;
  if (bp <= 85) return 160;
  if (bp <= 95) return 175;
  if (bp <= 100) return 180;
  if (bp <= 110) return 185;
  if (bp <= 125) return 190;
  if (bp <= 130) return 195;
  return 200;
}

function getTagZMoveProfile(tag) {
  if (!tag) return null;
  // In Pokémon Mezastar, 2★–4★ Regular tags never have Z-Move; only specific 5★, 6★, Legacy & Promo tags do!
  if (tag.stars && tag.stars <= 4) return null;
  const mech = parseSpecialMechanic(tag);
  if (!mech.hasZMove) return null;

  const rawMech = String(tag.special_mechanic || "");
  const parenMatch = rawMech.match(/z-move\s*\(([^)]+)\)/i);
  const explicitName = parenMatch ? parenMatch[1].trim() : "";
  const explicitLow = explicitName.toLowerCase();

  const effStats = getEffectiveCombatStats(tag);
  const sig = explicitLow && EXCLUSIVE_ZMOVES[explicitLow] ? EXCLUSIVE_ZMOVES[explicitLow] : null;
  const genericByExplicit = (!sig && explicitLow && ZMOVE_TYPE_BY_LOWER_NAME[explicitLow])
    ? ZMOVE_TYPE_BY_LOWER_NAME[explicitLow]
    : null;

  const fallbackType = tag.move_type || (tag.types && tag.types[0]) || "Normal";
  const genericEntry = genericByExplicit || ZMOVE_BY_TYPE[fallbackType] || ZMOVE_BY_TYPE.Normal;

  const zType = sig ? sig.type : genericEntry.type;
  const zName = sig ? sig.name : (explicitName || genericEntry.name);
  const zNameVi = sig ? sig.nameVi : genericEntry.nameVi;
  const crystal = sig ? sig.crystal : genericEntry.crystal;
  const buttons = sig ? sig.buttons : genericEntry.buttons;

  const baseMoveName = tag.move_name || (sig ? sig.baseMove : "Chiêu cơ bản");
  const baseMeta = getMoveMeta(baseMoveName, effStats, tag.stars);
  const basePower = baseMeta.power;
  const cat = sig ? sig.cat : baseMeta.cat;
  const canonicalZPower = sig ? sig.zPower : calcCanonicalZPower(basePower);
  const mezastarZPower = Math.round(Math.max(sig ? sig.zPower * 1.1 : basePower * 1.68, 205));

  return {
    zName,
    zNameVi,
    zType,
    crystal,
    buttons,
    buttonsTextVi: buttons ? buttons.map(b => b === "L" ? "← Trái" : "→ Phải").join(" • ") : "",
    isSignature: Boolean(sig),
    signatureOwner: sig ? sig.owner : null,
    specialEffectVi: sig ? sig.effectVi : "Kế thừa phân loại Vật lý / Đặc biệt từ chiêu gốc, nâng thành Tất trúng ∞ (100%), xuyên giảm khiên phòng ngự và đánh lan 90% toàn sân.",
    baseMoveName,
    basePower,
    cat,
    catVi: getMoveCategoryLabelVi(cat),
    canonicalZPower,
    mezastarZPower,
    aoeSplashPct: 90
  };
}

const MAX_MOVE_BY_TYPE = {
  Normal:   "Max Strike",
  Fire:     "Max Flare",
  Water:    "Max Geyser",
  Electric: "Max Lightning",
  Grass:    "Max Overgrowth",
  Ice:      "Max Hailstorm",
  Fighting: "Max Knuckle",
  Poison:   "Max Ooze",
  Ground:   "Max Quake",
  Flying:   "Max Airstream",
  Psychic:  "Max Mindstorm",
  Bug:      "Max Flutterby",
  Rock:     "Max Rockfall",
  Ghost:    "Max Phantasm",
  Dragon:   "Max Wyrmwind",
  Dark:     "Max Darkness",
  Steel:    "Max Steelspike",
  Fairy:    "Max Starfall"
};

const GMAX_MOVE_BY_SPECIES = {
  Venusaur:    { name: "G-Max Vine Lash",   type: "Grass" },
  Charizard:   { name: "G-Max Wildfire",    type: "Fire" },
  Blastoise:   { name: "G-Max Cannonade",   type: "Water" },
  Pikachu:     { name: "G-Max Volt Crash",  type: "Electric" },
  Gengar:      { name: "G-Max Terror",      type: "Ghost" },
  Lapras:      { name: "G-Max Resonance",   type: "Ice" },
  Snorlax:     { name: "G-Max Replenish",   type: "Normal" },
  Machamp:     { name: "G-Max Chi Strike",  type: "Fighting" },
  Corviknight: { name: "G-Max Wind Rage",   type: "Flying" },
  Drednaw:     { name: "G-Max Stonesurge",  type: "Water" },
  Coalossal:   { name: "G-Max Volcalith",   type: "Rock" },
  Flapple:     { name: "G-Max Tartness",    type: "Grass" },
  Appletun:    { name: "G-Max Sweetness",   type: "Grass" },
  Toxtricity:  { name: "G-Max Stun Shock",  type: "Electric" },
  Hatterene:   { name: "G-Max Smite",       type: "Fairy" },
  Grimmsnarl:  { name: "G-Max Snooze",      type: "Dark" },
  Alcremie:    { name: "G-Max Finale",      type: "Fairy" },
  Duraludon:   { name: "G-Max Depletion",   type: "Dragon" },
  Rillaboom:   { name: "G-Max Drum Solo",   type: "Grass" },
  Cinderace:   { name: "G-Max Fireball",    type: "Fire" },
  Inteleon:    { name: "G-Max Hydrosnipe",  type: "Water" }
};

function getTagSpecialSkillInfo(tag) {
  if (!tag) return null;
  const z = getTagZMoveProfile(tag);
  if (z) {
    const isUltraBurst = /ultra\s*burst/i.test(String(tag.special_mechanic || ""));
    return {
      mechanic: isUltraBurst ? "Ultra Burst + Z-Move" : "Z-Move",
      specialName: z.zName,
      specialType: z.zType,
      label: isUltraBurst ? `Ultra Burst → Z-Move (${z.zName})` : `Z-Move (${z.zName})`
    };
  }
  const mech = parseSpecialMechanic(tag);
  const rawBase = String(tag.special_mechanic || "").split("|")[0].trim();

  if (mech.isGigantamax) {
    const paren = rawBase.match(/\((G-Max [^)]+)\)/i);
    const moveIsGmax = /^G-Max /i.test(String(tag.move_name || ""));
    const speciesGmax = GMAX_MOVE_BY_SPECIES[tag.name];
    const gmaxName = paren ? paren[1].trim()
      : (moveIsGmax ? tag.move_name
      : (speciesGmax ? speciesGmax.name : (MAX_MOVE_BY_TYPE[tag.move_type] || "G-Max Move")));
    const gmaxType = tag.move_type || (speciesGmax ? speciesGmax.type : (tag.types && tag.types[0]) || null);
    return {
      mechanic: "Gigantamax",
      specialName: gmaxName,
      specialType: gmaxType,
      label: `Gigantamax (${gmaxName})`
    };
  }

  if (mech.hasDynamax) {
    const paren = rawBase.match(/\((Max [^)]+)\)/i);
    const mvType = tag.move_type || (tag.types && tag.types[0]) || "Normal";
    const maxName = paren ? paren[1].trim() : (MAX_MOVE_BY_TYPE[mvType] || "Max Move");
    return {
      mechanic: "Dynamax",
      specialName: maxName,
      specialType: mvType,
      label: `Dynamax (${maxName})`
    };
  }

  if (mech.hasDoubleMove) {
    return {
      mechanic: "Double Move",
      specialName: mech.secondaryMoveName || "",
      specialType: mech.secondaryMoveType || null,
      label: mech.secondaryMoveName
        ? `Double Move (+ ${mech.secondaryMoveName}${mech.secondaryMoveType ? ` [${mech.secondaryMoveType}]` : ""})`
        : rawBase
    };
  }

  if (mech.hasTagMove) {
    const partnerMatch = rawBase.match(/w\/\s*([^-–)]+)/i) || rawBase.match(/Tag Attack(?: Chance)?\s*\(([^)]+)\)/i);
    const partner = partnerMatch ? partnerMatch[1].trim() : "";
    const secName = mech.secondaryMoveName || "";
    return {
      mechanic: "Tag Move",
      specialName: secName,
      specialType: mech.secondaryMoveType || null,
      partner,
      label: partner && secName
        ? `Tag Move (w/ ${partner} - ${secName})`
        : (secName ? `Tag Attack (+ ${secName})` : rawBase)
    };
  }

  if (mech.hasPrimal) {
    return {
      mechanic: "Primal Reversion",
      specialName: tag.move_name || "Primal Move",
      specialType: tag.move_type || null,
      label: `Primal Reversion (${tag.move_name || "Primal"})`
    };
  }

  if (mech.hasMega) {
    const paren = rawBase.match(/\((Mega [^)]+)\)/i);
    const formMega = (tag.form && /mega /i.test(tag.form)) ? tag.form.match(/(Mega [^)]+)/i)?.[1] : "";
    const megaForm = paren ? paren[1].trim() : (formMega || `Mega ${tag.name}`);
    return {
      mechanic: "Mega Evolution",
      specialName: tag.move_name ? `${megaForm} • ${tag.move_name}` : megaForm,
      specialType: tag.move_type || null,
      label: `Mega Evolution (${megaForm})`
    };
  }

  if (mech.hasChain) {
    return {
      mechanic: "Chain Attack",
      specialName: tag.move_name || "Chain Attack",
      specialType: tag.move_type || null,
      label: rawBase || "Chain Attack"
    };
  }

  if (mech.hasMiracleFirst) {
    return {
      mechanic: "Miracle Go First",
      specialName: "Miracle Go First Chance!",
      specialType: tag.move_type || null,
      label: "Miracle Go First Chance!"
    };
  }

  return null;
}

function getSpecialSkillCombatProfile(tag) {
  if (!tag) return null;
  const spInfo = getTagSpecialSkillInfo(tag);
  if (!spInfo) return null;
  const en = typeof isEn === "function" && isEn();
  const baseSp = getMoveSkillProfile(tag.move_name, tag);
  const mech = parseSpecialMechanic(tag);

  if (mech.hasZMove) {
    const z = getTagZMoveProfile(tag);
    if (!z) return null;
    const zPow = z.mezastarZPower || Math.round(Math.max(baseSp.power * 1.68, 205));
    const isHighCritZ = z.zName.toLowerCase().includes("10,000,000");
    return {
      mechanic: spInfo.mechanic,
      name: z.zName,
      type: z.zType,
      power: zPow,
      accShort: en ? "∞ Sure-Hit" : "∞ Tất trúng",
      accFull: en ? "∞ (100% Sure-Hit)" : "∞ (Tất trúng 100%)",
      critPct: isHighCritZ ? "50%" : "4.2%",
      critShort: isHighCritZ ? (en ? "50% (Very High)" : "50% (Rất cao)") : "4.2%",
      splashPct: 90
    };
  }

  if (mech.isGigantamax) {
    const gPow = Math.round(Math.max(baseSp.power * 1.52, 180));
    return {
      mechanic: "Gigantamax",
      name: spInfo.specialName,
      type: spInfo.specialType,
      power: gPow,
      accShort: en ? "∞ Sure-Hit" : "∞ Tất trúng",
      accFull: en ? "∞ (100% Sure-Hit while G-Max)" : "∞ (Tất trúng 100% khi G-Max)",
      critPct: "4.2%",
      critShort: "4.2%",
      splashPct: 82
    };
  }

  if (mech.hasDynamax) {
    const dPow = Math.round(Math.max(baseSp.power * 1.38, 160));
    return {
      mechanic: "Dynamax",
      name: spInfo.specialName,
      type: spInfo.specialType,
      power: dPow,
      accShort: en ? "∞ Sure-Hit" : "∞ Tất trúng",
      accFull: en ? "∞ (100% Sure-Hit while Dynamax)" : "∞ (Tất trúng 100% khi Dynamax)",
      critPct: "4.2%",
      critShort: "4.2%",
      splashPct: 75
    };
  }

  if (mech.hasDoubleMove || mech.hasTagMove) {
    if (!mech.secondaryMoveName) return null;
    const secSp = getMoveSkillProfile(mech.secondaryMoveName, tag);
    return {
      mechanic: mech.hasDoubleMove ? "Double Move" : "Tag Move",
      name: mech.secondaryMoveName,
      type: mech.secondaryMoveType || tag.move_type,
      power: secSp.power,
      accShort: secSp.accShort,
      accFull: secSp.accText,
      critPct: secSp.critPct,
      critShort: secSp.critShortVi,
      splashPct: secSp.splashPct
    };
  }

  if (mech.hasPrimal || mech.hasMega) {
    const mult = mech.hasPrimal ? 1.25 : 1.22;
    return {
      mechanic: spInfo.mechanic,
      name: spInfo.specialName,
      type: spInfo.specialType,
      power: Math.round(baseSp.power * mult),
      accShort: baseSp.accShort,
      accFull: baseSp.accText,
      critPct: baseSp.critPct,
      critShort: baseSp.critShortVi,
      splashPct: baseSp.splashPct
    };
  }

  return null;
}

function renderSpecialSkillMetaLine(tag) {
  const sp = getSpecialSkillCombatProfile(tag);
  if (!sp) return "";
  const en = typeof isEn === "function" && isEn();
  const accColor = sp.accShort.includes("∞") ? "var(--green)" : "var(--text)";
  const critColor = sp.critPct === "50%" || sp.critPct === "100%" ? "#f43f5e" : (sp.critPct === "12.5%" ? "var(--gold)" : "var(--muted)");
  return `
    <div style="font-size:0.69rem; color:var(--muted); margin-top:2px; display:flex; gap:5px; flex-wrap:wrap; align-items:center;">
      <span>⚡${sp.power}</span>
      <span>• <span style="color:${accColor}; font-weight:700;">🎯${sp.accShort}</span></span>
      <span>• <span style="color:${critColor}; font-weight:600;">💥${sp.critShort}</span></span>
      <span>• 🌊${en ? "Splash" : "Lan"} ${sp.splashPct}%</span>
    </div>
  `;
}

function renderCompactZMoveStrip(tag, compactMode = false) {
  const z = getTagZMoveProfile(tag);
  if (!z) return "";
  if (compactMode) {
    return `
      <div class="zmove-mini-strip">
        <span>💎 <strong>${z.zName}</strong></span>
        ${miniTypeBadge(z.zType)}
        ${renderZMoveButtonsHtml(z.buttons, "sm")}
      </div>
    `;
  }
  return `
    <div class="zmove-card-strip" style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
      <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
        <strong>💎 Z-Move: ${z.zName}</strong>
        ${miniTypeBadge(z.zType)}
      </div>
      ${renderZMoveButtonsHtml(z.buttons, "sm")}
    </div>
  `;
}

function getMoveSkillProfile(moveName, tag = null) {
  const effStats = tag ? getEffectiveCombatStats(tag) : { atk: 90, sp_atk: 90 };
  const stars = tag ? tag.stars : 5;
  const meta = getMoveMeta(moveName, effStats, stars);
  const mech = tag ? parseSpecialMechanic(tag) : null;
  const hasSureHitGimmick = !!(mech && (mech.hasZMove || mech.hasDynamax || mech.isGigantamax));

  const en = typeof isEn === "function" && isEn();
  const rawAcc = (moveName && MOVE_ACCURACY_OVERRIDES[moveName] !== undefined)
    ? MOVE_ACCURACY_OVERRIDES[moveName]
    : 100;
  const accText = rawAcc === "∞" ? (en ? "∞ (Sure-Hit)" : "∞ (Tất trúng)") : `${rawAcc}%`;

  let mezastarHitText = "~98–100%";
  if (rawAcc === "∞") {
    mezastarHitText = "100% (Tất trúng tuyệt đối)";
  } else if (hasSureHitGimmick) {
    mezastarHitText = "100% khi bật Z-Move/Dynamax (~" + (rawAcc >= 95 ? "98%" : rawAcc >= 85 ? "93%" : "88%") + " ở đòn thường)";
  } else if (rawAcc >= 95) {
    mezastarHitText = "~96–99% (Chỉ hụt khi Tired / trượt Roulette 10)";
  } else if (rawAcc >= 85) {
    mezastarHitText = "~92–95% trên máy thùng";
  } else if (rawAcc >= 70) {
    mezastarHitText = "~85–90% trên máy thùng (Rủi ro hụt cao hơn nếu trượt Roulette)";
  } else {
    mezastarHitText = "~75–80% trên máy thùng";
  }

  let critStage = 0;
  let critPct = "4.2%";
  let critFraction = "1/24";
  let critShortVi = "4.2%";
  let critDetailVi = "4.17% (1/24 • Chuẩn — Nhân ×1.5 sát thương khi nổ Crit)";
  if (moveName && GUARANTEED_CRIT_MOVES.has(moveName)) {
    critStage = 3;
    critPct = "100%";
    critFraction = "1/1";
    critShortVi = en ? "100% (Always Crit!)" : "100% (Luôn Crit!)";
    critDetailVi = "100% (Luôn nổ Chí mạng ×1.5 & xuyên tăng giáp!)";
  } else if (moveName && HIGH_CRIT_STAGE1_MOVES.has(moveName)) {
    critStage = 1;
    critPct = "12.5%";
    critFraction = "1/8";
    critShortVi = en ? "12.5% (High)" : "12.5% (Cao)";
    critDetailVi = "12.5% (1/8 • Bậc Cao gấp 3 lần chuẩn — Nhân ×1.5 khi nổ Crit)";
  }

  const splashPct = mech?.hasZMove ? 90 : mech?.isGigantamax ? 82 : mech?.hasDynamax ? 75 : (meta.wide || mech?.hasChain) ? 65 : 48;

  return {
    moveName: moveName || "—",
    cat: meta.cat,
    catVi: getMoveCategoryLabelVi(meta.cat),
    power: meta.power,
    isWide: !!meta.wide,
    splashPct,
    rawAcc,
    accShort: rawAcc === "∞" ? (en ? "∞ Sure-Hit" : "∞ Tất trúng") : `${rawAcc}%`,
    accText,
    mezastarHitText,
    critStage,
    critPct,
    critFraction,
    critShortVi,
    critDetailVi
  };
}

function renderSkillCompactMetaLine(moveName, tag = null) {
  if (!moveName) return "";
  const en = typeof isEn === "function" && isEn();
  const p = getMoveSkillProfile(moveName, tag);
  const accColor = p.rawAcc === "∞" ? "var(--green)" : (typeof p.rawAcc === "number" && p.rawAcc <= 80 ? "#f59e0b" : "var(--text)");
  const critColor = p.critStage >= 3 ? "#f43f5e" : (p.critStage >= 1 ? "var(--gold)" : "var(--muted)");
  return `
    <div style="font-size:0.71rem; color:var(--muted); margin-top:2px; display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
      <span>⚡ ${en ? "Power" : "Uy lực"}: <strong style="color:var(--text);">${p.power}</strong></span>
      <span>• 🎯 ${en ? "Acc" : "Trúng"}: <strong style="color:${accColor};">${p.accShort}</strong></span>
      <span>• 💥 Crit: <strong style="color:${critColor};">${p.critShortVi}</strong></span>
    </div>
  `;
}

function getMoveMeta(moveName, attackerStats, stars) {
  if (moveName && MOVE_CATALOG[moveName]) {
    return MOVE_CATALOG[moveName];
  }
  const preferSpecial = (attackerStats.sp_atk || 80) > (attackerStats.atk || 80);
  const defaultPower = (stars || 5) >= 6 ? 100 : (stars === 5 ? 85 : (stars === 4 ? 70 : 50));
  return { cat: preferSpecial ? "S" : "P", power: defaultPower, wide: false };
}

function getMoveCategoryLabelVi(cat) {
  if (cat === "P") return "Vật lý (ATK→DEF)";
  if (cat === "Y") return "Đặc biệt xuyên Giáp (SP.A→DEF)";
  return "Đặc biệt (SP.A→SP.D)";
}

/**
 * Computes exact damage dealt by `attackerTag` onto `defenderTag`:
 * - Direct Paired Target (`isDirectTarget: true`) receives 100% (1.00x) base force.
 * - Neighboring / Adjacent Targets (`isDirectTarget: false`) receive Indirect Splash:
 *     * 62% (0.62x) if wide-area move (Earthquake, Blizzard, Dazzling Gleam...) or G-Max/Dynamax/Z-Move/Chain!
 *     * 45% (0.45x) for standard single-focus moves splashing onto adjacent Pokémon!
 *   Each neighbor still applies its OWN Type Effectiveness (x0, x0.5, x1, x2, x4) and its OWN DEF/SP.DEF!
 */
const ANTI_DYNAMAX_MOVES = new Set(["Behemoth Blade", "Behemoth Bash", "Dynamax Cannon"]);
const SE_BOOST_MOVES = new Set(["Collision Course", "Electro Drift"]);

function calcMoveEffectiveMult(moveName, moveType, defenderTypes) {
  if (moveName === "Freeze-Dry" && defenderTypes && defenderTypes.includes("Water")) {
    let m = 1;
    for (const dt of defenderTypes) {
      m *= (dt === "Water") ? 2 : calcMult(moveType, [dt]);
    }
    return m;
  }
  return calcMult(moveType, defenderTypes);
}

// Canonical Mezastar Dynamax Max Move secondary stat effects (`⤴` +15% team buff / `⤵` -15% enemy drop for remaining turns)
function getMaxMoveStatEffect(moveType) {
  switch (moveType) {
    case "Fighting": return { side: "self", stat: "atk", mult: 1.15, labelVi: "Max Knuckle (ATK toàn đội ⤴ +15%)" };
    case "Poison":   return { side: "self", stat: "sp_atk", mult: 1.15, labelVi: "Max Ooze (SP.A toàn đội ⤴ +15%)" };
    case "Flying":   return { side: "self", stat: "speed", mult: 1.15, labelVi: "Max Airstream (SPD toàn đội ⤴ +15%)" };
    case "Steel":    return { side: "self", stat: "def", mult: 1.15, labelVi: "Max Steelspike (DEF toàn đội ⤴ +15%)" };
    case "Ground":   return { side: "self", stat: "sp_def", mult: 1.15, labelVi: "Max Quake (SP.D toàn đội ⤴ +15%)" };
    case "Dark":     return { side: "opp",  stat: "sp_def", mult: 0.85, labelVi: "Max Darkness (SP.D địch ⤵ -15%)" };
    case "Ghost":    return { side: "opp",  stat: "def", mult: 0.85, labelVi: "Max Phantasm (DEF địch ⤵ -15%)" };
    case "Dragon":   return { side: "opp",  stat: "atk", mult: 0.85, labelVi: "Max Wyrmwind (ATK địch ⤵ -15%)" };
    case "Bug":      return { side: "opp",  stat: "sp_atk", mult: 0.85, labelVi: "Max Flutterby (SP.A địch ⤵ -15%)" };
    case "Normal":   return { side: "opp",  stat: "speed", mult: 0.85, labelVi: "Max Strike (SPD địch ⤵ -15%)" };
    default:         return null;
  }
}

function calcDirectCombatDamage(attackerTag, defenderTag, opts = {}) {
  const {
    rouletteVal = 50,
    isDirectTarget = true,
    allowQuotaMechanic = true,
    defenderHasShield = false,
    defenderIsMega = false,
    isTired = false,
    atkStageBuffs = null,
    defStageBuffs = null
  } = opts;

  const aStats = getEffectiveCombatStats(attackerTag);
  const dStats = getEffectiveCombatStats(defenderTag);
  const mech = parseSpecialMechanic(attackerTag);

  const canUseQuota = allowQuotaMechanic || !mech.quotaGroup;
  const activeMega = canUseQuota && mech.hasMega;
  const activePrimal = canUseQuota && mech.hasPrimal;
  const activeGmax = canUseQuota && mech.isGigantamax;
  const activeDmax = canUseQuota && !mech.isGigantamax && mech.hasDynamax;
  const activeZ = canUseQuota && mech.hasZMove;
  const activeChain = mech.hasChain;

  const mainMoveName = attackerTag.move_name || "";
  const isAntiDynamaxHit = defenderHasShield && ANTI_DYNAMAX_MOVES.has(mainMoveName);

  const atkStatMult = ((activeMega || activePrimal) ? 1.18 : 1.0) * (isTired ? 0.75 : 1.0);
  // Z-Moves partially pierce Dynamax guard (1.08), while Behemoth Blade / Bash / Dynamax Cannon completely pierce it!
  const shieldMult = defenderHasShield ? (isAntiDynamaxHit ? 1.0 : (activeZ ? 1.08 : 1.22)) : 1.0;
  const defStatMult = (defenderIsMega ? 1.18 : 1.0) * shieldMult;

  const mainType = attackerTag.move_type || attackerTag.types[0] || "Normal";
  const mainMeta = getMoveMeta(attackerTag.move_name, aStats, attackerTag.stars);
  const mainMult = calcMoveEffectiveMult(mainMoveName, mainType, defenderTag.types);
  const skillEffectsApplied = [];
  if (mainMeta.cat === "Y") skillEffectsApplied.push("Xuyên Giáp SP.A→DEF");
  if (mainMoveName === "Freeze-Dry" && defenderTag.types.includes("Water")) skillEffectsApplied.push("Freeze-Dry khắc Nước x2");

  // Mezastar AoE Spread Factors:
  // - Direct paired target: 100% (1.00)
  // - Z-Move cinematic full-screen ultimate: 90% (0.90) across all 3 opponents on the field!
  // - Gigantamax G-Max Move: 82% (0.82)
  // - Dynamax Max Move: 75% (0.75)
  // - Wide-area move (Earthquake, Surf, Blizzard...) or Chain: 65% (0.65)
  // - Standard single-focus move collateral splash: 48% (0.48)
  const isWideSplash = !!(mainMeta.wide || activeGmax || activeDmax || activeZ || activeChain);
  let neighborSplash = 0.48;
  if (activeZ) neighborSplash = 0.90;
  else if (activeGmax) neighborSplash = 0.82;
  else if (activeDmax) neighborSplash = 0.75;
  else if (mainMeta.wide || activeChain) neighborSplash = 0.65;
  const splashFactor = isDirectTarget ? 1.0 : neighborSplash;

  const computeHit = (mvMeta, mvType, mult, effPower, hitScale, hitSplash, isGuaranteedCrit = false) => {
    if (mult === 0) return 0;
    const rawAtkBuff = mvMeta.cat === "P" ? (atkStageBuffs?.atk || 1.0) : (atkStageBuffs?.sp_atk || 1.0);
    const rawDefBuff = (mvMeta.cat === "P" || mvMeta.cat === "Y") ? (defStageBuffs?.def || 1.0) : (defStageBuffs?.sp_def || 1.0);
    // Critical hits ignore attacker's negative attack drops (<1.0) and defender's positive defense buffs (>1.0)!
    const atkBuff = isGuaranteedCrit ? Math.max(1.0, rawAtkBuff) : rawAtkBuff;
    const defBuff = isGuaranteedCrit ? Math.min(1.0, rawDefBuff) : rawDefBuff;
    const critMult = isGuaranteedCrit ? 1.5 : 1.0;
    const offVal = (mvMeta.cat === "P" ? aStats.atk : aStats.sp_atk) * atkStatMult * atkBuff;
    const defVal = ((mvMeta.cat === "P" || mvMeta.cat === "Y") ? dStats.def : dStats.sp_def) * defStatMult * defBuff;
    const base = ((22 * effPower * (offVal / Math.max(25, defVal))) / 50) + 2;
    const stab = attackerTag.types.includes(mvType) ? 1.20 : 1.0;
    const roul = ROULETTE_FACTOR[rouletteVal] || 1.0;
    return Math.max(1, Math.round(base * stab * mult * roul * hitSplash * hitScale * critMult));
  };

  let effMainPower = mainMeta.power;
  let effectiveMainType = mainType;
  let effectiveMainMult = mainMult;
  let effectiveMainMeta = mainMeta;
  let mechUsedLabel = null;
  if (activeZ) {
    const zProf = getTagZMoveProfile(attackerTag);
    if (zProf) {
      effMainPower = zProf.mezastarZPower;
      effectiveMainType = zProf.zType;
      effectiveMainMult = calcMoveEffectiveMult(zProf.zName, zProf.zType, defenderTag.types);
      effectiveMainMeta = { ...mainMeta, cat: zProf.cat };
      mechUsedLabel = `Z-Move (${zProf.zName})`;
    } else {
      effMainPower = Math.max(mainMeta.power * 1.68, 205);
      mechUsedLabel = "Z-Move";
    }
  } else if (activeGmax) {
    effMainPower = Math.max(mainMeta.power * 1.52, 180);
    mechUsedLabel = "Gigantamax";
  } else if (activeDmax) {
    effMainPower = Math.max(mainMeta.power * 1.38, 160);
    mechUsedLabel = "Dynamax";
  } else if (activePrimal) {
    effMainPower = mainMeta.power * 1.15;
    mechUsedLabel = "Primal Reversion";
  } else if (activeMega) {
    effMainPower = mainMeta.power * 1.10;
    mechUsedLabel = "Mega Evolution";
  }
  if (activeChain) {
    effMainPower *= 1.25;
    mechUsedLabel = mechUsedLabel ? `${mechUsedLabel} + Chain` : "Chain Attack";
  }
  if (isAntiDynamaxHit) {
    effMainPower *= 1.35;
    skillEffectsApplied.push("Khắc Dynamax ×1.35");
  }
  if (SE_BOOST_MOVES.has(mainMoveName) && effectiveMainMult >= 2) {
    effMainPower *= (4 / 3);
    skillEffectsApplied.push("Khuếch đại Khắc hệ ×1.33");
  }

  const mainIsGuaranteedCrit = GUARANTEED_CRIT_MOVES.has(mainMoveName);
  if (mainIsGuaranteedCrit) {
    skillEffectsApplied.push("Chí mạng 100% ×1.5");
  }

  const mainDmg = computeHit(effectiveMainMeta, effectiveMainType, effectiveMainMult, effMainPower, 1.0, splashFactor, mainIsGuaranteedCrit);

  // Secondary follow-up hit from Double Move or Tag Move!
  let secDmg = 0;
  let secMult = 0;
  let secMoveName = null;
  let secMoveType = null;
  if (mech.secondaryMoveType) {
    secMoveName = mech.secondaryMoveName || "Chiêu bồi";
    secMoveType = mech.secondaryMoveType;
    secMult = calcMoveEffectiveMult(secMoveName, secMoveType, defenderTag.types);
    const secMeta = getMoveMeta(secMoveName, aStats, attackerTag.stars);
    const secSplash = isDirectTarget ? 1.0 : (secMeta.wide ? 0.65 : 0.48);
    const followScale = mech.hasDoubleMove ? 0.72 : 0.65;
    const secIsGuaranteedCrit = GUARANTEED_CRIT_MOVES.has(secMoveName);
    secDmg = computeHit(secMeta, secMoveType, secMult, secMeta.power, followScale, secSplash, secIsGuaranteedCrit);
    mechUsedLabel = mechUsedLabel
      ? `${mechUsedLabel} + ${mech.hasDoubleMove ? "Double Move" : "Tag Move"}`
      : (mech.hasDoubleMove ? "Double Move" : "Tag Move");
  }
  if (skillEffectsApplied.length) {
    mechUsedLabel = mechUsedLabel
      ? `${mechUsedLabel} • ${skillEffectsApplied.join(", ")}`
      : skillEffectsApplied.join(", ");
  }

  const totalDmg = mainDmg + secDmg;
  const bestMult = mech.secondaryMoveType ? Math.max(mainMult, secMult) : mainMult;
  const pctOfDefHp = Math.round((totalDmg / Math.max(1, dStats.hp)) * 100);

  return {
    totalDmg,
    mainDmg,
    secDmg,
    mainMult,
    secMult,
    bestMult,
    isDirectTarget,
    splashPct: Math.round(splashFactor * 100),
    isWideSplash,
    mainMoveName: attackerTag.move_name || mainType,
    mainMoveType: mainType,
    secMoveName,
    secMoveType,
    categoryCode: mainMeta.cat,
    categoryVi: getMoveCategoryLabelVi(mainMeta.cat),
    basePower: mainMeta.power,
    defenderMaxHp: dStats.hp,
    attackerMaxHp: aStats.hp,
    pctOfDefHp,
    isOneShot: totalDmg >= dStats.hp,
    overkillOnFull: Math.max(0, totalDmg - dStats.hp),
    mechUsedLabel
  };
}

/**
 * Paired Matchup + Mezastar Speed-Race Turn System + Direct (100%) vs Indirect Neighbor Splash!
 * - Each turn pairs your active Pokémon directly against its Paired Opponent (`pairedOppState`):
 *   * Speed Gauge Race compares `effMySpd` vs `pairedOppState.stats.speed` (or Miracle Go First!).
 *   * Your attack hits `pairedOppState` DIRECTLY (100% force) and hits neighboring active opponents
 *     INDIRECTLY (45% normal / 62% wide or Gimmick splash, each using its own type weakness & DEF/SP.DEF!).
 *   * On the opponent's action in that clash, ONLY the active paired opponent (if alive!) steps forward
 *     to attack your active Pokémon (100% direct) — if you won the Speed Race and KO'd that paired opponent,
 *     its attack is cancelled (0 incoming damage)!
 */
/**
 * Runs a full persistent-HP TWO-WAY combat simulation across the entire battle:
 *   - 6vs6: Up to 6 player attacks across 3 waves × 2 machines (paired 2 opponents per wave).
 *   - 4vs4: STRICTLY 3 TURNS (`Hiệp 1 → Hiệp 2 → Hiệp 3`) + RECALL AT `0 HP` & REPLACEMENT:
 *     * Opponent side: Starts with `#1, #2, #3` on the 3 field lanes (`#4` waits in reserve).
 *       ONLY when an opponent drops to `0 HP` (is recalled / thu hồi) does `#4` get thrown onto
 *       that vacated lane! Once `#4` has already entered, any further `0 HP` recall leaves its
 *       lane empty (shrinking active targets on field from `3 → 2 → 1` and reducing splash targets).
 *       If the first opponent KO only happens on Turn 3 (final turn), `#4` enters AFTER your last
 *       attack with `100% HP` (`enteredTooLate = true`).
 *     * Player side: First 3 cards sit on the 3 tray lanes (`Hiệp 1, Hiệp 2, Hiệp 3`); an optional
 *       4th card (`reservePlayerEntry`) sits in Reserve (`Dự Bị Thay Thế`) and ONLY enters the tray
 *       when one of your active Pokémon drops to `0 HP` (is recalled).
 */
function simulateTwoWayBattle(
  oppTags,
  orderedPlayerEntries,
  is6v6,
  myRouletteVal = 70,
  oppRouletteVal = 50,
  reservePlayerEntry = null,
  speedRaceMode = "raw",
  flexConfig4v4 = null
) {
  let activePlayerEntries = orderedPlayerEntries;
  let reserveEntry = reservePlayerEntry;
  if (!is6v6 && orderedPlayerEntries.length > 3 && !reserveEntry) {
    activePlayerEntries = orderedPlayerEntries.slice(0, 3);
    reserveEntry = orderedPlayerEntries[3];
  }

  // Flexible 4vs4 opponent starting field & reserve index (defaults to [0,1,2] on field and 3 in reserve)
  const oppReserveIdx4v4 = (!is6v6 && flexConfig4v4 && flexConfig4v4.oppReserveIdx !== undefined)
    ? flexConfig4v4.oppReserveIdx
    : (!is6v6 && oppTags.length >= 4 ? 3 : null);
  const oppStartIndices4v4 = (!is6v6 && flexConfig4v4 && Array.isArray(flexConfig4v4.oppInitialFieldIndices))
    ? flexConfig4v4.oppInitialFieldIndices.slice(0, 3)
    : (!is6v6 ? [0, 1, 2].filter(idx => idx < oppTags.length && idx !== oppReserveIdx4v4).slice(0, 3) : []);
  const oppReservePriorityAce = (!flexConfig4v4 || flexConfig4v4.oppReserveMode !== "reserve_wait");
  const oppPlannedByTurn = (!is6v6 && flexConfig4v4 && flexConfig4v4.oppPlannedByTurn) ? flexConfig4v4.oppPlannedByTurn : {};
  const turnOverrides4v4 = (!is6v6 && flexConfig4v4 && Array.isArray(flexConfig4v4.turnOverrides)) ? flexConfig4v4.turnOverrides : [];

  const oppStates = oppTags.map((op, idx) => {
    const st = getEffectiveCombatStats(op);
    const initiallyOnField = is6v6 ? idx < 2 : oppStartIndices4v4.includes(idx);
    return {
      idx,
      tag: op,
      stats: st,
      maxHp: st.hp,
      curHp: st.hp,
      dmgTaken: 0,
      directDmgTaken: 0,
      splashDmgTaken: 0,
      dmgDealt: 0,
      overkillTaken: 0,
      koByTurn: null,
      koByName: null,
      recalledTurn: null,
      isReserveSlot: !is6v6 && idx === oppReserveIdx4v4,
      enteredTurn: initiallyOnField ? 0 : null,
      replacedOppIdx: null,
      enteredTooLate: false,
      actedAsPrimaryCount: 0,
      hasShield: false,
      isMega: false
    };
  });

  // Pre-compute each opponent quota group's primary Ace holder (highest PE / Reserve Ace)
  // so an earlier non-Ace doesn't steal the Trainer's single Dynamax/Z-Move/Mega charge!
  const bestOppHolderForQuota = {};
  oppStates.forEach(os => {
    const om = parseSpecialMechanic(os.tag);
    if (om.quotaGroup) {
      const score = (os.isReserveSlot && oppReservePriorityAce ? 500 : 0) + (os.stats.poke_energy || 100) + ((os.tag.stars || 5) * 20);
      if (!bestOppHolderForQuota[om.quotaGroup] || score > bestOppHolderForQuota[om.quotaGroup].score) {
        bestOppHolderForQuota[om.quotaGroup] = { idx: os.idx, score };
      }
    }
  });

  const createMyState = (entry, turnIdx, isReserve = false) => {
    const st = getEffectiveCombatStats(entry.tag);
    return {
      turnIdx,
      uiIdx: entry.uiIdx ?? turnIdx,
      tag: entry.tag,
      wDef: entry.wDef,
      stats: st,
      maxHp: st.hp,
      curHp: st.hp,
      dmgDealt: 0,
      dmgTaken: 0,
      directDmgTaken: 0,
      splashDmgTaken: 0,
      overkillDealt: 0,
      fainted: false,
      recalledTurn: null,
      isReserve,
      enteredBattle: !isReserve,
      actedInTurn: null,
      replacedTurn: null,
      replacedName: null,
      replacedUiIdx: null,
      enteredTooLate: false,
      hasShield: false,
      isMega: false
    };
  };

  const mainMyStates = activePlayerEntries.map((entry, turnIdx) => createMyState(entry, turnIdx, false));
  const reserveMyState = (!is6v6 && reserveEntry && reserveEntry.tag)
    ? createMyState(reserveEntry, 3, true)
    : null;
  let reserveReadyToAct = false;

  const usedQuotaMy = { 1: new Set(), 2: new Set() };
  const usedQuotaOpp = new Set();
  const prevCodeOnMachine = { 1: null, 2: null };
  const myTeamBuffs = { atk: 1.0, def: 1.0, sp_atk: 1.0, sp_def: 1.0, speed: 1.0 };
  const oppTeamBuffs = { atk: 1.0, def: 1.0, sp_atk: 1.0, sp_def: 1.0, speed: 1.0 };

  // In 4vs4: 3 active field lanes on BOTH sides initially occupied by the selected 3 starters; Reserve waits off-field!
  const oppReserveState = (!is6v6 && oppReserveIdx4v4 !== null && oppStates[oppReserveIdx4v4]) ? oppStates[oppReserveIdx4v4] : null;
  const oppField4v4 = !is6v6 ? [0, 1, 2].map(li => (oppStartIndices4v4[li] !== undefined ? oppStates[oppStartIndices4v4[li]] : null)) : [];
  const myField4v4 = !is6v6 ? [0, 1, 2].map(li => mainMyStates[li] || null) : [];
  let ace4Released = oppReserveState === null;
  let ace4EnteredTurn = null;
  let ace4EnteredTooLate = false;
  let ace4ReplacedIdx = null;
  let ace4ReplacedLane = null;

  const captureFieldSnapshot4v4 = () => {
    if (is6v6) return null;
    return {
      oppLanes: oppField4v4.map((os, lane) => os
        ? { lane, idx: os.idx, name: os.tag.name, code: os.tag.code, curHp: os.curHp, maxHp: os.maxHp, isReserve: os.isReserveSlot }
        : { lane, empty: true }),
      oppReserve: (!ace4Released && oppReserveState)
        ? { idx: oppReserveState.idx, name: oppReserveState.tag.name, code: oppReserveState.tag.code, curHp: oppReserveState.curHp, maxHp: oppReserveState.maxHp, waiting: true }
        : null,
      myLanes: myField4v4.map((m, lane) => m
        ? { lane, uiIdx: m.uiIdx, name: m.tag.name, code: m.tag.code, curHp: m.curHp, maxHp: m.maxHp, isReserve: m.isReserve, actedInTurn: m.actedInTurn }
        : { lane, empty: true }),
      myReserve: (reserveMyState && !reserveMyState.enteredBattle)
        ? { uiIdx: reserveMyState.uiIdx, name: reserveMyState.tag.name, code: reserveMyState.tag.code, curHp: reserveMyState.curHp, maxHp: reserveMyState.maxHp, waiting: true }
        : null
    };
  };

  const turnLogs = [];
  const totalTurns = is6v6 ? mainMyStates.length : (mainMyStates.length > 0 ? 3 : 0);
  const fallbackTurnWDefs4v4 = [
    { oppIndices: [0, 1, 2], primaryIdx: 0, machineNum: 1, wave: 0, isFinal: false, turnLabel: "Hiệp 1 • Đánh lan 3 đối thủ trên sân đầu" },
    { oppIndices: [0, 1, 2, 3], primaryIdx: 1, machineNum: 1, wave: 1, isFinal: false, turnLabel: "Hiệp 2 • Đánh lan các đối thủ đang đứng trên sân" },
    { oppIndices: [2, 3], primaryIdx: 3, machineNum: 1, wave: 2, isFinal: true, turnLabel: "Hiệp 3 (Lượt cuối) • Chủ lực dứt điểm đội hình địch" }
  ];

  for (let i = 0; i < totalTurns; i++) {
    let ms = mainMyStates[Math.min(i, mainMyStates.length - 1)];
    const slotWDef = is6v6 ? ms.wDef : (mainMyStates[i]?.wDef || fallbackTurnWDefs4v4[i] || ms.wDef);
    const fieldSnapshotStart = captureFieldSnapshot4v4();

    // 1. Determine active opponents currently standing on the field BEFORE this turn's clash
    let activeOpps = [];
    if (is6v6) {
      activeOpps = slotWDef.oppIndices.map(oi => oppStates[oi]).filter(os => os && os.curHp > 0);
      if (!activeOpps.length) {
        activeOpps = oppStates.filter(os => os.curHp > 0).slice(0, 2);
      }
      activeOpps.forEach(os => {
        if (os.enteredTurn === null) os.enteredTurn = i;
      });
    } else {
      activeOpps = oppField4v4.filter(os => os && os.curHp > 0);
    }

    const turnOvr = !is6v6 ? (turnOverrides4v4[i] || null) : null;
    const aliveMyOnField = !is6v6 ? myField4v4.filter(m => m && m.curHp > 0) : [];
    if (!is6v6 && !aliveMyOnField.length) break;

    // Flexible Player Turn Selection in 4vs4:
    // 1) Explicit per-turn manual override (`turnOvr.myUiIdx`) if that Pokémon is currently alive on `myField4v4`!
    // 2) Else scheduled card `ms` if `ms` is alive on `myField4v4` AND hasn't already been manually pushed in an earlier turn.
    // 3) Fallback if `ms` already acted earlier or fainted: pick the next un-acted alive card on `myField4v4`!
    if (!is6v6) {
      const forcedMy = (turnOvr && turnOvr.myUiIdx !== undefined && turnOvr.myUiIdx !== "auto")
        ? aliveMyOnField.find(m => String(m.uiIdx) === String(turnOvr.myUiIdx))
        : null;
      if (forcedMy) {
        ms = forcedMy;
        ms.wDef = slotWDef;
      } else {
        if (!aliveMyOnField.includes(ms) || ms.actedInTurn !== null) {
          ms = aliveMyOnField.find(m => m.actedInTurn === null) || aliveMyOnField[0];
          ms.wDef = slotWDef;
        }
        if (reserveReadyToAct && reserveMyState && aliveMyOnField.includes(reserveMyState) && reserveMyState.actedInTurn === null && activeOpps.length) {
          const evalQuickTurnValue = (candState) => {
            const cMech = parseSpecialMechanic(candState.tag);
            const canQ = !cMech.quotaGroup || !usedQuotaMy[1].has(cMech.quotaGroup);
            const pOp = activeOpps.find(os => os.idx === slotWDef.primaryIdx) || activeOpps[0];
            let val = 0;
            for (const os of activeOpps) {
              const d = calcDirectCombatDamage(candState.tag, os.tag, {
                rouletteVal: myRouletteVal,
                isDirectTarget: os === pOp,
                allowQuotaMechanic: canQ
              });
              val += Math.min(d.totalDmg, os.curHp * 1.25);
            }
            if (candState.stats.speed >= (pOp ? pOp.stats.speed : 0)) val += 45;
            return val;
          };
          const schedVal = evalQuickTurnValue(ms);
          const resVal = evalQuickTurnValue(reserveMyState);
          if (i === totalTurns - 1 ? (resVal > schedVal) : (resVal >= schedVal)) {
            ms = reserveMyState;
            ms.wDef = slotWDef;
            reserveReadyToAct = false;
          }
        }
      }
    }

    ms.actedInTurn = i + 1;
    const my = ms.tag;
    const wDef = slotWDef;
    const machineNum = wDef.machineNum;
    const qSetMy = usedQuotaMy[machineNum] || usedQuotaMy[1];

    const isTired = prevCodeOnMachine[machineNum] === my.code;
    prevCodeOnMachine[machineNum] = my.code;

    const myMech = parseSpecialMechanic(my);
    let allowMyQuota = true;
    let wastedMyQuota = false;
    if (myMech.quotaGroup) {
      if (qSetMy.has(myMech.quotaGroup)) {
        allowMyQuota = false;
        wastedMyQuota = true;
      } else {
        qSetMy.add(myMech.quotaGroup);
      }
    }
    if (allowMyQuota && myMech.hasMega) ms.isMega = true;
    if (allowMyQuota && myMech.hasDynamax) ms.hasShield = true;

    const rawMySpd = ms.stats.speed * (ms.isMega ? 1.12 : 1.0) * myTeamBuffs.speed;
    const effMySpd = Math.round(isTired ? rawMySpd * 0.55 : rawMySpd);
    const mashBonusSpd = speedRaceMode === "mash" ? 55 : 0;

    // 2. Identify the PAIRED DIRECT TARGET (`pairedOpp`) for this clash!
    // Authentic Mezastar Trainer/Boss AI in 4vs4:
    // - Turn 1 (`i === 0`): Starts with #1 (`oppField4v4[0]`).
    // - Turn 2+: If `#4` (Reserve Ace) has just entered the field and hasn't fought yet, the Trainer IMMEDIATELY
    //   prioritizes sending `#4` forward (especially because `#4` often carries Dynamax / G-Max / Z-Move / 6★ Ace stats,
    //   just like Trainer Tarmo immediately deploying & Dynamaxing `#4 Keldeo` in Turn 2 after `#1 Pidgeot` faints!).
    let pairedOpp = null;
    let pairedOppReasonVi = "";
    if (is6v6) {
      pairedOpp = activeOpps.find(os => os.idx === wDef.primaryIdx) || activeOpps[0] || null;
    } else if (activeOpps.length) {
      // 1) Explicit per-turn manual override for Opponent attacker (`turnOvr.oppIdx`) if alive on field!
      const forcedOpp = (turnOvr && turnOvr.oppIdx !== undefined && turnOvr.oppIdx !== "auto")
        ? activeOpps.find(os => String(os.idx) === String(turnOvr.oppIdx))
        : null;
      // 2) Planned card role (`start_t1 / start_t2 / start_t3`), unless newly summoned Reserve Ace overrides it!
      const plannedIdx = oppPlannedByTurn[i];
      const plannedOpp = (plannedIdx !== undefined && plannedIdx !== null)
        ? activeOpps.find(os => os.idx === plannedIdx)
        : null;
      const newlyEnteredReserveAce = (oppReservePriorityAce && oppReserveState && activeOpps.includes(oppReserveState) && oppReserveState.actedAsPrimaryCount === 0)
        ? oppReserveState
        : null;

      if (forcedOpp) {
        pairedOpp = forcedOpp;
        pairedOppReasonVi = "Do bạn chỉ định xuất chiến ở hiệp này";
      } else if (i >= 1 && newlyEnteredReserveAce) {
        pairedOpp = newlyEnteredReserveAce;
        const pMech = parseSpecialMechanic(pairedOpp.tag);
        pairedOppReasonVi = pMech.quotaGroup
          ? `Vừa thế chỗ vào sân & được ưu tiên xuất chiến ngay nhờ ${pMech.cleanLabel}!`
          : "Vừa từ dự bị vào sân & được ưu tiên đẩy lên xuất chiến ngay!";
      } else if (plannedOpp) {
        pairedOpp = plannedOpp;
        pairedOppReasonVi = `Xuất chiến Hiệp ${i + 1} theo thứ tự đã xếp`;
      } else if (i === 0) {
        pairedOpp = activeOpps[0];
        pairedOppReasonVi = "Mở màn Hiệp 1";
      } else {
        const scoreOppAttacker = (os) => {
          const om = parseSpecialMechanic(os.tag);
          const canOpQ = om.quotaGroup && !usedQuotaOpp.has(om.quotaGroup) &&
            (!bestOppHolderForQuota[om.quotaGroup] || bestOppHolderForQuota[om.quotaGroup].idx === os.idx || oppStates[bestOppHolderForQuota[om.quotaGroup].idx]?.curHp === 0);
          let sc = 0;
          if (os.isReserveSlot && oppReservePriorityAce && os.actedAsPrimaryCount === 0) sc += 1200;
          if (os.actedAsPrimaryCount === 0) sc += 400;
          if (canOpQ) sc += 550;
          sc += (os.stats.poke_energy || 100) + (os.stats.speed || 80) * 0.4;
          return sc;
        };
        pairedOpp = [...activeOpps].sort((a, b) => scoreOppAttacker(b) - scoreOppAttacker(a))[0];
        const pMech = parseSpecialMechanic(pairedOpp.tag);
        pairedOppReasonVi = (pMech.quotaGroup && !usedQuotaOpp.has(pMech.quotaGroup))
          ? `AI ưu tiên xuất chiến kích hoạt ${pMech.cleanLabel}`
          : "AI chọn xuất chiến theo lượt sân địch";
      }
    }

    // If `pairedOpp` is the Opponent's designated Gimmick Ace (e.g. Tarmo's Dynamax Keldeo),
    // it activates Dynamax / Mega at the start of the clash!
    if (pairedOpp) {
      pairedOpp.actedAsPrimaryCount += 1;
      const opMech = parseSpecialMechanic(pairedOpp.tag);
      if (opMech.quotaGroup && !usedQuotaOpp.has(opMech.quotaGroup)) {
        const bestHolder = bestOppHolderForQuota[opMech.quotaGroup];
        const holderFainted = bestHolder && oppStates[bestHolder.idx] && oppStates[bestHolder.idx].curHp === 0;
        if (!bestHolder || bestHolder.idx === pairedOpp.idx || holderFainted) {
          usedQuotaOpp.add(opMech.quotaGroup);
          pairedOpp.activatedQuotaThisBattle = true;
          if (opMech.hasMega) pairedOpp.isMega = true;
          if (opMech.hasDynamax) pairedOpp.hasShield = true;
        }
      }
    }

    // 3. Mezastar Turn-Winning Speed Gauge Race (`Thanh Đua Tốc Độ Giành Lượt`) against `pairedOpp`!
    const pairedOpSpd = pairedOpp ? Math.round(pairedOpp.stats.speed * (pairedOpp.isMega ? 1.12 : 1.0) * oppTeamBuffs.speed) : 0;
    const rawSpdDiff = effMySpd - pairedOpSpd;
    const spdDiff = (effMySpd + mashBonusSpd) - pairedOpSpd;
    const forcedFirstStrike = (!is6v6 && turnOvr && turnOvr.firstStrike && turnOvr.firstStrike !== "auto")
      ? turnOvr.firstStrike // "my" or "opp"
      : null;
    const wonTurnByMiracle = forcedFirstStrike === null && speedRaceMode !== "opp_first" && spdDiff < 0 && myMech.hasMiracleFirst && !isTired;
    const wonTurnByMash = forcedFirstStrike === "my" || (forcedFirstStrike === null && speedRaceMode !== "opp_first" && rawSpdDiff < 0 && (speedRaceMode === "always" || spdDiff >= 0));
    let playerWinsTurn = false;
    if (!pairedOpp) {
      playerWinsTurn = true;
    } else if (forcedFirstStrike === "my") {
      playerWinsTurn = true;
    } else if (forcedFirstStrike === "opp" || speedRaceMode === "opp_first") {
      playerWinsTurn = false;
    } else {
      playerWinsTurn = speedRaceMode === "always" || spdDiff >= 0 || wonTurnByMiracle;
    }

    const myHpStart = ms.curHp;
    const incomingEvents = [];
    const outgoingEvents = [];
    const replacementEvents = [];
    let oppAttackCancelledReason = null;

    const executePairedOpponentAttack = (os, timingLabel) => {
      if (!os || os.curHp <= 0 || ms.curHp <= 0) return;
      const opMech = parseSpecialMechanic(os.tag);
      let allowOpQuota = !!os.activatedQuotaThisBattle;
      if (opMech.quotaGroup && !allowOpQuota && !usedQuotaOpp.has(opMech.quotaGroup)) {
        const bestHolder = bestOppHolderForQuota[opMech.quotaGroup];
        const holderFainted = bestHolder && oppStates[bestHolder.idx] && oppStates[bestHolder.idx].curHp === 0;
        if (!bestHolder || bestHolder.idx === os.idx || holderFainted) {
          usedQuotaOpp.add(opMech.quotaGroup);
          os.activatedQuotaThisBattle = true;
          allowOpQuota = true;
          if (opMech.hasMega) os.isMega = true;
          if (opMech.hasDynamax) os.hasShield = true;
        }
      }

      // A) 100% Direct Hit on your active pushed-forward Pokémon (`ms`)
      const hitRes = calcDirectCombatDamage(os.tag, my, {
        rouletteVal: oppRouletteVal,
        isDirectTarget: true,
        allowQuotaMechanic: allowOpQuota,
        defenderHasShield: ms.hasShield,
        defenderIsMega: ms.isMega,
        isTired: false,
        atkStageBuffs: oppTeamBuffs,
        defStageBuffs: myTeamBuffs
      });
      const hpBefore = ms.curHp;
      ms.curHp = Math.max(0, ms.curHp - hitRes.totalDmg);
      const actualDirectTaken = hpBefore - ms.curHp;
      ms.dmgTaken += actualDirectTaken;
      ms.directDmgTaken += actualDirectTaken;
      os.dmgDealt += actualDirectTaken;
      if (ms.curHp === 0) {
        ms.fainted = true;
        ms.recalledTurn = i + 1;
      }

      // B) Indirect AoE Splash onto your other alive Pokémon standing on the side lanes (`myField4v4`)!
      const splashHits = [];
      let splashTotalDmg = 0;
      if (!is6v6) {
        const myNeighbors = myField4v4.filter(nb => nb && nb !== ms && nb.curHp > 0);
        for (const nb of myNeighbors) {
          const nbRes = calcDirectCombatDamage(os.tag, nb.tag, {
            rouletteVal: oppRouletteVal,
            isDirectTarget: false,
            allowQuotaMechanic: allowOpQuota,
            defenderHasShield: nb.hasShield,
            defenderIsMega: nb.isMega,
            isTired: false,
            atkStageBuffs: oppTeamBuffs,
            defStageBuffs: myTeamBuffs
          });
          // Rear tray lanes sit pulled back compared to the pushed-forward attacker (~15% standard shockwave / ~32-38% wide & Gimmick AoE)
          const rearTrayFactor = nbRes.isWideSplash ? 0.42 : 0.32;
          const splashDmg = nbRes.bestMult === 0 ? 0 : Math.max(1, Math.round(nbRes.totalDmg * rearTrayFactor));
          const nbBefore = nb.curHp;
          nb.curHp = Math.max(0, nb.curHp - splashDmg);
          const actualSplashTaken = nbBefore - nb.curHp;
          nb.dmgTaken += actualSplashTaken;
          nb.splashDmgTaken += actualSplashTaken;
          os.dmgDealt += actualSplashTaken;
          splashTotalDmg += actualSplashTaken;
          if (nb.curHp === 0) {
            nb.fainted = true;
            nb.recalledTurn = i + 1;
          }
          splashHits.push({
            uiIdx: nb.uiIdx,
            name: nb.tag.name,
            code: nb.tag.code,
            dmg: splashDmg,
            actualTaken: actualSplashTaken,
            bestMult: nbRes.bestMult,
            hpBefore: nbBefore,
            hpAfter: nb.curHp,
            causedFaint: nb.curHp === 0
          });
        }
      }

      // Apply Dynamax Max Move secondary stat buff/debuff (`⤴` / `⤵`) for subsequent actions!
      if (allowOpQuota && opMech.hasDynamax && !opMech.isGigantamax) {
        const eff = getMaxMoveStatEffect(os.tag.move_type || os.tag.types[0]);
        if (eff) {
          const tgt = eff.side === "self" ? oppTeamBuffs : myTeamBuffs;
          tgt[eff.stat] = Math.max(0.75, Math.min(1.30, tgt[eff.stat] * eff.mult));
          hitRes.mechUsedLabel = hitRes.mechUsedLabel ? `${hitRes.mechUsedLabel} • ${eff.labelVi}` : eff.labelVi;
        }
      }

      incomingEvents.push({
        oppIdx: os.idx,
        oppName: os.tag.name,
        oppCode: os.tag.code,
        moveName: hitRes.mainMoveName,
        moveType: hitRes.mainMoveType,
        secMoveName: hitRes.secMoveName,
        bestMult: hitRes.bestMult,
        categoryVi: hitRes.categoryVi,
        dmg: hitRes.totalDmg,
        splashTotalDmg,
        totalTeamDmg: hitRes.totalDmg + splashTotalDmg,
        splashHits,
        myHpBefore: hpBefore,
        myHpAfter: ms.curHp,
        causedFaint: ms.curHp === 0,
        timingLabel,
        mechUsedLabel: hitRes.mechUsedLabel
      });
    };

    const executePlayerAttack = () => {
      if (ms.curHp <= 0 || !activeOpps.length) return;
      const orderedTargets = [
        ...(pairedOpp ? [pairedOpp] : []),
        ...activeOpps.filter(os => os !== pairedOpp)
      ];

      for (const os of orderedTargets) {
        const isDirect = (os === pairedOpp);
        const hitRes = calcDirectCombatDamage(my, os.tag, {
          rouletteVal: myRouletteVal,
          isDirectTarget: isDirect,
          allowQuotaMechanic: allowMyQuota,
          defenderHasShield: os.hasShield,
          defenderIsMega: os.isMega,
          isTired,
          atkStageBuffs: myTeamBuffs,
          defStageBuffs: oppTeamBuffs
        });
        const opHpBefore = os.curHp;
        os.curHp = Math.max(0, os.curHp - hitRes.totalDmg);
        const ovk = Math.max(0, hitRes.totalDmg - opHpBefore);

        os.dmgTaken += hitRes.totalDmg;
        if (isDirect) os.directDmgTaken += hitRes.totalDmg;
        else os.splashDmgTaken += hitRes.totalDmg;
        os.overkillTaken += ovk;
        ms.dmgDealt += hitRes.totalDmg;
        ms.overkillDealt += ovk;

        const justKOd = opHpBefore > 0 && os.curHp === 0;
        if (justKOd && os.koByTurn === null) {
          os.koByTurn = i + 1;
          os.koByName = my.name;
          os.recalledTurn = i + 1;
        }

        outgoingEvents.push({
          oppIdx: os.idx,
          oppTag: os.tag,
          oppSpd: os.stats.speed,
          oppMaxHp: os.maxHp,
          isDirect,
          splashPct: hitRes.splashPct,
          hpBefore: opHpBefore,
          hpAfter: os.curHp,
          dmg: hitRes.totalDmg,
          mainDmg: hitRes.mainDmg,
          secDmg: hitRes.secDmg,
          mainMult: hitRes.mainMult,
          secMult: hitRes.secMult,
          bestMult: hitRes.bestMult,
          categoryVi: hitRes.categoryVi,
          justKOd,
          overkill: ovk,
          mechUsedLabel: hitRes.mechUsedLabel
        });
      }

      // Apply player's Dynamax Max Move secondary stat buff/debuff (`⤴` / `⤵`) for remaining turns!
      if (allowMyQuota && myMech.hasDynamax && !myMech.isGigantamax) {
        const eff = getMaxMoveStatEffect(my.move_type || my.types[0]);
        if (eff) {
          const tgt = eff.side === "self" ? myTeamBuffs : oppTeamBuffs;
          tgt[eff.stat] = Math.max(0.75, Math.min(1.30, tgt[eff.stat] * eff.mult));
          if (outgoingEvents[0]) {
            outgoingEvents[0].mechUsedLabel = outgoingEvents[0].mechUsedLabel
              ? `${outgoingEvents[0].mechUsedLabel} • ${eff.labelVi}`
              : eff.labelVi;
          }
        }
      }
    };

    if (playerWinsTurn) {
      executePlayerAttack();
      const counterAttacker = (pairedOpp && pairedOpp.curHp > 0) ? pairedOpp : null;
      if (counterAttacker) {
        executePairedOpponentAttack(counterAttacker, "Phản đòn cuối hiệp (Còn trụ vững sau đòn của bạn)");
      } else if (pairedOpp) {
        oppAttackCancelledReason = `#${pairedOpp.idx + 1} ${pairedOpp.tag.name} bị bạn đánh trước hạ gục (0 HP) → Hủy lượt tấn công của địch!`;
      }
    } else {
      executePairedOpponentAttack(pairedOpp, "Giành lượt tấn công trước (SPD địch cao hơn — Vạch Đỏ!)");
      executePlayerAttack();
    }

    // 4. END-OF-TURN RECALL AT 0 HP (`Thu Hồi`) & REPLACEMENT (`Thả Pokémon Khác Vào Thay Thế`)!
    if (!is6v6) {
      // Opponent side recall & reserve replacement onto the exact vacated lane!
      for (let lane = 0; lane < oppField4v4.length; lane++) {
        const slotOs = oppField4v4[lane];
        if (slotOs && slotOs.curHp === 0) {
          if (!ace4Released && oppReserveState && oppReserveState.curHp > 0) {
            const isAfterFinalTurn = (i === totalTurns - 1);
            oppField4v4[lane] = oppReserveState;
            ace4Released = true;
            ace4EnteredTurn = i + 1;
            ace4ReplacedIdx = slotOs.idx;
            ace4ReplacedLane = lane;
            ace4EnteredTooLate = isAfterFinalTurn;
            oppReserveState.enteredTurn = i + 1;
            oppReserveState.replacedOppIdx = slotOs.idx;
            oppReserveState.replacedLane = lane;
            oppReserveState.enteredTooLate = isAfterFinalTurn;
            replacementEvents.push({
              side: "opp",
              type: isAfterFinalTurn ? "opp_replace_too_late" : "opp_replace",
              lane,
              recalledIdx: slotOs.idx,
              recalledName: slotOs.tag.name,
              enteredIdx: oppReserveState.idx,
              enteredName: oppReserveState.tag.name,
              turnNum: i + 1
            });
          } else {
            oppField4v4[lane] = null;
            replacementEvents.push({
              side: "opp",
              type: "opp_recall_empty",
              lane,
              recalledIdx: slotOs.idx,
              recalledName: slotOs.tag.name,
              remainingOnField: oppField4v4.filter(x => x && x.curHp > 0).length,
              turnNum: i + 1
            });
          }
        }
      }

      // Player side recall across ALL 3 lanes (`myField4v4`) & 4th reserve card replacement onto the exact vacated lane!
      for (let myLane = 0; myLane < myField4v4.length; myLane++) {
        const laneMs = myField4v4[myLane];
        if (laneMs && laneMs.curHp === 0) {
          if (reserveMyState && !reserveMyState.enteredBattle) {
            const isAfterFinalTurn = (i === totalTurns - 1);
            myField4v4[myLane] = reserveMyState;
            reserveMyState.enteredBattle = true;
            reserveMyState.replacedTurn = i + 1;
            reserveMyState.replacedName = laneMs.tag.name;
            reserveMyState.replacedUiIdx = laneMs.uiIdx;
            reserveMyState.replacedLane = myLane;
            reserveMyState.enteredTooLate = isAfterFinalTurn;
            if (!isAfterFinalTurn) {
              reserveReadyToAct = true;
            }
            replacementEvents.push({
              side: "my",
              type: "my_replace",
              lane: myLane,
              recalledName: laneMs.tag.name,
              enteredName: reserveMyState.tag.name,
              enteredCode: reserveMyState.tag.code,
              isAfterFinalTurn,
              turnNum: i + 1
            });
          } else {
            myField4v4[myLane] = null;
            replacementEvents.push({
              side: "my",
              type: "my_recall_no_reserve",
              lane: myLane,
              recalledName: laneMs.tag.name,
              remainingOnField: myField4v4.filter(x => x && x.curHp > 0).length,
              turnNum: i + 1
            });
          }
        }
      }
    }

    const fieldSnapshotEnd = captureFieldSnapshot4v4();
    const allOppsDefeatedNow = oppStates.every(os => os.curHp === 0);

    turnLogs.push({
      turnIdx: i,
      turnLabel: wDef.turnLabel,
      isFinal: wDef.isFinal || allOppsDefeatedNow,
      machineNum,
      myTag: my,
      myState: ms,
      pairedOppIdx: pairedOpp ? pairedOpp.idx : null,
      pairedOppName: pairedOpp ? pairedOpp.tag.name : "—",
      pairedOppReasonVi,
      pairedOpSpd,
      isTired,
      effMySpd,
      mashBonusSpd,
      rawSpdDiff,
      maxOpSpd: pairedOpSpd,
      spdDiff,
      outspeedsAll: playerWinsTurn,
      wonTurnByMiracle,
      wonTurnByMash,
      allowMyQuota,
      wastedMyQuota,
      myMech,
      myHpStart,
      myHpEnd: ms.curHp,
      myMaxHp: ms.maxHp,
      turnDmgDealt: outgoingEvents.reduce((s, e) => s + e.dmg, 0),
      turnDmgTaken: incomingEvents.reduce((s, e) => s + (e.totalTeamDmg ?? e.dmg), 0),
      turnDirectDmgTaken: incomingEvents.reduce((s, e) => s + e.dmg, 0),
      turnSplashDmgTaken: incomingEvents.reduce((s, e) => s + (e.splashTotalDmg || 0), 0),
      oppAttackCancelledReason,
      activeOppsCount: activeOpps.length,
      activeOppIndices: activeOpps.map(o => o.idx),
      outgoingEvents,
      incomingEvents,
      replacementEvents,
      fieldSnapshotStart,
      fieldSnapshotEnd,
      endedBattleInVictory: allOppsDefeatedNow
    });

    // Early Victory: if all 4/4 (or 6/6) opponents are at 0 HP (e.g. Turn-2 Z-Move full-field wipe!), battle ends immediately!
    if (allOppsDefeatedNow) {
      break;
    }
  }

  const allMyStates = reserveMyState ? [...mainMyStates, reserveMyState] : mainMyStates;
  const enteredMyStates = allMyStates.filter(m => m.enteredBattle);
  const finalFieldSnapshot = captureFieldSnapshot4v4();
  const earlyVictoryTurn = turnLogs.find(t => t.endedBattleInVictory)?.turnIdx + 1 || null;

  const oppsKodCount = oppStates.filter(os => os.curHp === 0).length;
  const myFaintedCount = allMyStates.filter(ms => ms.fainted).length;
  const totalTeamDmgDealt = allMyStates.reduce((s, ms) => s + ms.dmgDealt, 0);
  const totalTeamOverkill = allMyStates.reduce((s, ms) => s + ms.overkillDealt, 0);
  const totalTeamDmgTaken = allMyStates.reduce((s, ms) => s + ms.dmgTaken, 0);
  const sumMyMaxHp = enteredMyStates.reduce((s, ms) => s + ms.maxHp, 0);
  const sumMyCurHp = enteredMyStates.reduce((s, ms) => s + ms.curHp, 0);
  const myTeamHpRemainPct = sumMyMaxHp > 0 ? Math.round((sumMyCurHp / sumMyMaxHp) * 100) : 100;

  return {
    oppStates,
    myStates: allMyStates,
    mainMyStates,
    reserveMyState,
    turnLogs,
    oppsKodCount,
    myFaintedCount,
    totalTeamDmgDealt,
    totalTeamOverkill,
    totalTeamDmgTaken,
    sumMyMaxHp,
    sumMyCurHp,
    myTeamHpRemainPct,
    ace4Released,
    ace4EnteredTurn,
    ace4EnteredTooLate,
    ace4ReplacedIdx,
    ace4ReplacedLane,
    earlyVictoryTurn,
    finalFieldSnapshot
  };
}

function renderHpMiniBar(curHp, maxHp) {
  const pct = maxHp > 0 ? Math.max(0, Math.min(100, Math.round((curHp / maxHp) * 100))) : 0;
  const col = pct === 0 ? "#ef4444" : pct <= 35 ? "#f59e0b" : "#10b981";
  return `
    <div style="display:flex; align-items:center; gap:6px; font-size:0.73rem;">
      <div style="flex:1; min-width:64px; height:7px; background:var(--bg-chip); border-radius:999px; overflow:hidden;">
        <div style="width:${pct}%; height:100%; background:${col}; border-radius:999px;"></div>
      </div>
      <strong style="color:${col}; white-space:nowrap;">${curHp}/${maxHp} HP (${pct}%)</strong>
    </div>
  `;
}
