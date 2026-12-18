class Character {
  #hp;

  constructor(name, hp, attackPower) {
    this.name = name;
    this.#hp = hp;
    this.attackPower = attackPower;
  }

  get hp() {
    return this.#hp;
  }

  isAlive() {
    return this.#hp > 0;
  }

  takeDamage(amount) {
    const damage = amount > 0 ? amount : 0;
    this.#hp -= damage;
    if (this.#hp < 0) {
      this.#hp = 0;
    }
  }

  attack(target) {
    console.log(`${this.name} атакує ${target.name}!`);
    target.takeDamage(this.attackPower);
    console.log(`Здоров'я ${target.name}: ${target.hp} HP\n`);
  }

  showStatus() {
    console.log(`Персонаж: ${this.name}`);
    console.log(`Здоров'я: ${this.#hp} HP`);
    console.log(`Сила атаки: ${this.attackPower}\n`);
  }
}

class Player extends Character {
  constructor(name = "Герой", hp = 100, attackPower = 20, inventory = ["меч", "щит", "зілля здоров'я"]) {
    super(name, hp, attackPower);
    this.inventory = inventory;
  }

  showStatus() {
    console.log(`Гравець: ${this.name}`);
    console.log(`Здоров'я: ${this.hp} HP`);
    console.log(`Сила атаки: ${this.attackPower}`);
    console.log(`Інвентар: ${this.inventory.join(", ")}\n`);
  }
}

class Monster extends Character {
  constructor(name = "Гоблін", hp = 80, attackPower = 15) {
    super(name, hp, attackPower);
  }

  showStatus() {
    console.log(`Монстр: ${this.name}`);
    console.log(`Здоров'я: ${this.hp} HP`);
    console.log(`Сила атаки: ${this.attackPower}\n`);
  }
}

console.log("Гра «Битва з монстром» (ООП)\n");

const player = new Player("Герой", 100, 20, ["меч", "щит", "зілля здоров'я"]);
const monster = new Monster("Гоблін", 80, 15);

player.showStatus();
monster.showStatus();

let round = 1;

while (player.isAlive() && monster.isAlive()) {
  console.log(`=== Раунд ${round} ===`);
  player.attack(monster);

  if (!monster.isAlive()) {
    break;
  }

  monster.attack(player);
  round++;
}

if (player.isAlive()) {
  console.log("🏆 Перемога!");
  console.log(`${player.name} переміг монстра!`);
} else {
  console.log("💀 Поразка!");
  console.log(`${monster.name} переміг героя!`);
}
