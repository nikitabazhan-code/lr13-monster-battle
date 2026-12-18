const party = [
  { name: "Лицар", role: "танк", hp: 100, attackPower: 20 },
  { name: "Маг", role: "дд", hp: 70, attackPower: 40 }
];

const enemies = [
  { name: "Гоблін", hp: 80, attackPower: 15 },
  { name: "Орк", hp: 200, attackPower: 30 }
];

const inventory = ["посох землі", "зілля мани", "меч", "щит", "зілля здоровья"];

function randomDamage(baseDamage) {
  const delta = Math.floor(Math.random() * 21) - 10; // от -10 до +10
  const dmg = baseDamage + delta;
  return dmg > 0 ? dmg : 1; 
}

function getAlive(team) {
  return team.filter(unit => unit.hp > 0);
}

function showStatus() {
  console.log("=== СТАТУС БИТВИ ===");
  console.log("Команда гравця:");
  for (const unit of party) {
    console.log(`  - ${unit.name}: ${unit.hp} HP (база ${unit.attackPower} ±10)`);
  }
  console.log("Вороги:");
  for (const enemy of enemies) {
    console.log(`  - ${enemy.name}: ${enemy.hp} HP (база ${enemy.attackPower} ±10)`);
  }
  console.log(`Спільний інвентар: ${inventory.join(", ")}\n`);
}

function attack(attacker, targets) {
  const aliveTargets = getAlive(targets);
  if (aliveTargets.length === 0) return;

  const target = aliveTargets[0];
  const dmg = randomDamage(attacker.attackPower);

  target.hp -= dmg;
  if (target.hp < 0) target.hp = 0;

  console.log(`${attacker.name} б'є ${target.name} на ${dmg} урону! (HP ${target.name}: ${target.hp})`);
}

function monsterAttack(enemy, targets) {
  attack(enemy, targets);
}

console.log("Гра «Битва з монстрами» (2 на 2)\n");
showStatus();

let round = 1;

while (getAlive(party).length > 0 && getAlive(enemies).length > 0) {
  console.log(`=== Раунд ${round} ===`);

  for (const hero of getAlive(party)) {
    if (getAlive(enemies).length === 0) break;
    attack(hero, enemies);
  }

  for (const enemy of getAlive(enemies)) {
    if (getAlive(party).length === 0) break;
    monsterAttack(enemy, party);
  }

  console.log("");
  round++;
}

showStatus();

if (getAlive(party).length > 0) {
  console.log("🏆 Перемога! Команда гравця вистояла.");
} else {
  console.log("💀 Поразка! Гоблін і Орк виявилися міцнішими.");
}
// LR13 game
