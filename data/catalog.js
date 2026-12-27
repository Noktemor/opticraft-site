// Generated catalog; change via tools/export_catalog.py or edit values here.
window.GAME_CATALOG = {
  "mobs": [
    {
      "id": "zombie",
      "name": "Zombie",
      "label": "Зомби",
      "category": "Враждебные",
      "health": 20.0,
      "damage": 3.0,
      "model": "zombie_voxel",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [
        "Иммунитет к яду",
        "Иммунитет к регенерации"
      ],
      "features": [
        "Нежить: мгновенное лечение и урон инвертируются"
      ],
      "walk": 1.0,
      "run": 2.8,
      "detect": 16.0,
      "width": 0.6,
      "height": 1.9,
      "reach": 1.6,
      "cooldown": 1.0,
      "swim": false
    },
    {
      "id": "skeleton",
      "name": "Skeleton",
      "label": "Скелет",
      "category": "Враждебные",
      "health": 16.0,
      "damage": 2.0,
      "model": "skeleton_archer",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [
        "Иммунитет к яду",
        "Иммунитет к регенерации"
      ],
      "features": [
        "Нежить: мгновенное лечение и урон инвертируются"
      ],
      "walk": 1.0,
      "run": 2.6,
      "detect": 16.0,
      "width": 0.6,
      "height": 1.9,
      "reach": 16.0,
      "cooldown": 1.2,
      "swim": false
    },
    {
      "id": "ember_scrapper",
      "name": "Ember Scrapper",
      "label": "Угольный налётчик",
      "category": "Враждебные",
      "health": 12.0,
      "damage": 3.0,
      "model": "ember_scrapper",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [],
      "features": [],
      "walk": 1.25,
      "run": 3.65,
      "detect": 16.0,
      "width": 0.43,
      "height": 1.1,
      "reach": 1.4,
      "cooldown": 0.95,
      "swim": false
    },
    {
      "id": "storm_rider",
      "name": "Storm Rider",
      "label": "Грозовой всадник",
      "category": "Враждебные",
      "health": 26.0,
      "damage": 4.0,
      "model": "storm_rider",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [],
      "features": [],
      "walk": 1.02,
      "run": 3.11,
      "detect": 18.0,
      "width": 0.95,
      "height": 2.66,
      "reach": 1.83,
      "cooldown": 1.45,
      "swim": false
    },
    {
      "id": "storm_omen",
      "name": "Storm Omen",
      "label": "Предвестник грозы",
      "category": "Враждебные",
      "health": 1.0,
      "damage": 0,
      "model": "storm_omen",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [],
      "features": [
        "Событие грозового всадника"
      ],
      "walk": 0,
      "run": 0,
      "detect": 0,
      "width": 0.92,
      "height": 1.9,
      "reach": 0,
      "cooldown": 0,
      "swim": false
    },
    {
      "id": "spider",
      "name": "Spider",
      "label": "Паук",
      "category": "Нейтральные",
      "health": 16.0,
      "damage": 2.0,
      "model": "spider",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [
        "Иммунитет к яду"
      ],
      "features": [
        "Днём нейтральный, ночью агрессивный",
        "Лазает по стенам"
      ],
      "walk": 1.2,
      "run": 3.0,
      "detect": 16.0,
      "width": 0.9,
      "height": 0.8,
      "reach": 1.4,
      "cooldown": 1.0,
      "swim": false
    },
    {
      "id": "spore_crawler",
      "name": "Spore Crawler",
      "label": "Spore Crawler",
      "category": "Враждебные",
      "health": 20,
      "damage": 0,
      "model": "spore_crawler",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [],
      "features": [],
      "walk": 0.9,
      "run": 2.15,
      "detect": 18,
      "width": 1.8,
      "height": 1.3,
      "reach": 2.5,
      "cooldown": 1,
      "swim": false
    },
    {
      "id": "rift_scarab",
      "name": "Rift Scarab",
      "label": "Rift Scarab",
      "category": "Враждебные",
      "health": 32,
      "damage": 6,
      "model": "rift_scarab",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [],
      "features": [],
      "walk": 1.25,
      "run": 3.2,
      "detect": 24,
      "width": 1.7,
      "height": 1.15,
      "reach": 2.2,
      "cooldown": 1,
      "swim": false
    },
    {
      "id": "witch",
      "name": "Witch",
      "label": "Ведьма",
      "category": "Враждебные",
      "health": 26,
      "damage": 3,
      "model": "witch",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [
        "Магический урон ×0,15 (снижение на 85%)"
      ],
      "features": [
        "Бросает и пьёт зелья"
      ],
      "walk": 1.0,
      "run": 2.0,
      "detect": 18,
      "width": 0.65,
      "height": 1.95,
      "reach": 8.0,
      "cooldown": 2.5,
      "swim": false
    },
    {
      "id": "slime",
      "name": "Slime",
      "label": "Слизень",
      "category": "Враждебные",
      "health": 12,
      "damage": 3,
      "model": "slime",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [],
      "features": [
        "Малый: 3 HP, 0 урона; средний: 6 HP, 2 урона; большой: 12 HP, 3 урона"
      ],
      "walk": 0.8,
      "run": 2.1,
      "detect": 12,
      "width": 0.9,
      "height": 0.9,
      "reach": 1.35,
      "cooldown": 1,
      "swim": true
    },
    {
      "id": "dusk_harrow",
      "name": "Dusk Harrow",
      "label": "Dusk Harrow",
      "category": "Враждебные",
      "health": 28,
      "damage": 5,
      "model": "dusk_harrow",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [],
      "features": [],
      "walk": 1.4,
      "run": 3.35,
      "detect": 20,
      "width": 1.05,
      "height": 1.55,
      "reach": 1.55,
      "cooldown": 1.15,
      "swim": false
    },
    {
      "id": "emberback",
      "name": "Emberback",
      "label": "Emberback",
      "category": "Враждебные",
      "health": 42,
      "damage": 7,
      "model": "nether_emberback",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [
        "Врождённый иммунитет к огню"
      ],
      "features": [
        "Обитает в Нижнем мире"
      ],
      "walk": 0.72,
      "run": 1.75,
      "detect": 17,
      "width": 1.45,
      "height": 1.65,
      "reach": 1.85,
      "cooldown": 1.55,
      "swim": false
    },
    {
      "id": "bloodroot_fang",
      "name": "Bloodroot Fang",
      "label": "Bloodroot Fang",
      "category": "Враждебные",
      "health": 28,
      "damage": 5,
      "model": "nether_bloodroot_fang",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [],
      "features": [
        "Обитает в Нижнем мире"
      ],
      "walk": 1.2,
      "run": 3.2,
      "detect": 15,
      "width": 1.25,
      "height": 1.38,
      "reach": 1.75,
      "cooldown": 0.95,
      "swim": false
    },
    {
      "id": "azure_phantom",
      "name": "Azure Phantom",
      "label": "Azure Phantom",
      "category": "Враждебные",
      "health": 24,
      "damage": 4,
      "model": "nether_azure_phantom",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [],
      "features": [
        "Обитает в Нижнем мире"
      ],
      "walk": 1.45,
      "run": 3.0,
      "detect": 21,
      "width": 0.95,
      "height": 1.85,
      "reach": 1.65,
      "cooldown": 0.9,
      "swim": false
    },
    {
      "id": "echo_wailer",
      "name": "Echo Wailer",
      "label": "Echo Wailer",
      "category": "Враждебные",
      "health": 22,
      "damage": 3,
      "model": "nether_echo_wailer",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [],
      "features": [
        "Обитает в Нижнем мире"
      ],
      "walk": 1.0,
      "run": 2.3,
      "detect": 25,
      "width": 0.72,
      "height": 1.92,
      "reach": 15.5,
      "cooldown": 2.35,
      "swim": false
    },
    {
      "id": "basalt_hopper",
      "name": "Basalt Hopper",
      "label": "Basalt Hopper",
      "category": "Враждебные",
      "health": 30,
      "damage": 6,
      "model": "nether_basalt_hopper",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [
        "Врождённый иммунитет к огню"
      ],
      "features": [
        "Обитает в Нижнем мире"
      ],
      "walk": 0.9,
      "run": 3.4,
      "detect": 19,
      "width": 1.25,
      "height": 1.25,
      "reach": 1.7,
      "cooldown": 1.1,
      "swim": false
    },
    {
      "id": "heathwatch_weaver",
      "name": "Heathwatch Weaver",
      "label": "Ткач вереска",
      "category": "Враждебные",
      "health": 24.0,
      "damage": 4.0,
      "model": "heathwatch_weaver",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [],
      "features": [],
      "walk": 0.64,
      "run": 2.05,
      "detect": 14.0,
      "width": 0.72,
      "height": 1.72,
      "reach": 9.0,
      "cooldown": 3.5,
      "swim": false
    },
    {
      "id": "heathwatch_guard",
      "name": "Forest Guard",
      "label": "Лесной страж",
      "category": "Враждебные",
      "health": 24.0,
      "damage": 6.0,
      "model": "heathwatch_guard",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [],
      "features": [],
      "walk": 0.85,
      "run": 3.05,
      "detect": 17.0,
      "width": 0.76,
      "height": 1.76,
      "reach": 1.72,
      "cooldown": 1.2,
      "swim": false
    },
    {
      "id": "heathwatch_wisp",
      "name": "Rune Wisp",
      "label": "Рунический дух",
      "category": "Враждебные",
      "health": 6.0,
      "damage": 3.0,
      "model": "heathwatch_wisp",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [],
      "features": [],
      "walk": 1.0,
      "run": 3.35,
      "detect": 12.0,
      "width": 0.42,
      "height": 0.55,
      "reach": 1.02,
      "cooldown": 1.2,
      "swim": false
    },
    {
      "id": "stone_borer",
      "name": "Stone Borer",
      "label": "Камнеед",
      "category": "Враждебные",
      "health": 6.0,
      "damage": 2.0,
      "model": "stone_borer",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [],
      "features": [],
      "walk": 1.65,
      "run": 2.8,
      "detect": 10.0,
      "width": 0.58,
      "height": 0.33,
      "reach": 0.95,
      "cooldown": 0.95,
      "swim": false
    },
    {
      "id": "young_zombie",
      "name": "Young Zombie",
      "label": "Маленький зомби",
      "category": "Враждебные",
      "health": 20.0,
      "damage": 3.0,
      "model": "zombie_voxel",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [
        "Иммунитет к яду",
        "Иммунитет к регенерации"
      ],
      "features": [
        "Уменьшенный и более быстрый вариант зомби"
      ],
      "walk": 1.0,
      "run": 2.8,
      "detect": 16.0,
      "width": 0.6,
      "height": 1.9,
      "reach": 1.6,
      "cooldown": 1.0,
      "swim": false
    },
    {
      "id": "dune_worn",
      "name": "Dune Worn",
      "label": "Суховей",
      "category": "Враждебные",
      "health": 20.0,
      "damage": 3.0,
      "model": "dune_worn",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [
        "Иммунитет к яду",
        "Иммунитет к регенерации"
      ],
      "features": [
        "Нежить: мгновенное лечение и урон инвертируются"
      ],
      "walk": 1.0,
      "run": 2.8,
      "detect": 16.0,
      "width": 0.6,
      "height": 1.9,
      "reach": 1.6,
      "cooldown": 1.0,
      "swim": false
    },
    {
      "id": "rime_archer",
      "name": "Rime Archer",
      "label": "Инейный лучник",
      "category": "Враждебные",
      "health": 16.0,
      "damage": 2.0,
      "model": "rime_archer",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [
        "Иммунитет к яду",
        "Иммунитет к регенерации"
      ],
      "features": [
        "Нежить: мгновенное лечение и урон инвертируются"
      ],
      "walk": 1.0,
      "run": 2.6,
      "detect": 16.0,
      "width": 0.6,
      "height": 1.9,
      "reach": 16.0,
      "cooldown": 1.2,
      "swim": false
    },
    {
      "id": "mine_spinner",
      "name": "Mine Spinner",
      "label": "Шахтный нитник",
      "category": "Нейтральные",
      "health": 8,
      "damage": 2,
      "model": "mine_spinner",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [
        "Иммунитет к яду"
      ],
      "features": [
        "Вариант шахтных пауков"
      ],
      "walk": 1,
      "run": 2.65,
      "detect": 12,
      "width": null,
      "height": null,
      "reach": 1.15,
      "cooldown": 1.08,
      "swim": false
    },
    {
      "id": "silkwatch_archer",
      "name": "Silkwatch Archer",
      "label": "Лучник шёлкового дозора",
      "category": "Враждебные",
      "health": 16.0,
      "damage": 2.0,
      "model": "skeleton_archer",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [
        "Иммунитет к яду",
        "Иммунитет к регенерации"
      ],
      "features": [
        "Верхом на пауке"
      ],
      "walk": 1.0,
      "run": 2.6,
      "detect": 16.0,
      "width": 0.6,
      "height": 1.9,
      "reach": 16.0,
      "cooldown": 1.2,
      "swim": false
    },
    {
      "id": "web_courser",
      "name": "Web Courser",
      "label": "Паук-верховик",
      "category": "Нейтральные",
      "health": 16.0,
      "damage": 2.0,
      "model": "spider",
      "source": "src/entities/hostile/Hostile_Mob.cpp",
      "resistances": [
        "Иммунитет к яду"
      ],
      "features": [
        "Ездовой паук шёлкового дозора"
      ],
      "walk": 1.2,
      "run": 3.0,
      "detect": 16.0,
      "width": 0.9,
      "height": 0.8,
      "reach": 1.4,
      "cooldown": 1.0,
      "swim": false
    },
    {
      "id": "desert_scorpion",
      "name": "Desert Scorpion",
      "label": "Пустынный скорпион",
      "category": "Враждебные",
      "health": 40,
      "damage": 4,
      "model": "desert_scorpion",
      "source": "src/entities/hostile/Scorpion_Rules.h",
      "resistances": [
        "Иммунитет к яду"
      ],
      "features": [
        "Чередует удар клешнями и жалом"
      ],
      "walk": 1.3,
      "run": 3.2,
      "detect": 16,
      "width": 2.48,
      "height": 1,
      "reach": 1.75,
      "cooldown": 1.1,
      "swim": false
    },
    {
      "id": "stone_scorpion",
      "name": "Stone Scorpion",
      "label": "Каменный скорпион",
      "category": "Враждебные",
      "health": 50,
      "damage": 5,
      "model": "stone_scorpion",
      "source": "src/entities/hostile/Scorpion_Rules.h",
      "resistances": [
        "Иммунитет к яду"
      ],
      "features": [
        "Чередует удар клешнями и жалом"
      ],
      "walk": 1.2,
      "run": 3.0,
      "detect": 16,
      "width": 2.48,
      "height": 1,
      "reach": 1.75,
      "cooldown": 1.2,
      "swim": false
    },
    {
      "id": "giant_desert_scorpion",
      "name": "Giant Desert Scorpion",
      "label": "Гигантский пустынный скорпион",
      "category": "Враждебные",
      "health": 120,
      "damage": 8,
      "model": "desert_scorpion",
      "source": "src/entities/hostile/Scorpion_Rules.h",
      "resistances": [
        "Иммунитет к яду"
      ],
      "features": [
        "Чередует удар клешнями и жалом"
      ],
      "walk": 1.15,
      "run": 3.15,
      "detect": 20,
      "width": 4.96,
      "height": 2,
      "reach": 3.25,
      "cooldown": 1.45,
      "swim": false
    },
    {
      "id": "giant_stone_scorpion",
      "name": "Giant Stone Scorpion",
      "label": "Гигантский каменный скорпион",
      "category": "Враждебные",
      "health": 150,
      "damage": 9,
      "model": "stone_scorpion",
      "source": "src/entities/hostile/Scorpion_Rules.h",
      "resistances": [
        "Иммунитет к яду"
      ],
      "features": [
        "Чередует удар клешнями и жалом"
      ],
      "walk": 1.1,
      "run": 2.95,
      "detect": 20,
      "width": 4.96,
      "height": 2,
      "reach": 3.25,
      "cooldown": 1.5,
      "swim": false
    },
    {
      "id": "scorpion_boss",
      "name": "Scorpion King",
      "label": "Царь скорпионов",
      "category": "Боссы",
      "health": 420,
      "damage": 15,
      "model": "scorpion_boss",
      "source": "src/entities/hostile/Scorpion_Rules.h",
      "resistances": [
        "Иммунитет к яду"
      ],
      "features": [
        "Чередует удар клешнями и жалом"
      ],
      "walk": 0.95,
      "run": 2.85,
      "detect": 28,
      "width": 9.92,
      "height": 4,
      "reach": 5.85,
      "cooldown": 2.1,
      "swim": false
    },
    {
      "id": "cow",
      "name": "Cow",
      "label": "Корова",
      "category": "Мирные",
      "health": 10.0,
      "damage": 0,
      "model": "cow",
      "source": "src/entities/animals/Passive_Animal.cpp",
      "resistances": [],
      "features": [
        "Размножение; корм: Wheat",
        "Убегает после удара"
      ],
      "walk": 1.0,
      "width": 0.9,
      "height": 1.3,
      "swim": true
    },
    {
      "id": "sheep",
      "name": "Sheep",
      "label": "Овца",
      "category": "Мирные",
      "health": 8.0,
      "damage": 0,
      "model": "sheep",
      "source": "src/entities/animals/Passive_Animal.cpp",
      "resistances": [],
      "features": [
        "Размножение; корм: Wheat",
        "Убегает после удара"
      ],
      "walk": 0.9,
      "width": 0.8,
      "height": 1.1,
      "swim": true
    },
    {
      "id": "chicken",
      "name": "Chicken",
      "label": "Курица",
      "category": "Мирные",
      "health": 4.0,
      "damage": 0,
      "model": "chicken",
      "source": "src/entities/animals/Passive_Animal.cpp",
      "resistances": [],
      "features": [
        "Размножение; корм: Wheat Seeds",
        "Убегает после удара"
      ],
      "walk": 1.6,
      "width": 0.45,
      "height": 0.75,
      "swim": true
    },
    {
      "id": "fish",
      "name": "Fish",
      "label": "Рыба",
      "category": "Мирные",
      "health": 4,
      "damage": null,
      "model": "fish",
      "source": "src/mobs/Aquatic_Mob.h",
      "resistances": [],
      "features": [],
      "height": 0.35,
      "walk": 2.1,
      "habitat": "Вода"
    },
    {
      "id": "jellyfish",
      "name": "Jellyfish",
      "label": "Медуза",
      "category": "Нейтральные",
      "health": 6,
      "damage": "2–6",
      "model": "jellyfish",
      "source": "src/mobs/Aquatic_Mob.h",
      "resistances": [],
      "features": [
        "Урон при контакте растёт от числа железных частей брони"
      ],
      "height": 0.85,
      "walk": 0.55,
      "habitat": "Вода"
    },
    {
      "id": "dolphin",
      "name": "Dolphin",
      "label": "Дельфин",
      "category": "Мирные",
      "health": 16,
      "damage": null,
      "model": "dolphin",
      "source": "src/mobs/Aquatic_Mob.h",
      "resistances": [],
      "features": [],
      "height": 0.62,
      "walk": 4.2,
      "habitat": "Вода"
    },
    {
      "id": "squid",
      "name": "Squid",
      "label": "Спрут",
      "category": "Мирные",
      "health": 8,
      "damage": null,
      "model": "squid",
      "source": "src/mobs/Aquatic_Mob.h",
      "resistances": [],
      "features": [],
      "height": 0.95,
      "walk": 1.1,
      "habitat": "Вода"
    },
    {
      "id": "turtle",
      "name": "Turtle",
      "label": "Черепаха",
      "category": "Мирные",
      "health": 12,
      "damage": null,
      "model": "turtle",
      "source": "src/mobs/Aquatic_Mob.h",
      "resistances": [],
      "features": [],
      "height": 0.42,
      "walk": 0.85,
      "habitat": "Вода"
    },
    {
      "id": "axolotl",
      "name": "Axolotl",
      "label": "Аксолотль",
      "category": "Мирные",
      "health": 8,
      "damage": null,
      "model": "axolotl",
      "source": "src/mobs/Aquatic_Mob.h",
      "resistances": [],
      "features": [],
      "height": 0.35,
      "walk": 1.4,
      "habitat": "Вода"
    },
    {
      "id": "cat",
      "name": "Cat",
      "label": "Кошка",
      "category": "Мирные",
      "health": 10,
      "damage": null,
      "model": "cat",
      "source": "src/mobs/Aquatic_Mob.h",
      "resistances": [],
      "features": [
        "Можно приручить"
      ],
      "height": 0.75,
      "walk": 2.1,
      "habitat": "Суша"
    },
    {
      "id": "dog",
      "name": "Dog",
      "label": "Собака",
      "category": "Нейтральные",
      "health": 12,
      "damage": null,
      "model": "dog",
      "source": "src/mobs/Aquatic_Mob.h",
      "resistances": [],
      "features": [
        "Можно приручить"
      ],
      "height": 0.85,
      "walk": 2.5,
      "habitat": "Суша"
    },
    {
      "id": "rabbit",
      "name": "Rabbit",
      "label": "Кролик",
      "category": "Мирные",
      "health": 5,
      "damage": null,
      "model": "rabbit",
      "source": "src/mobs/Aquatic_Mob.h",
      "resistances": [],
      "features": [],
      "height": 0.69,
      "walk": 2.3,
      "habitat": "Суша"
    },
    {
      "id": "giant_jellyfish",
      "name": "Giant Jellyfish",
      "label": "Гигантская медуза",
      "category": "Нейтральные",
      "health": 24,
      "damage": "4–8",
      "model": "giant_jellyfish",
      "source": "src/mobs/Aquatic_Mob.h",
      "resistances": [],
      "features": [
        "Урон при контакте растёт от числа железных частей брони"
      ],
      "height": 2.0,
      "walk": 0.65,
      "habitat": "Вода"
    },
    {
      "id": "slime_jellyfish",
      "name": "Slime Jellyfish",
      "label": "Слизневая медуза",
      "category": "Мирные",
      "health": 40,
      "damage": null,
      "model": "slime_jellyfish",
      "source": "src/mobs/Aquatic_Mob.h",
      "resistances": [],
      "features": [],
      "height": 3.0,
      "walk": 2.0,
      "habitat": "Воздух"
    },
    {
      "id": "ashen_wolf",
      "name": "Ashen Wolf",
      "label": "Пепельный волк",
      "category": "Нейтральные",
      "health": 16,
      "damage": 4,
      "model": "ashen_wolf",
      "source": "src/mobs/Aquatic_Mob.h; src/mobs/Wild_Predation.h",
      "resistances": [],
      "features": [
        "Приручается; охотится на животных и скелетов, отвечает на угрозу.",
        "Указан урон охоты из Wild_Predation."
      ],
      "height": 0.95,
      "walk": 2.9,
      "habitat": "Суша"
    },
    {
      "id": "dappled_ocelot",
      "name": "Dappled Ocelot",
      "label": "Пятнистый оцелот",
      "category": "Мирные",
      "health": 10,
      "damage": 3,
      "model": "dappled_ocelot",
      "source": "src/mobs/Aquatic_Mob.h; src/mobs/Wild_Predation.h",
      "resistances": [],
      "features": [
        "Охотится на мелких животных; указан урон охоты."
      ],
      "height": 0.7,
      "walk": 3.2,
      "habitat": "Суша"
    },
    {
      "id": "crested_whistler",
      "name": "Crested Whistler",
      "label": "Хохлатый свистун",
      "category": "Мирные",
      "health": 6,
      "damage": null,
      "model": "crested_whistler",
      "source": "src/mobs/Aquatic_Mob.h",
      "resistances": [],
      "features": [
        "Можно приручить"
      ],
      "height": 0.68,
      "walk": 3.6,
      "habitat": "Птица"
    },
    {
      "id": "sporeback",
      "name": "Sporeback",
      "label": "Грибная корова",
      "category": "Мирные",
      "health": 10,
      "damage": null,
      "model": "sporeback",
      "source": "src/mobs/Aquatic_Mob.h",
      "resistances": [],
      "features": [],
      "height": 0.88,
      "walk": 1.25,
      "habitat": "Суша"
    },
    {
      "id": "bat",
      "name": "Bat",
      "label": "Летучая мышь",
      "category": "Мирные",
      "health": 6,
      "damage": null,
      "model": "bat",
      "source": "src/mobs/Aquatic_Mob.h",
      "resistances": [],
      "features": [],
      "height": 0.52,
      "walk": 2.3,
      "habitat": "Пещеры"
    },
    {
      "id": "llama",
      "name": "Llama",
      "label": "Лама",
      "category": "Нейтральные",
      "health": 20,
      "damage": null,
      "model": "llama",
      "source": "src/mobs/Aquatic_Mob.h",
      "resistances": [],
      "features": [
        "Можно приручить",
        "Переносит груз"
      ],
      "height": 2.18,
      "walk": 2.1,
      "habitat": "Суша"
    },
    {
      "id": "honey_badger",
      "name": "Honey Badger",
      "label": "Медоед",
      "category": "Нейтральные",
      "health": 100.0,
      "damage": 7.0,
      "model": "honey_badger",
      "source": "src/mobs/Aquatic_Mob.h; src/mobs/Honey_Badger_Rules.h",
      "resistances": [
        "Иммунитет к яду",
        "Физический урон ×0,40 (−60%)",
        "Урон от падения ×0,20 (−80%)"
      ],
      "features": [
        "Автономная боевая логика.",
        "При отдыхе восстанавливает здоровье; скорость восстановления 4 HP/с."
      ],
      "height": 0.5,
      "walk": 1.7,
      "habitat": "Суша"
    },
    {
      "id": "boss_colossus",
      "name": "Stone Colossus",
      "label": "Каменный колосс",
      "category": "Боссы",
      "health": 200.0,
      "damage": "7–12",
      "model": "zombie",
      "source": "src/mobs/Boss.cpp",
      "resistances": [],
      "features": [
        "Удары по 7–12 HP; двойной взмах состоит из двух контактов."
      ]
    },
    {
      "id": "boss_stalker",
      "name": "Shadow Stalker",
      "label": "Теневой преследователь",
      "category": "Боссы",
      "health": 120.0,
      "damage": "5–6",
      "model": "skeleton",
      "source": "src/mobs/Boss.cpp",
      "resistances": [],
      "features": [
        "Телепортируется и применяет комбинации ударов."
      ]
    },
    {
      "id": "boss_knight",
      "name": "Knight",
      "label": "Рыцарь",
      "category": "Боссы",
      "health": 1200.0,
      "damage": "13–43",
      "model": "knight",
      "source": "src/mobs/Boss.cpp; src/mobs/Knight_Ai.cpp",
      "resistances": [],
      "features": [
        "Урон за контакт зависит от техники: взмах 19; двойной взмах 14 за контакт; удар в землю 29; таран 28; прыжок 34; ударная волна 32; вращение 13; ярость 43.",
        "Учитываются отдельные окна атаки и фазы."
      ]
    },
    {
      "id": "boss_moon",
      "name": "Принцесса Луны",
      "label": "Принцесса Луны",
      "category": "Боссы",
      "health": 300.0,
      "damage": "7–10",
      "model": "moon_princess",
      "source": "src/mobs/Boss.cpp; src/mobs/Celestial_Boss_Rules.h",
      "resistances": [
        "Ядро неуязвимо при живых спутниках"
      ],
      "features": [
        "Ветряные клинки: 7, 8 или 10 HP.",
        "Базовое здоровье ядра; спутники имеют отдельное здоровье."
      ]
    },
    {
      "id": "boss_sun",
      "name": "Принцесса Солнца",
      "label": "Принцесса Солнца",
      "category": "Боссы",
      "health": 250.0,
      "damage": "4–14",
      "model": "sun_princess",
      "source": "src/mobs/Boss.cpp; src/mobs/Boss_Choreography.h",
      "resistances": [],
      "features": [
        "Диапазон до модификатора sun_power; отдельные приёмы и фазы.",
        "Руки можно уничтожать; ядро доступно для нанесения урона."
      ]
    },
    {
      "id": "boss_watch",
      "name": "Rift Watch",
      "label": "Страж Разлома",
      "category": "Боссы",
      "health": 144.0,
      "damage": "5–7",
      "model": "rift_watch",
      "source": "src/mobs/Boss.cpp",
      "resistances": [],
      "features": [
        "Урон 5 HP; при половине здоровья и ниже — 7 HP."
      ]
    },
    {
      "id": "pig",
      "name": "Pig",
      "label": "Свинья",
      "category": "Мирные",
      "health": 10.0,
      "damage": 0,
      "model": "pig",
      "source": "src/utils/configs/Config_Mobs.h",
      "resistances": [],
      "features": [
        "Можно оседлать"
      ]
    },
    {
      "id": "horse",
      "name": "Horse",
      "label": "Лошадь",
      "category": "Нейтральные",
      "health": 20.0,
      "damage": "3–10",
      "model": "horse",
      "source": "src/entities/animals/Horse.h + Equine_Attribute_Profile.h",
      "resistances": [],
      "features": [
        "Базовое здоровье; обычные особи имеют индивидуальный профиль 15–28 HP",
        "Урон зависит от скорости"
      ]
    },
    {
      "id": "pack_donkey",
      "name": "Pack Donkey",
      "label": "Вьючный ослик",
      "category": "Нейтральные",
      "health": 20.0,
      "damage": "3–10",
      "model": "pack_donkey",
      "source": "src/entities/animals/Horse.h + Equine_Attribute_Profile.h",
      "resistances": [],
      "features": [
        "Базовое здоровье; обычные особи имеют индивидуальный профиль 15–28 HP",
        "Урон зависит от скорости",
        "Может переносить груз"
      ]
    },
    {
      "id": "mule",
      "name": "Mule",
      "label": "Мул",
      "category": "Нейтральные",
      "health": 20.0,
      "damage": "3–10",
      "model": "pack_mule",
      "source": "src/entities/animals/Horse.h + Equine_Attribute_Profile.h",
      "resistances": [],
      "features": [
        "Базовое здоровье; обычные особи имеют индивидуальный профиль 15–28 HP",
        "Урон зависит от скорости",
        "Может переносить груз"
      ]
    },
    {
      "id": "storm_horse",
      "name": "Storm Horse",
      "label": "Грозовая лошадь",
      "category": "Нейтральные",
      "health": 20.0,
      "damage": null,
      "model": "storm_omen",
      "source": "src/entities/animals/Horse.h + Equine_Attribute_Profile.h",
      "resistances": [],
      "features": [
        "Базовое здоровье; обычные особи имеют индивидуальный профиль 15–28 HP",
        "Урон зависит от скорости"
      ]
    },
    {
      "id": "villager",
      "name": "Villager",
      "label": "Житель",
      "category": "Мирные",
      "health": 20,
      "damage": null,
      "model": "villager_farmer",
      "source": "src/mobs/village/Village_System.h/.cpp",
      "resistances": [],
      "features": [
        "Торгует; профессии и возраст"
      ]
    },
    {
      "id": "goblin",
      "name": "Goblin Villager",
      "label": "Гоблин",
      "category": "Мирные",
      "health": 20,
      "damage": null,
      "model": "villager_goblin",
      "source": "src/mobs/village/Village_System.h/.cpp",
      "resistances": [],
      "features": [
        "Наследие гоблинов"
      ]
    },
    {
      "id": "fishfolk",
      "name": "Fishfolk Villager",
      "label": "Рыболюд",
      "category": "Мирные",
      "health": 20,
      "damage": null,
      "model": "villager_fishfolk",
      "source": "src/mobs/village/Village_System.h/.cpp",
      "resistances": [],
      "features": [
        "Наследие рыболюдей"
      ]
    },
    {
      "id": "duskbound",
      "name": "Duskbound Villager",
      "label": "Проклятый житель",
      "category": "Враждебные",
      "health": 14,
      "damage": "2–3",
      "model": "villager_duskbound",
      "source": "src/mobs/village/Village_System.h/.cpp",
      "resistances": [],
      "features": [
        "Проклятый житель; возможное лечение"
      ]
    },
    {
      "id": "iron_golem",
      "name": "Iron Golem",
      "label": "Железный голем",
      "category": "Нейтральные",
      "health": 100,
      "damage": 12,
      "model": "iron_golem",
      "source": "src/mobs/village/Village_System.h/.cpp",
      "resistances": [],
      "features": [
        "Защищает деревню"
      ]
    },
    {
      "id": "snow_guardian",
      "name": "Snow Guardian",
      "label": "Снежный страж",
      "category": "Нейтральные",
      "health": 4,
      "damage": null,
      "model": "snow_guardian",
      "source": "src/mobs/village/Village_System.h/.cpp",
      "resistances": [],
      "features": [
        "Вариант голема"
      ]
    },
    {
      "id": "snow_aurochs",
      "name": "Snow Aurochs",
      "label": "Снежный тур",
      "category": "Нейтральные",
      "health": 24.0,
      "damage": 3,
      "model": "snow_aurochs",
      "source": "src/mobs/Cold_Family_Rules.h",
      "resistances": [],
      "features": [
        "Защищает телёнка"
      ]
    },
    {
      "id": "snow_aurochs_calf",
      "name": "Snow Aurochs Calf",
      "label": "Телёнок снежного тура",
      "category": "Мирные",
      "health": 10.0,
      "damage": null,
      "model": "snow_aurochs_calf",
      "source": "src/mobs/Cold_Family_Rules.h",
      "resistances": [],
      "features": []
    }
  ],
  "tools": [
    {
      "id": 82,
      "name": "Wooden Pickaxe",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_wooden_pickaxe",
        "side": "tool_wooden_pickaxe",
        "bottom": "tool_wooden_pickaxe"
      },
      "tool": "pickaxe",
      "durability": 59,
      "tool_tier": 1,
      "tool_speed": 2.0,
      "attack_damage": 2.0,
      "attack_cooldown": 0.7,
      "speed_damage_scale": 0.8,
      "label": "Деревянная кирка",
      "sprite": [
        464,
        16,
        16,
        16
      ],
      "category": "Кирки"
    },
    {
      "id": 83,
      "name": "Wooden Axe",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_wooden_axe",
        "side": "tool_wooden_axe",
        "bottom": "tool_wooden_axe"
      },
      "tool": "axe",
      "durability": 59,
      "tool_tier": 1,
      "tool_speed": 2.0,
      "attack_damage": 3.0,
      "attack_cooldown": 0.9,
      "speed_damage_scale": 0.6,
      "label": "Деревянный топор",
      "sprite": [
        480,
        16,
        16,
        16
      ],
      "category": "Топоры"
    },
    {
      "id": 84,
      "name": "Wooden Shovel",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_wooden_shovel",
        "side": "tool_wooden_shovel",
        "bottom": "tool_wooden_shovel"
      },
      "tool": "shovel",
      "durability": 59,
      "tool_tier": 1,
      "tool_speed": 2.0,
      "attack_damage": 1.5,
      "attack_cooldown": 0.8,
      "speed_damage_scale": 0.8,
      "label": "Деревянная лопата",
      "sprite": [
        496,
        16,
        16,
        16
      ],
      "category": "Лопаты"
    },
    {
      "id": 85,
      "name": "Wooden Sword",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_wooden_sword",
        "side": "tool_wooden_sword",
        "bottom": "tool_wooden_sword"
      },
      "tool": "sword",
      "durability": 59,
      "tool_tier": 1,
      "tool_speed": 2.0,
      "attack_damage": 4.0,
      "attack_cooldown": 0.5,
      "speed_damage_scale": 1.0,
      "label": "Деревянный меч",
      "sprite": [
        512,
        16,
        16,
        16
      ],
      "category": "Мечи"
    },
    {
      "id": 86,
      "name": "Wooden Hoe",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_wooden_hoe",
        "side": "tool_wooden_hoe",
        "bottom": "tool_wooden_hoe"
      },
      "tool": "hoe",
      "durability": 59,
      "tool_tier": 1,
      "tool_speed": 2.0,
      "attack_damage": 1.0,
      "attack_cooldown": 0.4,
      "speed_damage_scale": 1.2,
      "label": "Деревянная мотыга",
      "sprite": [
        528,
        16,
        16,
        16
      ],
      "category": "Мотыги"
    },
    {
      "id": 87,
      "name": "Stone Pickaxe",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_stone_pickaxe",
        "side": "tool_stone_pickaxe",
        "bottom": "tool_stone_pickaxe"
      },
      "tool": "pickaxe",
      "durability": 131,
      "tool_tier": 2,
      "tool_speed": 4.0,
      "attack_damage": 3.0,
      "attack_cooldown": 0.7,
      "speed_damage_scale": 0.8,
      "label": "Каменная кирка",
      "sprite": [
        544,
        16,
        16,
        16
      ],
      "category": "Кирки"
    },
    {
      "id": 88,
      "name": "Stone Axe",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_stone_axe",
        "side": "tool_stone_axe",
        "bottom": "tool_stone_axe"
      },
      "tool": "axe",
      "durability": 131,
      "tool_tier": 2,
      "tool_speed": 4.0,
      "attack_damage": 4.0,
      "attack_cooldown": 0.9,
      "speed_damage_scale": 0.6,
      "label": "Каменный топор",
      "sprite": [
        560,
        16,
        16,
        16
      ],
      "category": "Топоры"
    },
    {
      "id": 89,
      "name": "Stone Shovel",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_stone_shovel",
        "side": "tool_stone_shovel",
        "bottom": "tool_stone_shovel"
      },
      "tool": "shovel",
      "durability": 131,
      "tool_tier": 2,
      "tool_speed": 4.0,
      "attack_damage": 2.0,
      "attack_cooldown": 0.8,
      "speed_damage_scale": 0.8,
      "label": "Каменная лопата",
      "sprite": [
        576,
        16,
        16,
        16
      ],
      "category": "Лопаты"
    },
    {
      "id": 90,
      "name": "Stone Sword",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_stone_sword",
        "side": "tool_stone_sword",
        "bottom": "tool_stone_sword"
      },
      "tool": "sword",
      "durability": 131,
      "tool_tier": 2,
      "tool_speed": 4.0,
      "attack_damage": 5.0,
      "attack_cooldown": 0.5,
      "speed_damage_scale": 1.0,
      "label": "Каменный меч",
      "sprite": [
        592,
        16,
        16,
        16
      ],
      "category": "Мечи"
    },
    {
      "id": 91,
      "name": "Stone Hoe",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_stone_hoe",
        "side": "tool_stone_hoe",
        "bottom": "tool_stone_hoe"
      },
      "tool": "hoe",
      "durability": 131,
      "tool_tier": 2,
      "tool_speed": 4.0,
      "attack_damage": 1.0,
      "attack_cooldown": 0.4,
      "speed_damage_scale": 1.2,
      "label": "Каменная мотыга",
      "sprite": [
        608,
        16,
        16,
        16
      ],
      "category": "Мотыги"
    },
    {
      "id": 92,
      "name": "Iron Pickaxe",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_iron_pickaxe",
        "side": "tool_iron_pickaxe",
        "bottom": "tool_iron_pickaxe"
      },
      "tool": "pickaxe",
      "durability": 250,
      "tool_tier": 3,
      "tool_speed": 6.0,
      "attack_damage": 4.0,
      "attack_cooldown": 0.7,
      "speed_damage_scale": 0.8,
      "label": "Железная кирка",
      "sprite": [
        624,
        16,
        16,
        16
      ],
      "category": "Кирки"
    },
    {
      "id": 93,
      "name": "Iron Axe",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_iron_axe",
        "side": "tool_iron_axe",
        "bottom": "tool_iron_axe"
      },
      "tool": "axe",
      "durability": 250,
      "tool_tier": 3,
      "tool_speed": 6.0,
      "attack_damage": 5.0,
      "attack_cooldown": 0.9,
      "speed_damage_scale": 0.6,
      "label": "Железный топор",
      "sprite": [
        640,
        16,
        16,
        16
      ],
      "category": "Топоры"
    },
    {
      "id": 94,
      "name": "Iron Shovel",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_iron_shovel",
        "side": "tool_iron_shovel",
        "bottom": "tool_iron_shovel"
      },
      "tool": "shovel",
      "durability": 250,
      "tool_tier": 3,
      "tool_speed": 6.0,
      "attack_damage": 2.5,
      "attack_cooldown": 0.8,
      "speed_damage_scale": 0.8,
      "label": "Железная лопата",
      "sprite": [
        656,
        16,
        16,
        16
      ],
      "category": "Лопаты"
    },
    {
      "id": 95,
      "name": "Iron Sword",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_iron_sword",
        "side": "tool_iron_sword",
        "bottom": "tool_iron_sword"
      },
      "tool": "sword",
      "durability": 250,
      "tool_tier": 3,
      "tool_speed": 6.0,
      "attack_damage": 6.0,
      "attack_cooldown": 0.5,
      "speed_damage_scale": 1.0,
      "label": "Железный меч",
      "sprite": [
        672,
        16,
        16,
        16
      ],
      "category": "Мечи"
    },
    {
      "id": 96,
      "name": "Iron Hoe",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_iron_hoe",
        "side": "tool_iron_hoe",
        "bottom": "tool_iron_hoe"
      },
      "tool": "hoe",
      "durability": 250,
      "tool_tier": 3,
      "tool_speed": 6.0,
      "attack_damage": 1.0,
      "attack_cooldown": 0.4,
      "speed_damage_scale": 1.2,
      "label": "Железная мотыга",
      "sprite": [
        688,
        16,
        16,
        16
      ],
      "category": "Мотыги"
    },
    {
      "id": 97,
      "name": "Diamond Pickaxe",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_diamond_pickaxe",
        "side": "tool_diamond_pickaxe",
        "bottom": "tool_diamond_pickaxe"
      },
      "tool": "pickaxe",
      "durability": 1561,
      "tool_tier": 4,
      "tool_speed": 8.0,
      "attack_damage": 5.0,
      "attack_cooldown": 0.7,
      "speed_damage_scale": 0.8,
      "label": "Алмазная кирка",
      "sprite": [
        704,
        16,
        16,
        16
      ],
      "category": "Кирки"
    },
    {
      "id": 98,
      "name": "Diamond Axe",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_diamond_axe",
        "side": "tool_diamond_axe",
        "bottom": "tool_diamond_axe"
      },
      "tool": "axe",
      "durability": 1561,
      "tool_tier": 4,
      "tool_speed": 8.0,
      "attack_damage": 6.0,
      "attack_cooldown": 0.9,
      "speed_damage_scale": 0.6,
      "label": "Алмазный топор",
      "sprite": [
        720,
        16,
        16,
        16
      ],
      "category": "Топоры"
    },
    {
      "id": 99,
      "name": "Diamond Shovel",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_diamond_shovel",
        "side": "tool_diamond_shovel",
        "bottom": "tool_diamond_shovel"
      },
      "tool": "shovel",
      "durability": 1561,
      "tool_tier": 4,
      "tool_speed": 8.0,
      "attack_damage": 3.0,
      "attack_cooldown": 0.8,
      "speed_damage_scale": 0.8,
      "label": "Алмазная лопата",
      "sprite": [
        736,
        16,
        16,
        16
      ],
      "category": "Лопаты"
    },
    {
      "id": 100,
      "name": "Diamond Sword",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_diamond_sword",
        "side": "tool_diamond_sword",
        "bottom": "tool_diamond_sword"
      },
      "tool": "sword",
      "durability": 1561,
      "tool_tier": 4,
      "tool_speed": 8.0,
      "attack_damage": 7.0,
      "attack_cooldown": 0.5,
      "speed_damage_scale": 1.0,
      "label": "Алмазный меч",
      "sprite": [
        752,
        16,
        16,
        16
      ],
      "category": "Мечи"
    },
    {
      "id": 101,
      "name": "Diamond Hoe",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_diamond_hoe",
        "side": "tool_diamond_hoe",
        "bottom": "tool_diamond_hoe"
      },
      "tool": "hoe",
      "durability": 1561,
      "tool_tier": 4,
      "tool_speed": 8.0,
      "attack_damage": 1.0,
      "attack_cooldown": 0.4,
      "speed_damage_scale": 1.2,
      "label": "Алмазная мотыга",
      "sprite": [
        768,
        16,
        16,
        16
      ],
      "category": "Мотыги"
    },
    {
      "id": 102,
      "name": "Iron Helmet",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "armor_iron_helmet",
        "side": "armor_iron_helmet",
        "bottom": "armor_iron_helmet"
      },
      "armor_slot": "head",
      "armor_points": 2,
      "durability": 165,
      "label": "Iron Helmet",
      "sprite": [
        784,
        16,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 103,
      "name": "Iron Chestplate",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "armor_iron_chestplate",
        "side": "armor_iron_chestplate",
        "bottom": "armor_iron_chestplate"
      },
      "armor_slot": "chest",
      "armor_points": 6,
      "durability": 240,
      "label": "Iron Chestplate",
      "sprite": [
        800,
        16,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 104,
      "name": "Iron Leggings",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "armor_iron_leggings",
        "side": "armor_iron_leggings",
        "bottom": "armor_iron_leggings"
      },
      "armor_slot": "legs",
      "armor_points": 5,
      "durability": 225,
      "label": "Iron Leggings",
      "sprite": [
        816,
        16,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 105,
      "name": "Iron Boots",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "armor_iron_boots",
        "side": "armor_iron_boots",
        "bottom": "armor_iron_boots"
      },
      "armor_slot": "feet",
      "armor_points": 2,
      "durability": 195,
      "label": "Iron Boots",
      "sprite": [
        832,
        16,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 106,
      "name": "Wooden Knife",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_wooden_knife",
        "side": "tool_wooden_knife",
        "bottom": "tool_wooden_knife"
      },
      "tool": "weapon",
      "durability": 44,
      "tool_tier": 1,
      "attack_damage": 2.0,
      "attack_cooldown": 0.2,
      "speed_damage_scale": 0.5,
      "label": "Wooden Knife",
      "sprite": [
        848,
        16,
        16,
        16
      ],
      "category": "Оружие"
    },
    {
      "id": 107,
      "name": "Stone Knife",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_stone_knife",
        "side": "tool_stone_knife",
        "bottom": "tool_stone_knife"
      },
      "tool": "weapon",
      "durability": 98,
      "tool_tier": 2,
      "attack_damage": 2.5,
      "attack_cooldown": 0.2,
      "speed_damage_scale": 0.5,
      "label": "Stone Knife",
      "sprite": [
        864,
        16,
        16,
        16
      ],
      "category": "Оружие"
    },
    {
      "id": 108,
      "name": "Iron Knife",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_iron_knife",
        "side": "tool_iron_knife",
        "bottom": "tool_iron_knife"
      },
      "tool": "weapon",
      "durability": 188,
      "tool_tier": 3,
      "attack_damage": 3.0,
      "attack_cooldown": 0.2,
      "speed_damage_scale": 0.5,
      "label": "Iron Knife",
      "sprite": [
        880,
        16,
        16,
        16
      ],
      "category": "Оружие"
    },
    {
      "id": 109,
      "name": "Diamond Knife",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_diamond_knife",
        "side": "tool_diamond_knife",
        "bottom": "tool_diamond_knife"
      },
      "tool": "weapon",
      "durability": 1171,
      "tool_tier": 4,
      "attack_damage": 4.0,
      "attack_cooldown": 0.2,
      "speed_damage_scale": 0.5,
      "label": "Diamond Knife",
      "sprite": [
        896,
        16,
        16,
        16
      ],
      "category": "Оружие"
    },
    {
      "id": 110,
      "name": "Wooden Spear",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_wooden_spear",
        "side": "tool_wooden_spear",
        "bottom": "tool_wooden_spear"
      },
      "tool": "weapon",
      "durability": 71,
      "tool_tier": 1,
      "attack_damage": 3.5,
      "attack_cooldown": 0.8,
      "speed_damage_scale": 1.5,
      "impulse_speed": 9.0,
      "impulse_speed_water": 2.5,
      "impulse_cooldown": 0.5,
      "label": "Wooden Spear",
      "sprite": [
        912,
        16,
        16,
        16
      ],
      "category": "Оружие"
    },
    {
      "id": 111,
      "name": "Stone Spear",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_stone_spear",
        "side": "tool_stone_spear",
        "bottom": "tool_stone_spear"
      },
      "tool": "weapon",
      "durability": 157,
      "tool_tier": 2,
      "attack_damage": 4.5,
      "attack_cooldown": 0.8,
      "speed_damage_scale": 1.5,
      "impulse_speed": 11.0,
      "impulse_speed_water": 3.0,
      "impulse_cooldown": 0.5,
      "label": "Stone Spear",
      "sprite": [
        928,
        16,
        16,
        16
      ],
      "category": "Оружие"
    },
    {
      "id": 112,
      "name": "Iron Spear",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_iron_spear",
        "side": "tool_iron_spear",
        "bottom": "tool_iron_spear"
      },
      "tool": "weapon",
      "durability": 300,
      "tool_tier": 3,
      "attack_damage": 5.5,
      "attack_cooldown": 0.8,
      "speed_damage_scale": 1.5,
      "impulse_speed": 13.0,
      "impulse_speed_water": 3.5,
      "impulse_cooldown": 0.5,
      "label": "Iron Spear",
      "sprite": [
        944,
        16,
        16,
        16
      ],
      "category": "Оружие"
    },
    {
      "id": 113,
      "name": "Diamond Spear",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_diamond_spear",
        "side": "tool_diamond_spear",
        "bottom": "tool_diamond_spear"
      },
      "tool": "weapon",
      "durability": 1873,
      "tool_tier": 4,
      "attack_damage": 6.5,
      "attack_cooldown": 0.8,
      "speed_damage_scale": 1.5,
      "impulse_speed": 16.0,
      "impulse_speed_water": 4.0,
      "impulse_cooldown": 0.5,
      "label": "Diamond Spear",
      "sprite": [
        960,
        16,
        16,
        16
      ],
      "category": "Оружие"
    },
    {
      "id": 114,
      "name": "Stone Mace",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_stone_mace",
        "side": "tool_stone_mace",
        "bottom": "tool_stone_mace"
      },
      "tool": "weapon",
      "durability": 144,
      "tool_tier": 2,
      "attack_damage": 6.0,
      "attack_cooldown": 1.2,
      "speed_damage_scale": 3.0,
      "label": "Stone Mace",
      "sprite": [
        976,
        16,
        16,
        16
      ],
      "category": "Оружие"
    },
    {
      "id": 115,
      "name": "Iron Mace",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_iron_mace",
        "side": "tool_iron_mace",
        "bottom": "tool_iron_mace"
      },
      "tool": "weapon",
      "durability": 275,
      "tool_tier": 3,
      "attack_damage": 8.0,
      "attack_cooldown": 1.2,
      "speed_damage_scale": 3.0,
      "label": "Iron Mace",
      "sprite": [
        992,
        16,
        16,
        16
      ],
      "category": "Оружие"
    },
    {
      "id": 116,
      "name": "Diamond Mace",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_diamond_mace",
        "side": "tool_diamond_mace",
        "bottom": "tool_diamond_mace"
      },
      "tool": "weapon",
      "durability": 1717,
      "tool_tier": 4,
      "attack_damage": 10.0,
      "attack_cooldown": 1.2,
      "speed_damage_scale": 3.0,
      "label": "Diamond Mace",
      "sprite": [
        1008,
        16,
        16,
        16
      ],
      "category": "Оружие"
    },
    {
      "id": 117,
      "name": "Stone Battle Axe",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_stone_battle_axe",
        "side": "tool_stone_battle_axe",
        "bottom": "tool_stone_battle_axe"
      },
      "tool": "weapon",
      "durability": 170,
      "tool_tier": 2,
      "attack_damage": 8.0,
      "attack_cooldown": 1.4,
      "speed_damage_scale": 1.0,
      "label": "Stone Battle Axe",
      "sprite": [
        0,
        32,
        16,
        16
      ],
      "category": "Оружие"
    },
    {
      "id": 118,
      "name": "Iron Battle Axe",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_iron_battle_axe",
        "side": "tool_iron_battle_axe",
        "bottom": "tool_iron_battle_axe"
      },
      "tool": "weapon",
      "durability": 325,
      "tool_tier": 3,
      "attack_damage": 10.0,
      "attack_cooldown": 1.4,
      "speed_damage_scale": 1.0,
      "label": "Iron Battle Axe",
      "sprite": [
        16,
        32,
        16,
        16
      ],
      "category": "Оружие"
    },
    {
      "id": 119,
      "name": "Diamond Battle Axe",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_diamond_battle_axe",
        "side": "tool_diamond_battle_axe",
        "bottom": "tool_diamond_battle_axe"
      },
      "tool": "weapon",
      "durability": 2029,
      "tool_tier": 4,
      "attack_damage": 12.0,
      "attack_cooldown": 1.4,
      "speed_damage_scale": 1.0,
      "label": "Diamond Battle Axe",
      "sprite": [
        32,
        32,
        16,
        16
      ],
      "category": "Оружие"
    },
    {
      "id": 120,
      "name": "Iron Rapier",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_iron_rapier",
        "side": "tool_iron_rapier",
        "bottom": "tool_iron_rapier"
      },
      "tool": "weapon",
      "durability": 200,
      "tool_tier": 3,
      "attack_damage": 4.5,
      "attack_cooldown": 0.55,
      "speed_damage_scale": 2.0,
      "label": "Iron Rapier",
      "sprite": [
        48,
        32,
        16,
        16
      ],
      "category": "Оружие"
    },
    {
      "id": 121,
      "name": "Diamond Rapier",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_diamond_rapier",
        "side": "tool_diamond_rapier",
        "bottom": "tool_diamond_rapier"
      },
      "tool": "weapon",
      "durability": 1249,
      "tool_tier": 4,
      "attack_damage": 5.5,
      "attack_cooldown": 0.55,
      "speed_damage_scale": 2.0,
      "label": "Diamond Rapier",
      "sprite": [
        64,
        32,
        16,
        16
      ],
      "category": "Оружие"
    },
    {
      "id": 122,
      "name": "Iron Trident",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_iron_trident",
        "side": "tool_iron_trident",
        "bottom": "tool_iron_trident"
      },
      "tool": "weapon",
      "durability": 300,
      "tool_tier": 3,
      "attack_damage": 6.0,
      "attack_cooldown": 0.9,
      "speed_damage_scale": 1.3,
      "impulse_speed": 2.5,
      "impulse_speed_water": 13.0,
      "impulse_cooldown": 0.5,
      "label": "Iron Trident",
      "sprite": [
        80,
        32,
        16,
        16
      ],
      "category": "Оружие"
    },
    {
      "id": 123,
      "name": "Diamond Trident",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_diamond_trident",
        "side": "tool_diamond_trident",
        "bottom": "tool_diamond_trident"
      },
      "tool": "weapon",
      "durability": 1873,
      "tool_tier": 4,
      "attack_damage": 8.0,
      "attack_cooldown": 0.9,
      "speed_damage_scale": 1.3,
      "impulse_speed": 3.0,
      "impulse_speed_water": 16.0,
      "impulse_cooldown": 0.5,
      "label": "Diamond Trident",
      "sprite": [
        96,
        32,
        16,
        16
      ],
      "category": "Оружие"
    },
    {
      "id": 144,
      "name": "Leather Helmet",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "armor_leather_helmet",
        "side": "armor_leather_helmet",
        "bottom": "armor_leather_helmet"
      },
      "armor_slot": "head",
      "armor_points": 1,
      "durability": 55,
      "label": "Leather Helmet",
      "sprite": [
        400,
        32,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 145,
      "name": "Leather Chestplate",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "armor_leather_chestplate",
        "side": "armor_leather_chestplate",
        "bottom": "armor_leather_chestplate"
      },
      "armor_slot": "chest",
      "armor_points": 3,
      "durability": 80,
      "label": "Leather Chestplate",
      "sprite": [
        416,
        32,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 146,
      "name": "Leather Leggings",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "armor_leather_leggings",
        "side": "armor_leather_leggings",
        "bottom": "armor_leather_leggings"
      },
      "armor_slot": "legs",
      "armor_points": 2,
      "durability": 75,
      "label": "Leather Leggings",
      "sprite": [
        432,
        32,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 147,
      "name": "Leather Boots",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "armor_leather_boots",
        "side": "armor_leather_boots",
        "bottom": "armor_leather_boots"
      },
      "armor_slot": "feet",
      "armor_points": 1,
      "durability": 65,
      "label": "Leather Boots",
      "sprite": [
        448,
        32,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 148,
      "name": "Diamond Helmet",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "armor_diamond_helmet",
        "side": "armor_diamond_helmet",
        "bottom": "armor_diamond_helmet"
      },
      "armor_slot": "head",
      "armor_points": 3,
      "durability": 363,
      "label": "Diamond Helmet",
      "sprite": [
        464,
        32,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 149,
      "name": "Diamond Chestplate",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "armor_diamond_chestplate",
        "side": "armor_diamond_chestplate",
        "bottom": "armor_diamond_chestplate"
      },
      "armor_slot": "chest",
      "armor_points": 8,
      "durability": 528,
      "label": "Diamond Chestplate",
      "sprite": [
        480,
        32,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 150,
      "name": "Diamond Leggings",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "armor_diamond_leggings",
        "side": "armor_diamond_leggings",
        "bottom": "armor_diamond_leggings"
      },
      "armor_slot": "legs",
      "armor_points": 6,
      "durability": 495,
      "label": "Diamond Leggings",
      "sprite": [
        496,
        32,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 151,
      "name": "Diamond Boots",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "armor_diamond_boots",
        "side": "armor_diamond_boots",
        "bottom": "armor_diamond_boots"
      },
      "armor_slot": "feet",
      "armor_points": 3,
      "durability": 429,
      "label": "Diamond Boots",
      "sprite": [
        512,
        32,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 152,
      "name": "Gold Helmet",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "armor_gold_helmet",
        "side": "armor_gold_helmet",
        "bottom": "armor_gold_helmet"
      },
      "armor_slot": "head",
      "armor_points": 2,
      "durability": 77,
      "label": "Gold Helmet",
      "sprite": [
        528,
        32,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 153,
      "name": "Gold Chestplate",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "armor_gold_chestplate",
        "side": "armor_gold_chestplate",
        "bottom": "armor_gold_chestplate"
      },
      "armor_slot": "chest",
      "armor_points": 5,
      "durability": 112,
      "label": "Gold Chestplate",
      "sprite": [
        544,
        32,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 154,
      "name": "Gold Leggings",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "armor_gold_leggings",
        "side": "armor_gold_leggings",
        "bottom": "armor_gold_leggings"
      },
      "armor_slot": "legs",
      "armor_points": 3,
      "durability": 105,
      "label": "Gold Leggings",
      "sprite": [
        560,
        32,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 155,
      "name": "Gold Boots",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "armor_gold_boots",
        "side": "armor_gold_boots",
        "bottom": "armor_gold_boots"
      },
      "armor_slot": "feet",
      "armor_points": 1,
      "durability": 91,
      "label": "Gold Boots",
      "sprite": [
        576,
        32,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 439,
      "name": "Shears",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "item_shears_new",
        "side": "item_shears_new",
        "bottom": "item_shears_new"
      },
      "durability": 238,
      "label": "Ножницы",
      "sprite": [
        0,
        64,
        16,
        16
      ],
      "category": "Снаряжение"
    },
    {
      "id": 525,
      "name": "Flint And Steel",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_flint_steel",
        "side": "oc_flint_steel",
        "bottom": "oc_flint_steel"
      },
      "durability": 64,
      "label": "Огниво",
      "sprite": [
        432,
        80,
        16,
        16
      ],
      "category": "Снаряжение"
    },
    {
      "id": 644,
      "name": "Recurve Bow",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_bow",
        "side": "oc_bow",
        "bottom": "oc_bow"
      },
      "durability": 384,
      "label": "Рекурсивный лук",
      "sprite": [
        704,
        80,
        16,
        16
      ],
      "category": "Снаряжение"
    },
    {
      "id": 810,
      "name": "Fishing Rod",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_fishing_rod",
        "side": "oc_fishing_rod",
        "bottom": "oc_fishing_rod"
      },
      "durability": 64,
      "label": "Удочка",
      "sprite": [
        960,
        112,
        16,
        16
      ],
      "category": "Снаряжение"
    },
    {
      "id": 812,
      "name": "Banded Shield",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_banded_shield",
        "side": "oc_banded_shield",
        "bottom": "oc_banded_shield"
      },
      "label": "Окованный щит",
      "sprite": [
        992,
        112,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 841,
      "name": "Rift Airfoil",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_rift_airfoil",
        "side": "oc_rift_airfoil",
        "bottom": "oc_rift_airfoil"
      },
      "armor_slot": "chest",
      "armor_points": 0,
      "durability": 360,
      "label": "Rift Airfoil",
      "sprite": [
        384,
        128,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 936,
      "name": "Name Tag",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_name_tag",
        "side": "oc_name_tag",
        "bottom": "oc_name_tag"
      },
      "label": "Именная бирка",
      "sprite": [
        256,
        208,
        16,
        16
      ],
      "category": "Снаряжение"
    },
    {
      "id": 939,
      "name": "Iron Bucket",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_iron_bucket",
        "side": "oc_iron_bucket",
        "bottom": "oc_iron_bucket"
      },
      "label": "Железное ведро",
      "sprite": [
        304,
        208,
        16,
        16
      ],
      "category": "Снаряжение"
    },
    {
      "id": 940,
      "name": "Milk Bucket",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_milk_bucket",
        "side": "oc_milk_bucket",
        "bottom": "oc_milk_bucket"
      },
      "label": "Ведро молока",
      "sprite": [
        320,
        208,
        16,
        16
      ],
      "category": "Снаряжение"
    },
    {
      "id": 941,
      "name": "Water Bucket",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_water_bucket",
        "side": "oc_water_bucket",
        "bottom": "oc_water_bucket"
      },
      "label": "Ведро воды",
      "sprite": [
        336,
        208,
        16,
        16
      ],
      "category": "Снаряжение"
    },
    {
      "id": 942,
      "name": "Lava Bucket",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_lava_bucket",
        "side": "oc_lava_bucket",
        "bottom": "oc_lava_bucket"
      },
      "label": "Ведро лавы",
      "sprite": [
        352,
        208,
        16,
        16
      ],
      "category": "Снаряжение"
    },
    {
      "id": 963,
      "name": "Blank Survey Map",
      "item": true,
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_survey_blank",
        "side": "oc_survey_blank",
        "bottom": "oc_survey_blank"
      },
      "transparent": true,
      "show_in_creative": true,
      "creative": true,
      "label": "Blank Survey Map",
      "sprite": [
        752,
        208,
        16,
        16
      ],
      "category": "Снаряжение"
    },
    {
      "id": 964,
      "name": "Survey Map",
      "item": true,
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_survey_filled",
        "side": "oc_survey_filled",
        "bottom": "oc_survey_filled"
      },
      "transparent": true,
      "show_in_creative": true,
      "creative": false,
      "label": "Survey Map",
      "sprite": [
        768,
        208,
        16,
        16
      ],
      "category": "Снаряжение"
    },
    {
      "id": 1017,
      "name": "Moon Mantle",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_moon_mantle",
        "side": "oc_moon_mantle",
        "bottom": "oc_moon_mantle"
      },
      "armor_slot": "chest",
      "armor_points": 10,
      "durability": 650,
      "label": "Moon Mantle",
      "sprite": [
        800,
        272,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 1179,
      "name": "Wayfarer Compass",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_wayfarer_16",
        "side": "oc_wayfarer_16",
        "bottom": "oc_wayfarer_16"
      },
      "item": true,
      "label": "Компас",
      "sprite": [
        752,
        304,
        16,
        16
      ],
      "category": "Снаряжение"
    },
    {
      "id": 1277,
      "name": "Trail Saddle",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_trail_saddle",
        "side": "oc_trail_saddle",
        "bottom": "oc_trail_saddle"
      },
      "label": "Походное седло",
      "sprite": [
        96,
        496,
        16,
        16
      ],
      "category": "Снаряжение"
    },
    {
      "id": 1278,
      "name": "Root Guide",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_root_guide",
        "side": "oc_root_guide",
        "bottom": "oc_root_guide"
      },
      "label": "Корневая удочка",
      "sprite": [
        80,
        496,
        16,
        16
      ],
      "category": "Снаряжение"
    },
    {
      "id": 1279,
      "name": "Beacon Arrow",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_beacon_arrow",
        "side": "oc_beacon_arrow",
        "bottom": "oc_beacon_arrow"
      },
      "label": "Маячная стрела",
      "sprite": [
        64,
        496,
        16,
        16
      ],
      "category": "Снаряжение"
    },
    {
      "id": 1327,
      "name": "Gold Pickaxe",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_gold_pickaxe",
        "side": "tool_gold_pickaxe",
        "bottom": "tool_gold_pickaxe"
      },
      "tool": "pickaxe",
      "durability": 32,
      "tool_tier": 1,
      "tool_speed": 12.0,
      "attack_damage": 2.0,
      "attack_cooldown": 0.7,
      "speed_damage_scale": 0.8,
      "label": "Золотая кирка",
      "sprite": [
        304,
        320,
        16,
        16
      ],
      "category": "Кирки"
    },
    {
      "id": 1328,
      "name": "Gold Axe",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_gold_axe",
        "side": "tool_gold_axe",
        "bottom": "tool_gold_axe"
      },
      "tool": "axe",
      "durability": 32,
      "tool_tier": 1,
      "tool_speed": 12.0,
      "attack_damage": 3.0,
      "attack_cooldown": 0.9,
      "speed_damage_scale": 0.6,
      "label": "Золотой топор",
      "sprite": [
        320,
        320,
        16,
        16
      ],
      "category": "Топоры"
    },
    {
      "id": 1329,
      "name": "Gold Shovel",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_gold_shovel",
        "side": "tool_gold_shovel",
        "bottom": "tool_gold_shovel"
      },
      "tool": "shovel",
      "durability": 32,
      "tool_tier": 1,
      "tool_speed": 12.0,
      "attack_damage": 1.5,
      "attack_cooldown": 0.8,
      "speed_damage_scale": 0.8,
      "label": "Золотая лопата",
      "sprite": [
        336,
        320,
        16,
        16
      ],
      "category": "Лопаты"
    },
    {
      "id": 1330,
      "name": "Gold Sword",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_gold_sword",
        "side": "tool_gold_sword",
        "bottom": "tool_gold_sword"
      },
      "tool": "sword",
      "durability": 32,
      "tool_tier": 1,
      "tool_speed": 12.0,
      "attack_damage": 4.0,
      "attack_cooldown": 0.5,
      "speed_damage_scale": 1.0,
      "label": "Золотой меч",
      "sprite": [
        352,
        320,
        16,
        16
      ],
      "category": "Мечи"
    },
    {
      "id": 1331,
      "name": "Gold Hoe",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tool_gold_hoe",
        "side": "tool_gold_hoe",
        "bottom": "tool_gold_hoe"
      },
      "tool": "hoe",
      "durability": 32,
      "tool_tier": 1,
      "tool_speed": 12.0,
      "attack_damage": 1.0,
      "attack_cooldown": 0.4,
      "speed_damage_scale": 1.2,
      "label": "Золотая мотыга",
      "sprite": [
        368,
        320,
        16,
        16
      ],
      "category": "Мотыги"
    },
    {
      "id": 1332,
      "name": "Chainmail Helmet",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_chainmail_helmet",
        "side": "oc_chainmail_helmet",
        "bottom": "oc_chainmail_helmet"
      },
      "armor_slot": "head",
      "armor_points": 2,
      "durability": 165,
      "label": "Кольчужный шлем",
      "sprite": [
        384,
        320,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 1333,
      "name": "Chainmail Chestplate",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_chainmail_chestplate",
        "side": "oc_chainmail_chestplate",
        "bottom": "oc_chainmail_chestplate"
      },
      "armor_slot": "chest",
      "armor_points": 5,
      "durability": 240,
      "label": "Кольчуга",
      "sprite": [
        400,
        320,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 1334,
      "name": "Chainmail Leggings",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_chainmail_leggings",
        "side": "oc_chainmail_leggings",
        "bottom": "oc_chainmail_leggings"
      },
      "armor_slot": "legs",
      "armor_points": 4,
      "durability": 225,
      "label": "Кольчужные поножи",
      "sprite": [
        416,
        320,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 1335,
      "name": "Chainmail Boots",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_chainmail_boots",
        "side": "oc_chainmail_boots",
        "bottom": "oc_chainmail_boots"
      },
      "armor_slot": "feet",
      "armor_points": 1,
      "durability": 195,
      "label": "Кольчужные ботинки",
      "sprite": [
        432,
        320,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 1357,
      "name": "White Shield",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_0",
        "side": "oc_patterned_shield_0",
        "bottom": "oc_patterned_shield_0"
      },
      "creative": false,
      "label": "White Shield",
      "sprite": [
        48,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1358,
      "name": "Orange Shield",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_1",
        "side": "oc_patterned_shield_1",
        "bottom": "oc_patterned_shield_1"
      },
      "creative": false,
      "label": "Orange Shield",
      "sprite": [
        64,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1359,
      "name": "Magenta Shield",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_2",
        "side": "oc_patterned_shield_2",
        "bottom": "oc_patterned_shield_2"
      },
      "creative": false,
      "label": "Magenta Shield",
      "sprite": [
        80,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1360,
      "name": "Light Blue Shield",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_3",
        "side": "oc_patterned_shield_3",
        "bottom": "oc_patterned_shield_3"
      },
      "creative": false,
      "label": "Light Blue Shield",
      "sprite": [
        96,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1361,
      "name": "Yellow Shield",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_4",
        "side": "oc_patterned_shield_4",
        "bottom": "oc_patterned_shield_4"
      },
      "creative": false,
      "label": "Yellow Shield",
      "sprite": [
        112,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1362,
      "name": "Lime Shield",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_5",
        "side": "oc_patterned_shield_5",
        "bottom": "oc_patterned_shield_5"
      },
      "creative": false,
      "label": "Lime Shield",
      "sprite": [
        128,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1363,
      "name": "Pink Shield",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_6",
        "side": "oc_patterned_shield_6",
        "bottom": "oc_patterned_shield_6"
      },
      "creative": false,
      "label": "Pink Shield",
      "sprite": [
        144,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1364,
      "name": "Gray Shield",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_7",
        "side": "oc_patterned_shield_7",
        "bottom": "oc_patterned_shield_7"
      },
      "creative": false,
      "label": "Gray Shield",
      "sprite": [
        160,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1365,
      "name": "Light Gray Shield",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_8",
        "side": "oc_patterned_shield_8",
        "bottom": "oc_patterned_shield_8"
      },
      "creative": false,
      "label": "Light Gray Shield",
      "sprite": [
        176,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1366,
      "name": "Cyan Shield",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_9",
        "side": "oc_patterned_shield_9",
        "bottom": "oc_patterned_shield_9"
      },
      "creative": false,
      "label": "Cyan Shield",
      "sprite": [
        192,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1367,
      "name": "Purple Shield",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_10",
        "side": "oc_patterned_shield_10",
        "bottom": "oc_patterned_shield_10"
      },
      "creative": false,
      "label": "Purple Shield",
      "sprite": [
        208,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1368,
      "name": "Blue Shield",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_11",
        "side": "oc_patterned_shield_11",
        "bottom": "oc_patterned_shield_11"
      },
      "creative": false,
      "label": "Blue Shield",
      "sprite": [
        224,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1369,
      "name": "Brown Shield",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_12",
        "side": "oc_patterned_shield_12",
        "bottom": "oc_patterned_shield_12"
      },
      "creative": false,
      "label": "Brown Shield",
      "sprite": [
        240,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1370,
      "name": "Green Shield",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_13",
        "side": "oc_patterned_shield_13",
        "bottom": "oc_patterned_shield_13"
      },
      "creative": false,
      "label": "Green Shield",
      "sprite": [
        256,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1371,
      "name": "Red Shield",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_14",
        "side": "oc_patterned_shield_14",
        "bottom": "oc_patterned_shield_14"
      },
      "creative": false,
      "label": "Red Shield",
      "sprite": [
        272,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1372,
      "name": "Black Shield",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_15",
        "side": "oc_patterned_shield_15",
        "bottom": "oc_patterned_shield_15"
      },
      "creative": false,
      "label": "Black Shield",
      "sprite": [
        288,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1373,
      "name": "White Shield (Wave)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_16",
        "side": "oc_patterned_shield_16",
        "bottom": "oc_patterned_shield_16"
      },
      "creative": false,
      "label": "White Shield (Wave)",
      "sprite": [
        304,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1374,
      "name": "Orange Shield (Wave)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_17",
        "side": "oc_patterned_shield_17",
        "bottom": "oc_patterned_shield_17"
      },
      "creative": false,
      "label": "Orange Shield (Wave)",
      "sprite": [
        320,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1375,
      "name": "Magenta Shield (Wave)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_18",
        "side": "oc_patterned_shield_18",
        "bottom": "oc_patterned_shield_18"
      },
      "creative": false,
      "label": "Magenta Shield (Wave)",
      "sprite": [
        336,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1376,
      "name": "Light Blue Shield (Wave)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_19",
        "side": "oc_patterned_shield_19",
        "bottom": "oc_patterned_shield_19"
      },
      "creative": false,
      "label": "Light Blue Shield (Wave)",
      "sprite": [
        352,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1377,
      "name": "Yellow Shield (Wave)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_20",
        "side": "oc_patterned_shield_20",
        "bottom": "oc_patterned_shield_20"
      },
      "creative": false,
      "label": "Yellow Shield (Wave)",
      "sprite": [
        368,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1378,
      "name": "Lime Shield (Wave)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_21",
        "side": "oc_patterned_shield_21",
        "bottom": "oc_patterned_shield_21"
      },
      "creative": false,
      "label": "Lime Shield (Wave)",
      "sprite": [
        384,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1379,
      "name": "Pink Shield (Wave)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_22",
        "side": "oc_patterned_shield_22",
        "bottom": "oc_patterned_shield_22"
      },
      "creative": false,
      "label": "Pink Shield (Wave)",
      "sprite": [
        400,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1380,
      "name": "Gray Shield (Wave)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_23",
        "side": "oc_patterned_shield_23",
        "bottom": "oc_patterned_shield_23"
      },
      "creative": false,
      "label": "Gray Shield (Wave)",
      "sprite": [
        416,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1381,
      "name": "Light Gray Shield (Wave)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_24",
        "side": "oc_patterned_shield_24",
        "bottom": "oc_patterned_shield_24"
      },
      "creative": false,
      "label": "Light Gray Shield (Wave)",
      "sprite": [
        432,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1382,
      "name": "Cyan Shield (Wave)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_25",
        "side": "oc_patterned_shield_25",
        "bottom": "oc_patterned_shield_25"
      },
      "creative": false,
      "label": "Cyan Shield (Wave)",
      "sprite": [
        448,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1383,
      "name": "Purple Shield (Wave)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_26",
        "side": "oc_patterned_shield_26",
        "bottom": "oc_patterned_shield_26"
      },
      "creative": false,
      "label": "Purple Shield (Wave)",
      "sprite": [
        464,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1384,
      "name": "Blue Shield (Wave)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_27",
        "side": "oc_patterned_shield_27",
        "bottom": "oc_patterned_shield_27"
      },
      "creative": false,
      "label": "Blue Shield (Wave)",
      "sprite": [
        480,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1385,
      "name": "Brown Shield (Wave)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_28",
        "side": "oc_patterned_shield_28",
        "bottom": "oc_patterned_shield_28"
      },
      "creative": false,
      "label": "Brown Shield (Wave)",
      "sprite": [
        496,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1386,
      "name": "Green Shield (Wave)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_29",
        "side": "oc_patterned_shield_29",
        "bottom": "oc_patterned_shield_29"
      },
      "creative": false,
      "label": "Green Shield (Wave)",
      "sprite": [
        512,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1387,
      "name": "Red Shield (Wave)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_30",
        "side": "oc_patterned_shield_30",
        "bottom": "oc_patterned_shield_30"
      },
      "creative": false,
      "label": "Red Shield (Wave)",
      "sprite": [
        528,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1388,
      "name": "Black Shield (Wave)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_31",
        "side": "oc_patterned_shield_31",
        "bottom": "oc_patterned_shield_31"
      },
      "creative": false,
      "label": "Black Shield (Wave)",
      "sprite": [
        544,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1389,
      "name": "White Shield (Sun)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_32",
        "side": "oc_patterned_shield_32",
        "bottom": "oc_patterned_shield_32"
      },
      "creative": false,
      "label": "White Shield (Sun)",
      "sprite": [
        560,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1390,
      "name": "Orange Shield (Sun)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_33",
        "side": "oc_patterned_shield_33",
        "bottom": "oc_patterned_shield_33"
      },
      "creative": false,
      "label": "Orange Shield (Sun)",
      "sprite": [
        576,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1391,
      "name": "Magenta Shield (Sun)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_34",
        "side": "oc_patterned_shield_34",
        "bottom": "oc_patterned_shield_34"
      },
      "creative": false,
      "label": "Magenta Shield (Sun)",
      "sprite": [
        592,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1392,
      "name": "Light Blue Shield (Sun)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_35",
        "side": "oc_patterned_shield_35",
        "bottom": "oc_patterned_shield_35"
      },
      "creative": false,
      "label": "Light Blue Shield (Sun)",
      "sprite": [
        608,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1393,
      "name": "Yellow Shield (Sun)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_36",
        "side": "oc_patterned_shield_36",
        "bottom": "oc_patterned_shield_36"
      },
      "creative": false,
      "label": "Yellow Shield (Sun)",
      "sprite": [
        624,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1394,
      "name": "Lime Shield (Sun)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_37",
        "side": "oc_patterned_shield_37",
        "bottom": "oc_patterned_shield_37"
      },
      "creative": false,
      "label": "Lime Shield (Sun)",
      "sprite": [
        640,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1395,
      "name": "Pink Shield (Sun)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_38",
        "side": "oc_patterned_shield_38",
        "bottom": "oc_patterned_shield_38"
      },
      "creative": false,
      "label": "Pink Shield (Sun)",
      "sprite": [
        656,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1396,
      "name": "Gray Shield (Sun)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_39",
        "side": "oc_patterned_shield_39",
        "bottom": "oc_patterned_shield_39"
      },
      "creative": false,
      "label": "Gray Shield (Sun)",
      "sprite": [
        672,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1397,
      "name": "Light Gray Shield (Sun)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_40",
        "side": "oc_patterned_shield_40",
        "bottom": "oc_patterned_shield_40"
      },
      "creative": false,
      "label": "Light Gray Shield (Sun)",
      "sprite": [
        688,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1398,
      "name": "Cyan Shield (Sun)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_41",
        "side": "oc_patterned_shield_41",
        "bottom": "oc_patterned_shield_41"
      },
      "creative": false,
      "label": "Cyan Shield (Sun)",
      "sprite": [
        704,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1399,
      "name": "Purple Shield (Sun)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_42",
        "side": "oc_patterned_shield_42",
        "bottom": "oc_patterned_shield_42"
      },
      "creative": false,
      "label": "Purple Shield (Sun)",
      "sprite": [
        720,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1400,
      "name": "Blue Shield (Sun)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_43",
        "side": "oc_patterned_shield_43",
        "bottom": "oc_patterned_shield_43"
      },
      "creative": false,
      "label": "Blue Shield (Sun)",
      "sprite": [
        736,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1401,
      "name": "Brown Shield (Sun)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_44",
        "side": "oc_patterned_shield_44",
        "bottom": "oc_patterned_shield_44"
      },
      "creative": false,
      "label": "Brown Shield (Sun)",
      "sprite": [
        752,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1402,
      "name": "Green Shield (Sun)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_45",
        "side": "oc_patterned_shield_45",
        "bottom": "oc_patterned_shield_45"
      },
      "creative": false,
      "label": "Green Shield (Sun)",
      "sprite": [
        768,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1403,
      "name": "Red Shield (Sun)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_46",
        "side": "oc_patterned_shield_46",
        "bottom": "oc_patterned_shield_46"
      },
      "creative": false,
      "label": "Red Shield (Sun)",
      "sprite": [
        784,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1404,
      "name": "Black Shield (Sun)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_47",
        "side": "oc_patterned_shield_47",
        "bottom": "oc_patterned_shield_47"
      },
      "creative": false,
      "label": "Black Shield (Sun)",
      "sprite": [
        800,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1405,
      "name": "White Shield (Rift)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_48",
        "side": "oc_patterned_shield_48",
        "bottom": "oc_patterned_shield_48"
      },
      "creative": false,
      "label": "White Shield (Rift)",
      "sprite": [
        816,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1406,
      "name": "Orange Shield (Rift)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_49",
        "side": "oc_patterned_shield_49",
        "bottom": "oc_patterned_shield_49"
      },
      "creative": false,
      "label": "Orange Shield (Rift)",
      "sprite": [
        832,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1407,
      "name": "Magenta Shield (Rift)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_50",
        "side": "oc_patterned_shield_50",
        "bottom": "oc_patterned_shield_50"
      },
      "creative": false,
      "label": "Magenta Shield (Rift)",
      "sprite": [
        848,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1408,
      "name": "Light Blue Shield (Rift)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_51",
        "side": "oc_patterned_shield_51",
        "bottom": "oc_patterned_shield_51"
      },
      "creative": false,
      "label": "Light Blue Shield (Rift)",
      "sprite": [
        864,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1409,
      "name": "Yellow Shield (Rift)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_52",
        "side": "oc_patterned_shield_52",
        "bottom": "oc_patterned_shield_52"
      },
      "creative": false,
      "label": "Yellow Shield (Rift)",
      "sprite": [
        880,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1410,
      "name": "Lime Shield (Rift)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_53",
        "side": "oc_patterned_shield_53",
        "bottom": "oc_patterned_shield_53"
      },
      "creative": false,
      "label": "Lime Shield (Rift)",
      "sprite": [
        896,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1411,
      "name": "Pink Shield (Rift)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_54",
        "side": "oc_patterned_shield_54",
        "bottom": "oc_patterned_shield_54"
      },
      "creative": false,
      "label": "Pink Shield (Rift)",
      "sprite": [
        912,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1412,
      "name": "Gray Shield (Rift)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_55",
        "side": "oc_patterned_shield_55",
        "bottom": "oc_patterned_shield_55"
      },
      "creative": false,
      "label": "Gray Shield (Rift)",
      "sprite": [
        928,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1413,
      "name": "Light Gray Shield (Rift)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_56",
        "side": "oc_patterned_shield_56",
        "bottom": "oc_patterned_shield_56"
      },
      "creative": false,
      "label": "Light Gray Shield (Rift)",
      "sprite": [
        944,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1414,
      "name": "Cyan Shield (Rift)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_57",
        "side": "oc_patterned_shield_57",
        "bottom": "oc_patterned_shield_57"
      },
      "creative": false,
      "label": "Cyan Shield (Rift)",
      "sprite": [
        960,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1415,
      "name": "Purple Shield (Rift)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_58",
        "side": "oc_patterned_shield_58",
        "bottom": "oc_patterned_shield_58"
      },
      "creative": false,
      "label": "Purple Shield (Rift)",
      "sprite": [
        976,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1416,
      "name": "Blue Shield (Rift)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_59",
        "side": "oc_patterned_shield_59",
        "bottom": "oc_patterned_shield_59"
      },
      "creative": false,
      "label": "Blue Shield (Rift)",
      "sprite": [
        992,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1417,
      "name": "Brown Shield (Rift)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_60",
        "side": "oc_patterned_shield_60",
        "bottom": "oc_patterned_shield_60"
      },
      "creative": false,
      "label": "Brown Shield (Rift)",
      "sprite": [
        1008,
        336,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1418,
      "name": "Green Shield (Rift)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_61",
        "side": "oc_patterned_shield_61",
        "bottom": "oc_patterned_shield_61"
      },
      "creative": false,
      "label": "Green Shield (Rift)",
      "sprite": [
        0,
        352,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1419,
      "name": "Red Shield (Rift)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_62",
        "side": "oc_patterned_shield_62",
        "bottom": "oc_patterned_shield_62"
      },
      "creative": false,
      "label": "Red Shield (Rift)",
      "sprite": [
        16,
        352,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1420,
      "name": "Black Shield (Rift)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_63",
        "side": "oc_patterned_shield_63",
        "bottom": "oc_patterned_shield_63"
      },
      "creative": false,
      "label": "Black Shield (Rift)",
      "sprite": [
        32,
        352,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1421,
      "name": "White Shield (Chevron)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_64",
        "side": "oc_patterned_shield_64",
        "bottom": "oc_patterned_shield_64"
      },
      "creative": false,
      "label": "White Shield (Chevron)",
      "sprite": [
        48,
        352,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1422,
      "name": "Orange Shield (Chevron)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_65",
        "side": "oc_patterned_shield_65",
        "bottom": "oc_patterned_shield_65"
      },
      "creative": false,
      "label": "Orange Shield (Chevron)",
      "sprite": [
        64,
        352,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1423,
      "name": "Magenta Shield (Chevron)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_66",
        "side": "oc_patterned_shield_66",
        "bottom": "oc_patterned_shield_66"
      },
      "creative": false,
      "label": "Magenta Shield (Chevron)",
      "sprite": [
        80,
        352,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1424,
      "name": "Light Blue Shield (Chevron)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_67",
        "side": "oc_patterned_shield_67",
        "bottom": "oc_patterned_shield_67"
      },
      "creative": false,
      "label": "Light Blue Shield (Chevron)",
      "sprite": [
        96,
        352,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1425,
      "name": "Yellow Shield (Chevron)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_68",
        "side": "oc_patterned_shield_68",
        "bottom": "oc_patterned_shield_68"
      },
      "creative": false,
      "label": "Yellow Shield (Chevron)",
      "sprite": [
        112,
        352,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1426,
      "name": "Lime Shield (Chevron)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_69",
        "side": "oc_patterned_shield_69",
        "bottom": "oc_patterned_shield_69"
      },
      "creative": false,
      "label": "Lime Shield (Chevron)",
      "sprite": [
        128,
        352,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1427,
      "name": "Pink Shield (Chevron)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_70",
        "side": "oc_patterned_shield_70",
        "bottom": "oc_patterned_shield_70"
      },
      "creative": false,
      "label": "Pink Shield (Chevron)",
      "sprite": [
        144,
        352,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1428,
      "name": "Gray Shield (Chevron)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_71",
        "side": "oc_patterned_shield_71",
        "bottom": "oc_patterned_shield_71"
      },
      "creative": false,
      "label": "Gray Shield (Chevron)",
      "sprite": [
        160,
        352,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1429,
      "name": "Light Gray Shield (Chevron)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_72",
        "side": "oc_patterned_shield_72",
        "bottom": "oc_patterned_shield_72"
      },
      "creative": false,
      "label": "Light Gray Shield (Chevron)",
      "sprite": [
        176,
        352,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1430,
      "name": "Cyan Shield (Chevron)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_73",
        "side": "oc_patterned_shield_73",
        "bottom": "oc_patterned_shield_73"
      },
      "creative": false,
      "label": "Cyan Shield (Chevron)",
      "sprite": [
        192,
        352,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1431,
      "name": "Purple Shield (Chevron)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_74",
        "side": "oc_patterned_shield_74",
        "bottom": "oc_patterned_shield_74"
      },
      "creative": false,
      "label": "Purple Shield (Chevron)",
      "sprite": [
        208,
        352,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1432,
      "name": "Blue Shield (Chevron)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_75",
        "side": "oc_patterned_shield_75",
        "bottom": "oc_patterned_shield_75"
      },
      "creative": false,
      "label": "Blue Shield (Chevron)",
      "sprite": [
        224,
        352,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1433,
      "name": "Brown Shield (Chevron)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_76",
        "side": "oc_patterned_shield_76",
        "bottom": "oc_patterned_shield_76"
      },
      "creative": false,
      "label": "Brown Shield (Chevron)",
      "sprite": [
        240,
        352,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1434,
      "name": "Green Shield (Chevron)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_77",
        "side": "oc_patterned_shield_77",
        "bottom": "oc_patterned_shield_77"
      },
      "creative": false,
      "label": "Green Shield (Chevron)",
      "sprite": [
        256,
        352,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1435,
      "name": "Red Shield (Chevron)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_78",
        "side": "oc_patterned_shield_78",
        "bottom": "oc_patterned_shield_78"
      },
      "creative": false,
      "label": "Red Shield (Chevron)",
      "sprite": [
        272,
        352,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1436,
      "name": "Black Shield (Chevron)",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "durability": 336,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_patterned_shield_79",
        "side": "oc_patterned_shield_79",
        "bottom": "oc_patterned_shield_79"
      },
      "creative": false,
      "label": "Black Shield (Chevron)",
      "sprite": [
        288,
        352,
        16,
        16
      ],
      "category": "Щиты"
    },
    {
      "id": 1438,
      "name": "Scorpion Claw",
      "item": true,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_scorpion_claw",
        "side": "oc_scorpion_claw",
        "bottom": "oc_scorpion_claw"
      },
      "tool": "sword",
      "durability": 160,
      "tool_tier": 2,
      "tool_speed": 4.0,
      "attack_damage": 4.0,
      "attack_cooldown": 0.7,
      "speed_damage_scale": 1.0,
      "label": "Клешня скорпиона",
      "sprite": [
        352,
        352,
        16,
        16
      ],
      "category": "Мечи"
    },
    {
      "id": 1440,
      "name": "Iron Helmet (Chitin Reinforced)",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_chitin_iron_helmet",
        "side": "oc_chitin_iron_helmet",
        "bottom": "oc_chitin_iron_helmet"
      },
      "armor_slot": "head",
      "armor_points": 3,
      "durability": 165,
      "label": "Iron Helmet (Chitin Reinforced)",
      "sprite": [
        384,
        352,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 1441,
      "name": "Iron Chestplate (Chitin Reinforced)",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_chitin_iron_chestplate",
        "side": "oc_chitin_iron_chestplate",
        "bottom": "oc_chitin_iron_chestplate"
      },
      "armor_slot": "chest",
      "armor_points": 7,
      "durability": 240,
      "label": "Iron Chestplate (Chitin Reinforced)",
      "sprite": [
        400,
        352,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 1442,
      "name": "Iron Leggings (Chitin Reinforced)",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_chitin_iron_leggings",
        "side": "oc_chitin_iron_leggings",
        "bottom": "oc_chitin_iron_leggings"
      },
      "armor_slot": "legs",
      "armor_points": 6,
      "durability": 225,
      "label": "Iron Leggings (Chitin Reinforced)",
      "sprite": [
        416,
        352,
        16,
        16
      ],
      "category": "Броня"
    },
    {
      "id": 1443,
      "name": "Iron Boots (Chitin Reinforced)",
      "item": true,
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_chitin_iron_boots",
        "side": "oc_chitin_iron_boots",
        "bottom": "oc_chitin_iron_boots"
      },
      "armor_slot": "feet",
      "armor_points": 3,
      "durability": 195,
      "label": "Iron Boots (Chitin Reinforced)",
      "sprite": [
        432,
        352,
        16,
        16
      ],
      "category": "Броня"
    }
  ],
  "blocks": [
    {
      "id": 0,
      "name": "Air",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Gas",
      "texture": {
        "atlas": "blocks_main",
        "top": "air",
        "side": "air",
        "bottom": "air"
      },
      "label": "Воздух",
      "sprite": [
        0,
        0,
        16,
        16
      ],
      "category": "Газ"
    },
    {
      "id": 1,
      "name": "Grass",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 0.6,
      "drop": "Dirt",
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "grass_top",
        "side": "grass_side",
        "bottom": "dirt"
      },
      "effective_tool": "shovel",
      "label": "Дёрн",
      "sprite": [
        80,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 2,
      "name": "Dirt",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 0.5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "dirt",
        "side": "dirt",
        "bottom": "dirt"
      },
      "effective_tool": "shovel",
      "label": "Земля",
      "sprite": [
        48,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 3,
      "name": "Cobblestone",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "cobblestone",
        "side": "cobblestone",
        "bottom": "cobblestone"
      },
      "effective_tool": "pickaxe",
      "harvest_tier": 1,
      "label": "Булыжник",
      "sprite": [
        32,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 4,
      "name": "Sand",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 0.5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "sand",
        "side": "sand",
        "bottom": "sand"
      },
      "effective_tool": "shovel",
      "label": "Песок",
      "sprite": [
        96,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 5,
      "name": "Stone",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "stone",
        "side": "stone",
        "bottom": "stone"
      },
      "drop": "Cobblestone",
      "effective_tool": "pickaxe",
      "harvest_tier": 1,
      "label": "Камень",
      "sprite": [
        16,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 6,
      "name": "Blocky",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.2,
      "blast_resistance": 0.2,
      "mesh_type": "Flora",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oak_leaves",
        "side": "oak_leaves",
        "bottom": "oak_leaves"
      },
      "label": "Blocky",
      "sprite": [
        336,
        0,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 7,
      "name": "Water",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 100.0,
      "blast_resistance": 100,
      "fluid_tick_delay": 5,
      "fluid_drop_off": 1,
      "fluid_slope_distance": 4,
      "fluid_infinite": true,
      "mesh_type": "Liquid",
      "mesh_style": "Block",
      "state": "Liquid",
      "texture": {
        "atlas": "blocks_main",
        "top": "water",
        "side": "water",
        "bottom": "water"
      },
      "label": "Вода",
      "sprite": [
        256,
        0,
        16,
        16
      ],
      "category": "Жидкости"
    },
    {
      "id": 8,
      "name": "Dynamite",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "dynamite_top",
        "side": "dynamite_side",
        "bottom": "dynamite_bottom"
      },
      "label": "Динамит",
      "sprite": [
        624,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 9,
      "name": "Rose",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "rose",
        "side": "rose",
        "bottom": "rose"
      },
      "label": "Rose",
      "sprite": [
        752,
        0,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 10,
      "name": "Tall Grass",
      "drop": "Wheat Seeds",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tall_grass",
        "side": "tall_grass",
        "bottom": "tall_grass"
      },
      "drop_chance": 0.125,
      "drop_count": 1,
      "label": "Tall Grass",
      "sprite": [
        688,
        0,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 11,
      "name": "Sun Stone",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 0.3,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "light_emission": 15,
      "texture": {
        "atlas": "blocks_main",
        "top": "sun_stone",
        "side": "sun_stone",
        "bottom": "sun_stone"
      },
      "effective_tool": "pickaxe",
      "label": "Sun Stone",
      "sprite": [
        240,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 12,
      "name": "Red Sand",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 0.5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "red_sand",
        "side": "red_sand",
        "bottom": "red_sand"
      },
      "effective_tool": "shovel",
      "label": "Красный песок",
      "sprite": [
        64,
        16,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 13,
      "name": "Gravel",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 0.6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "gravel",
        "side": "gravel",
        "bottom": "gravel"
      },
      "effective_tool": "shovel",
      "label": "Гравий",
      "sprite": [
        80,
        16,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 14,
      "name": "Snow Block",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 0.2,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "snow_block",
        "side": "snow_block",
        "bottom": "snow_block"
      },
      "effective_tool": "shovel",
      "label": "Snow Block",
      "sprite": [
        96,
        16,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 15,
      "name": "Birch Log",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 2,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "birch_log_top",
        "side": "birch_log_side",
        "bottom": "birch_log_top"
      },
      "orientation": "axis",
      "effective_tool": "axe",
      "label": "Birch Log",
      "sprite": [
        416,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 16,
      "name": "Birch Planks",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "birch_planks",
        "side": "birch_planks",
        "bottom": "birch_planks"
      },
      "effective_tool": "axe",
      "label": "Birch Planks",
      "sprite": [
        384,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 17,
      "name": "Birch Leaves",
      "solid": true,
      "opaque": false,
      "can_update": true,
      "hardness": 0.2,
      "blast_resistance": 0.2,
      "mesh_type": "Flora",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "birch_leaves",
        "side": "birch_leaves",
        "bottom": "birch_leaves"
      },
      "drop": "none",
      "label": "Birch Leaves",
      "sprite": [
        400,
        0,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 18,
      "name": "Spruce Log",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 2,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "spruce_log_top",
        "side": "spruce_log_side",
        "bottom": "spruce_log_top"
      },
      "orientation": "axis",
      "effective_tool": "axe",
      "label": "Spruce Log",
      "sprite": [
        480,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 19,
      "name": "Spruce Planks",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "spruce_planks",
        "side": "spruce_planks",
        "bottom": "spruce_planks"
      },
      "effective_tool": "axe",
      "label": "Spruce Planks",
      "sprite": [
        448,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 20,
      "name": "Spruce Leaves",
      "drop": "none",
      "solid": true,
      "opaque": false,
      "can_update": true,
      "hardness": 0.2,
      "blast_resistance": 0.2,
      "mesh_type": "Flora",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "spruce_leaves",
        "side": "spruce_leaves",
        "bottom": "spruce_leaves"
      },
      "label": "Spruce Leaves",
      "sprite": [
        464,
        0,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 21,
      "name": "Jungle Log",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 2,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "jungle_log_top",
        "side": "jungle_log_side",
        "bottom": "jungle_log_top"
      },
      "orientation": "axis",
      "effective_tool": "axe",
      "label": "Jungle Log",
      "sprite": [
        544,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 22,
      "name": "Jungle Planks",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "jungle_planks",
        "side": "jungle_planks",
        "bottom": "jungle_planks"
      },
      "effective_tool": "axe",
      "label": "Jungle Planks",
      "sprite": [
        512,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 23,
      "name": "Jungle Leaves",
      "solid": true,
      "opaque": false,
      "can_update": true,
      "hardness": 0.2,
      "blast_resistance": 0.2,
      "mesh_type": "Flora",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "jungle_leaves",
        "side": "jungle_leaves",
        "bottom": "jungle_leaves"
      },
      "drop": "none",
      "label": "Jungle Leaves",
      "sprite": [
        528,
        0,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 24,
      "name": "Acacia Log",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 2,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "acacia_log_top",
        "side": "acacia_log_side",
        "bottom": "acacia_log_top"
      },
      "orientation": "axis",
      "effective_tool": "axe",
      "label": "Acacia Log",
      "sprite": [
        608,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 25,
      "name": "Acacia Planks",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "acacia_planks",
        "side": "acacia_planks",
        "bottom": "acacia_planks"
      },
      "effective_tool": "axe",
      "label": "Acacia Planks",
      "sprite": [
        576,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 26,
      "name": "Acacia Leaves",
      "solid": true,
      "opaque": false,
      "can_update": true,
      "hardness": 0.2,
      "blast_resistance": 0.2,
      "mesh_type": "Flora",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "acacia_leaves",
        "side": "acacia_leaves",
        "bottom": "acacia_leaves"
      },
      "drop": "none",
      "label": "Acacia Leaves",
      "sprite": [
        592,
        0,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 27,
      "name": "Slimewood Log",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 2,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "slimewood_log_top",
        "side": "slimewood_log_side",
        "bottom": "slimewood_log_top"
      },
      "orientation": "axis",
      "effective_tool": "axe",
      "label": "Slimewood Log",
      "sprite": [
        640,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 28,
      "name": "Slimewood Leaves",
      "solid": true,
      "opaque": false,
      "can_update": true,
      "hardness": 0.2,
      "blast_resistance": 0.2,
      "mesh_type": "Flora",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "slimewood_leaves",
        "side": "slimewood_leaves",
        "bottom": "slimewood_leaves"
      },
      "drop": "none",
      "label": "Slimewood Leaves",
      "sprite": [
        672,
        0,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 29,
      "name": "Tall Grass",
      "drop": "Wheat Seeds",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "tall_grass_dense",
        "side": "tall_grass_dense",
        "bottom": "tall_grass_dense"
      },
      "drop_chance": 0.125,
      "drop_count": 1,
      "label": "Tall Grass",
      "sprite": [
        704,
        0,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 30,
      "name": "Fern",
      "drop": "Wheat Seeds",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "fern",
        "side": "fern",
        "bottom": "fern"
      },
      "drop_chance": 0.125,
      "drop_count": 1,
      "label": "Fern",
      "sprite": [
        736,
        0,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 31,
      "name": "Flower",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "flower",
        "side": "flower",
        "bottom": "flower"
      },
      "label": "Flower",
      "sprite": [
        768,
        0,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 32,
      "name": "Moss",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0.1,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "moss",
        "side": "moss",
        "bottom": "moss"
      },
      "label": "Moss",
      "sprite": [
        784,
        0,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 33,
      "name": "Mushroom",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "mushroom",
        "side": "mushroom",
        "bottom": "mushroom"
      },
      "label": "Красный гриб",
      "sprite": [
        800,
        0,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 34,
      "name": "Root",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "root",
        "side": "root",
        "bottom": "root"
      },
      "label": "Root",
      "sprite": [
        816,
        0,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 35,
      "name": "Glow Berry",
      "solid": false,
      "opaque": false,
      "can_update": true,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "glow_berry",
        "side": "glow_berry",
        "bottom": "glow_berry"
      },
      "light_emission": 12,
      "label": "Glow Berry",
      "sprite": [
        848,
        0,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 36,
      "name": "Mossy Stone",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "mossy_stone",
        "side": "mossy_stone",
        "bottom": "mossy_stone"
      },
      "effective_tool": "pickaxe",
      "label": "Mossy Stone",
      "sprite": [
        128,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 37,
      "name": "Iron Ore",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 3.0,
      "blast_resistance": 3,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "iron_ore",
        "side": "iron_ore",
        "bottom": "iron_ore"
      },
      "effective_tool": "pickaxe",
      "harvest_tier": 2,
      "label": "Железная руда",
      "sprite": [
        272,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 38,
      "name": "Gold Ore",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 3.0,
      "blast_resistance": 3,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "gold_ore",
        "side": "gold_ore",
        "bottom": "gold_ore"
      },
      "effective_tool": "pickaxe",
      "harvest_tier": 3,
      "label": "Золотая руда",
      "sprite": [
        288,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 39,
      "name": "Rare Mineral",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 4.0,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "rare_mineral",
        "side": "rare_mineral",
        "bottom": "rare_mineral"
      },
      "effective_tool": "pickaxe",
      "harvest_tier": 3,
      "label": "Rare Mineral",
      "sprite": [
        304,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 40,
      "name": "Cave Crystal",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 1.5,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "cave_crystal",
        "side": "cave_crystal",
        "bottom": "cave_crystal"
      },
      "label": "Cave Crystal",
      "sprite": [
        864,
        0,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 41,
      "name": "Slime Grass",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "slime_grass",
        "side": "slime_grass",
        "bottom": "slime_grass"
      },
      "effective_tool": "shovel",
      "label": "Slime Grass",
      "sprite": [
        720,
        0,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 42,
      "name": "Slime Block",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 0,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "slime_block",
        "side": "slime_block",
        "bottom": "slime_block"
      },
      "effective_tool": "shovel",
      "label": "Slime Block",
      "sprite": [
        224,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 43,
      "name": "Deep Stone",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 3.0,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "deep_stone",
        "side": "deep_stone",
        "bottom": "deep_stone"
      },
      "effective_tool": "pickaxe",
      "harvest_tier": 2,
      "label": "Deep Stone",
      "sprite": [
        144,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 44,
      "name": "Lava",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 100.0,
      "blast_resistance": 100,
      "fluid_tick_delay": 15,
      "fluid_drop_off": 2,
      "fluid_slope_distance": 2,
      "fluid_infinite": false,
      "mesh_type": "Liquid",
      "mesh_style": "Block",
      "state": "Liquid",
      "light_emission": 15,
      "texture": {
        "atlas": "blocks_main",
        "top": "lava_stone",
        "side": "lava_stone",
        "bottom": "lava_stone"
      },
      "label": "Лава",
      "sprite": [
        160,
        0,
        16,
        16
      ],
      "category": "Жидкости"
    },
    {
      "id": 45,
      "name": "Cave Vine",
      "solid": false,
      "opaque": false,
      "can_update": true,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "cave_vine",
        "side": "cave_vine",
        "bottom": "cave_vine"
      },
      "label": "Cave Vine",
      "sprite": [
        832,
        0,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 46,
      "name": "Mud",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.4,
      "blast_resistance": 0.5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "mud",
        "side": "mud",
        "bottom": "mud"
      },
      "effective_tool": "shovel",
      "label": "Mud",
      "sprite": [
        112,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 47,
      "name": "Wet Stone",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.7,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "wet_stone",
        "side": "wet_stone",
        "bottom": "wet_stone"
      },
      "effective_tool": "pickaxe",
      "label": "Wet Stone",
      "sprite": [
        176,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 48,
      "name": "Cloud Stone",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 1,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "cloud_stone",
        "side": "cloud_stone",
        "bottom": "cloud_stone"
      },
      "effective_tool": "pickaxe",
      "label": "Cloud Stone",
      "sprite": [
        192,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 49,
      "name": "Ice",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 0.5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "ice",
        "side": "ice",
        "bottom": "ice"
      },
      "effective_tool": "pickaxe",
      "label": "Лёд",
      "sprite": [
        208,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 50,
      "name": "Chest",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 2.5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "chest_top",
        "side": "chest_side",
        "bottom": "oak_planks",
        "front": "chest_front"
      },
      "orientation": "facing",
      "effective_tool": "axe",
      "label": "Сундук",
      "sprite": [
        944,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 51,
      "name": "Crafting Table",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 2.5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "crafting_top",
        "side": "crafting_side",
        "bottom": "oak_planks",
        "front": "crafting_front"
      },
      "orientation": "facing",
      "effective_tool": "axe",
      "label": "Верстак",
      "sprite": [
        896,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 52,
      "name": "Furnace",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 3.5,
      "blast_resistance": 3.5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "furnace_top",
        "side": "furnace_side",
        "bottom": "furnace_top",
        "front": "furnace_front"
      },
      "orientation": "facing",
      "active_texture": {
        "atlas": "blocks_main",
        "front": "furnace_front_on"
      },
      "effective_tool": "pickaxe",
      "label": "Печь",
      "sprite": [
        992,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 56,
      "name": "Oak Log",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 2,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oak_log_top",
        "side": "oak_log_side",
        "bottom": "oak_log_top"
      },
      "orientation": "axis",
      "effective_tool": "axe",
      "label": "Дубовое бревно",
      "sprite": [
        352,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 57,
      "name": "Oak Planks",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oak_planks",
        "side": "oak_planks",
        "bottom": "oak_planks"
      },
      "effective_tool": "axe",
      "label": "Дубовые доски",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 58,
      "name": "Oak Leaves",
      "solid": true,
      "opaque": false,
      "can_update": true,
      "hardness": 0.2,
      "blast_resistance": 0.2,
      "mesh_type": "Flora",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oak_leaves",
        "side": "oak_leaves",
        "bottom": "oak_leaves"
      },
      "drop": "none",
      "label": "Oak Leaves",
      "sprite": [
        336,
        0,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 59,
      "name": "Farmland",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.6,
      "blast_resistance": 0.6,
      "drop": "Dirt",
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "tamped_path",
      "texture": {
        "atlas": "blocks_main",
        "top": "farmland_dry",
        "side": "dirt",
        "bottom": "dirt"
      },
      "effective_tool": "shovel",
      "label": "Farmland",
      "sprite": [
        48,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 60,
      "name": "Farmland Wet",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.6,
      "blast_resistance": 0.6,
      "drop": "Dirt",
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "tamped_path",
      "texture": {
        "atlas": "blocks_main",
        "top": "farmland_wet",
        "side": "dirt",
        "bottom": "dirt"
      },
      "effective_tool": "shovel",
      "creative": false,
      "label": "Farmland Wet",
      "sprite": [
        48,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 61,
      "name": "Wild Farmland",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.6,
      "blast_resistance": 0.6,
      "drop": "Dirt",
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "tamped_path",
      "texture": {
        "atlas": "blocks_main",
        "top": "farmland_dry",
        "side": "dirt",
        "bottom": "dirt"
      },
      "effective_tool": "shovel",
      "creative": false,
      "label": "Wild Farmland",
      "sprite": [
        48,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 62,
      "name": "Wheat Crop 0",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "drop": "none",
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "wheat_0",
        "side": "wheat_0",
        "bottom": "wheat_0"
      },
      "creative": false,
      "label": "Wheat Crop 0",
      "sprite": [
        144,
        16,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 63,
      "name": "Wheat Crop 1",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "drop": "none",
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "wheat_1",
        "side": "wheat_1",
        "bottom": "wheat_1"
      },
      "creative": false,
      "label": "Wheat Crop 1",
      "sprite": [
        160,
        16,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 64,
      "name": "Wheat Crop 2",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "drop": "none",
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "wheat_2",
        "side": "wheat_2",
        "bottom": "wheat_2"
      },
      "creative": false,
      "label": "Wheat Crop 2",
      "sprite": [
        176,
        16,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 65,
      "name": "Wheat Crop 3",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "drop": "none",
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "wheat_3",
        "side": "wheat_3",
        "bottom": "wheat_3"
      },
      "creative": false,
      "label": "Wheat Crop 3",
      "sprite": [
        192,
        16,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 66,
      "name": "Carrot Crop 0",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "drop": "none",
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "carrot_0",
        "side": "carrot_0",
        "bottom": "carrot_0"
      },
      "creative": false,
      "label": "Carrot Crop 0",
      "sprite": [
        208,
        16,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 67,
      "name": "Carrot Crop 1",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "drop": "none",
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "carrot_1",
        "side": "carrot_1",
        "bottom": "carrot_1"
      },
      "creative": false,
      "label": "Carrot Crop 1",
      "sprite": [
        224,
        16,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 68,
      "name": "Carrot Crop 2",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "drop": "none",
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "carrot_2",
        "side": "carrot_2",
        "bottom": "carrot_2"
      },
      "creative": false,
      "label": "Carrot Crop 2",
      "sprite": [
        240,
        16,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 69,
      "name": "Carrot Crop 3",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "drop": "none",
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "carrot_3",
        "side": "carrot_3",
        "bottom": "carrot_3"
      },
      "creative": false,
      "label": "Carrot Crop 3",
      "sprite": [
        256,
        16,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 81,
      "name": "Diamond Ore",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 3.0,
      "blast_resistance": 3,
      "drop": "Diamond",
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "diamond_ore",
        "side": "diamond_ore",
        "bottom": "diamond_ore"
      },
      "effective_tool": "pickaxe",
      "harvest_tier": 3,
      "label": "Diamond Ore",
      "sprite": [
        448,
        16,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 124,
      "name": "Spruce Sapling",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "spruce_sapling",
        "side": "spruce_sapling",
        "bottom": "spruce_sapling"
      },
      "label": "Spruce Sapling",
      "sprite": [
        112,
        32,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 125,
      "name": "Torch",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "break_time": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "light_emission": 14,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_torch_flame",
        "side": "oc_torch_wood",
        "bottom": "oc_torch_wood"
      },
      "shape": "torch",
      "transparent": true,
      "label": "Torch",
      "sprite": [
        240,
        80,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 126,
      "name": "Stone Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "stone",
        "side": "stone",
        "bottom": "stone"
      },
      "orientation": "facing",
      "label": "Stone Stairs",
      "sprite": [
        16,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 127,
      "name": "Stone Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "stone",
        "side": "stone",
        "bottom": "stone"
      },
      "label": "Stone Slab",
      "sprite": [
        16,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 128,
      "name": "Oak Sapling",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oak_sapling",
        "side": "oak_sapling",
        "bottom": "oak_sapling"
      },
      "label": "Oak Sapling",
      "sprite": [
        144,
        32,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 129,
      "name": "Birch Sapling",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "birch_sapling",
        "side": "birch_sapling",
        "bottom": "birch_sapling"
      },
      "label": "Birch Sapling",
      "sprite": [
        160,
        32,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 130,
      "name": "Jungle Sapling",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "jungle_sapling",
        "side": "jungle_sapling",
        "bottom": "jungle_sapling"
      },
      "label": "Jungle Sapling",
      "sprite": [
        176,
        32,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 131,
      "name": "Acacia Sapling",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "acacia_sapling",
        "side": "acacia_sapling",
        "bottom": "acacia_sapling"
      },
      "label": "Acacia Sapling",
      "sprite": [
        192,
        32,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 132,
      "name": "Slimewood Sapling",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "slimewood_sapling",
        "side": "slimewood_sapling",
        "bottom": "slimewood_sapling"
      },
      "label": "Slimewood Sapling",
      "sprite": [
        208,
        32,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 133,
      "name": "Slimewood Planks",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "slimewood_planks",
        "side": "slimewood_planks",
        "bottom": "slimewood_planks"
      },
      "effective_tool": "axe",
      "label": "Slimewood Planks",
      "sprite": [
        224,
        32,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 139,
      "name": "Coal Ore",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 3.0,
      "blast_resistance": 3,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "coal_ore",
        "side": "coal_ore",
        "bottom": "coal_ore"
      },
      "effective_tool": "pickaxe",
      "harvest_tier": 0,
      "drop": "Coal",
      "label": "Coal Ore",
      "sprite": [
        304,
        32,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 140,
      "name": "Copper Ore",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 3.0,
      "blast_resistance": 3,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "copper_ore",
        "side": "copper_ore",
        "bottom": "copper_ore"
      },
      "effective_tool": "pickaxe",
      "harvest_tier": 1,
      "drop": "Raw Copper",
      "drop_count": 2,
      "drop_count_max": 8,
      "label": "Copper Ore",
      "sprite": [
        320,
        32,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 156,
      "name": "Copper Wire",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "wire",
      "texture": {
        "atlas": "blocks_main",
        "top": "copper_wire",
        "side": "copper_wire",
        "bottom": "copper_wire"
      },
      "label": "Copper Wire",
      "sprite": [
        592,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 157,
      "name": "Lever",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "lever",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_lever_stone",
        "side": "oc_lever_wood",
        "bottom": "oc_lever_metal"
      },
      "drop": "self",
      "label": "Lever",
      "sprite": [
        176,
        80,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 158,
      "name": "Lever On",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "lever",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_lever_stone",
        "side": "oc_lever_wood",
        "bottom": "oc_lever_metal_on"
      },
      "drop": "Lever",
      "creative": false,
      "label": "Lever On",
      "sprite": [
        176,
        80,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 159,
      "name": "Button",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "button",
      "texture": {
        "atlas": "blocks_main",
        "top": "button",
        "side": "button",
        "bottom": "button"
      },
      "drop": "self",
      "label": "Button",
      "sprite": [
        640,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 160,
      "name": "Button Pressed",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "button",
      "texture": {
        "atlas": "blocks_main",
        "top": "button_pressed",
        "side": "button_pressed",
        "bottom": "button_pressed"
      },
      "drop": "Button",
      "creative": false,
      "label": "Button Pressed",
      "sprite": [
        656,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 161,
      "name": "Signal Clamp",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "shape": "copper_torch",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_lamp_on",
        "side": "oc_torch_wood",
        "bottom": "oc_torch_wood"
      },
      "drop": "self",
      "label": "Signal Clamp",
      "sprite": [
        240,
        80,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 162,
      "name": "Signal Clamp Off",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "shape": "copper_torch",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_lamp_off",
        "side": "oc_torch_wood",
        "bottom": "oc_torch_wood"
      },
      "drop": "Signal Clamp",
      "creative": false,
      "label": "Signal Clamp Off",
      "sprite": [
        240,
        80,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 163,
      "name": "Repeater",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "plate",
      "texture": {
        "atlas": "blocks_main",
        "top": "repeater_off",
        "side": "repeater_off",
        "bottom": "repeater_off"
      },
      "drop": "self",
      "label": "Repeater",
      "sprite": [
        704,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 164,
      "name": "Repeater On",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "plate",
      "texture": {
        "atlas": "blocks_main",
        "top": "repeater_on",
        "side": "repeater_on",
        "bottom": "repeater_on"
      },
      "drop": "Repeater",
      "creative": false,
      "label": "Repeater On",
      "sprite": [
        720,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 165,
      "name": "Mantle Stone",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": -1.0,
      "blast_resistance": 3600000,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "deep_stone",
        "side": "deep_stone",
        "bottom": "deep_stone"
      },
      "label": "Mantle Stone",
      "sprite": [
        144,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 166,
      "name": "Beech Log",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.2,
      "blast_resistance": 2.2,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "orientation": "axis",
      "effective_tool": "axe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "beech_log_top",
        "side": "beech_log_side",
        "bottom": "beech_log_top"
      },
      "label": "Beech Log",
      "sprite": [
        736,
        32,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 167,
      "name": "Beech Leaves",
      "solid": true,
      "opaque": false,
      "can_update": true,
      "hardness": 0.2,
      "blast_resistance": 0.2,
      "mesh_type": "Flora",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "Beech Sapling",
      "drop_chance": 0.045,
      "drop_count": 1,
      "texture": {
        "atlas": "blocks_main",
        "top": "beech_leaves",
        "side": "beech_leaves",
        "bottom": "beech_leaves"
      },
      "label": "Beech Leaves",
      "sprite": [
        768,
        32,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 168,
      "name": "Redwood Log",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.2,
      "blast_resistance": 2.2,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "orientation": "axis",
      "effective_tool": "axe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "redwood_log_top",
        "side": "redwood_log_side",
        "bottom": "redwood_log_top"
      },
      "label": "Redwood Log",
      "sprite": [
        816,
        32,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 169,
      "name": "Redwood Leaves",
      "solid": true,
      "opaque": false,
      "can_update": true,
      "hardness": 0.2,
      "blast_resistance": 0.2,
      "mesh_type": "Flora",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "Redwood Sapling",
      "drop_chance": 0.045,
      "drop_count": 1,
      "texture": {
        "atlas": "blocks_main",
        "top": "redwood_leaves",
        "side": "redwood_leaves",
        "bottom": "redwood_leaves"
      },
      "label": "Redwood Leaves",
      "sprite": [
        848,
        32,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 170,
      "name": "Mangrove Log",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.2,
      "blast_resistance": 2.2,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "orientation": "axis",
      "effective_tool": "axe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "mangrove_log_top",
        "side": "mangrove_log_side",
        "bottom": "mangrove_log_top"
      },
      "label": "Mangrove Log",
      "sprite": [
        896,
        32,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 171,
      "name": "Mangrove Leaves",
      "solid": true,
      "opaque": false,
      "can_update": true,
      "hardness": 0.2,
      "blast_resistance": 0.2,
      "mesh_type": "Flora",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "Mangrove Sapling",
      "drop_chance": 0.045,
      "drop_count": 1,
      "texture": {
        "atlas": "blocks_main",
        "top": "mangrove_leaves",
        "side": "mangrove_leaves",
        "bottom": "mangrove_leaves"
      },
      "label": "Mangrove Leaves",
      "sprite": [
        928,
        32,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 172,
      "name": "Willow Log",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.2,
      "blast_resistance": 2.2,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "orientation": "axis",
      "effective_tool": "axe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "willow_log_top",
        "side": "willow_log_side",
        "bottom": "willow_log_top"
      },
      "label": "Willow Log",
      "sprite": [
        976,
        32,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 173,
      "name": "Willow Leaves",
      "solid": true,
      "opaque": false,
      "can_update": true,
      "hardness": 0.2,
      "blast_resistance": 0.2,
      "mesh_type": "Flora",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "Willow Sapling",
      "drop_chance": 0.045,
      "drop_count": 1,
      "texture": {
        "atlas": "blocks_main",
        "top": "willow_leaves",
        "side": "willow_leaves",
        "bottom": "willow_leaves"
      },
      "label": "Willow Leaves",
      "sprite": [
        1008,
        32,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 174,
      "name": "Skywood Log",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.2,
      "blast_resistance": 2.2,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "orientation": "axis",
      "effective_tool": "axe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "skywood_log_top",
        "side": "skywood_log_side",
        "bottom": "skywood_log_top"
      },
      "label": "Skywood Log",
      "sprite": [
        32,
        48,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 175,
      "name": "Skywood Leaves",
      "solid": true,
      "opaque": false,
      "can_update": true,
      "hardness": 0.2,
      "blast_resistance": 0.2,
      "mesh_type": "Flora",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "Skywood Sapling",
      "drop_chance": 0.045,
      "drop_count": 1,
      "texture": {
        "atlas": "blocks_main",
        "top": "skywood_leaves",
        "side": "skywood_leaves",
        "bottom": "skywood_leaves"
      },
      "label": "Skywood Leaves",
      "sprite": [
        64,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 176,
      "name": "Glowwood Log",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.2,
      "blast_resistance": 2.2,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "orientation": "axis",
      "effective_tool": "axe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "glowwood_log_top",
        "side": "glowwood_log_side",
        "bottom": "glowwood_log_top"
      },
      "label": "Glowwood Log",
      "sprite": [
        112,
        48,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 177,
      "name": "Glowwood Leaves",
      "solid": true,
      "opaque": false,
      "can_update": true,
      "hardness": 0.2,
      "blast_resistance": 0.2,
      "mesh_type": "Flora",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "Glowwood Sapling",
      "drop_chance": 0.045,
      "drop_count": 1,
      "texture": {
        "atlas": "blocks_main",
        "top": "glowwood_leaves",
        "side": "glowwood_leaves",
        "bottom": "glowwood_leaves"
      },
      "light_emission": 5,
      "label": "Glowwood Leaves",
      "sprite": [
        144,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 178,
      "name": "Baobab Log",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.2,
      "blast_resistance": 2.2,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "orientation": "axis",
      "effective_tool": "axe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "baobab_log_top",
        "side": "baobab_log_side",
        "bottom": "baobab_log_top"
      },
      "label": "Baobab Log",
      "sprite": [
        192,
        48,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 179,
      "name": "Baobab Leaves",
      "solid": true,
      "opaque": false,
      "can_update": true,
      "hardness": 0.2,
      "blast_resistance": 0.2,
      "mesh_type": "Flora",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "Baobab Sapling",
      "drop_chance": 0.045,
      "drop_count": 1,
      "texture": {
        "atlas": "blocks_main",
        "top": "baobab_leaves",
        "side": "baobab_leaves",
        "bottom": "baobab_leaves"
      },
      "label": "Baobab Leaves",
      "sprite": [
        224,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 180,
      "name": "Palm Log",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.2,
      "blast_resistance": 2.2,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "orientation": "axis",
      "effective_tool": "axe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "palm_log_top",
        "side": "palm_log_side",
        "bottom": "palm_log_top"
      },
      "label": "Palm Log",
      "sprite": [
        272,
        48,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 181,
      "name": "Palm Leaves",
      "solid": true,
      "opaque": false,
      "can_update": true,
      "hardness": 0.2,
      "blast_resistance": 0.2,
      "mesh_type": "Flora",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "Palm Sapling",
      "drop_chance": 0.045,
      "drop_count": 1,
      "texture": {
        "atlas": "blocks_main",
        "top": "palm_leaves",
        "side": "palm_leaves",
        "bottom": "palm_leaves"
      },
      "label": "Palm Leaves",
      "sprite": [
        304,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 182,
      "name": "Kelp",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0.0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "kelp",
        "side": "kelp",
        "bottom": "kelp"
      },
      "label": "Kelp",
      "sprite": [
        416,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 183,
      "name": "Sea Grass",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0.0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "sea_grass",
        "side": "sea_grass",
        "bottom": "sea_grass"
      },
      "label": "Sea Grass",
      "sprite": [
        432,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 184,
      "name": "Brain Coral",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0.0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "coral_brain",
        "side": "coral_brain",
        "bottom": "coral_brain"
      },
      "label": "Brain Coral",
      "sprite": [
        448,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 185,
      "name": "Branch Coral",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0.0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "coral_branch",
        "side": "coral_branch",
        "bottom": "coral_branch"
      },
      "label": "Branch Coral",
      "sprite": [
        464,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 186,
      "name": "Tube Coral",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0.0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "coral_tube",
        "side": "coral_tube",
        "bottom": "coral_tube"
      },
      "label": "Tube Coral",
      "sprite": [
        480,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 187,
      "name": "Coral Fan",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0.0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "coral_fan",
        "side": "coral_fan",
        "bottom": "coral_fan"
      },
      "label": "Coral Fan",
      "sprite": [
        496,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 188,
      "name": "Sea Anemone",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0.0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "sea_anemone",
        "side": "sea_anemone",
        "bottom": "sea_anemone"
      },
      "light_emission": 2,
      "label": "Sea Anemone",
      "sprite": [
        512,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 189,
      "name": "Cattail",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0.0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "cattail",
        "side": "cattail",
        "bottom": "cattail"
      },
      "label": "Cattail",
      "sprite": [
        528,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 190,
      "name": "Reed",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0.0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "reed",
        "side": "reed",
        "bottom": "reed"
      },
      "drop": "Sugar Cane",
      "label": "Reed",
      "sprite": [
        544,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 191,
      "name": "Cactus",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0.0,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "cactus_top",
        "side": "cactus",
        "bottom": "cactus_bottom"
      },
      "label": "Cactus",
      "sprite": [
        560,
        48,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 192,
      "name": "Dry Bush",
      "drop": "Stick",
      "drop_chance": 0.6666667,
      "drop_count": 1,
      "drop_count_max": 2,
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0.0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "dead_bush",
        "side": "dead_bush",
        "bottom": "dead_bush"
      },
      "label": "Dry Bush",
      "sprite": [
        688,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 193,
      "name": "Glow Bloom",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0.0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "glow_bloom",
        "side": "glow_bloom",
        "bottom": "glow_bloom"
      },
      "light_emission": 13,
      "label": "Glow Bloom",
      "sprite": [
        592,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 194,
      "name": "Sky Vine",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0.0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "sky_vine",
        "side": "sky_vine",
        "bottom": "sky_vine"
      },
      "label": "Sky Vine",
      "sprite": [
        608,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 195,
      "name": "Sky Flower",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0.0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "sky_flower",
        "side": "sky_flower",
        "bottom": "sky_flower"
      },
      "light_emission": 2,
      "label": "Sky Flower",
      "sprite": [
        624,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 196,
      "name": "Mangrove Root",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 2.0,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "mangrove_root",
        "side": "mangrove_root",
        "bottom": "mangrove_root"
      },
      "effective_tool": "axe",
      "drop": "self",
      "label": "Mangrove Root",
      "sprite": [
        640,
        48,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 197,
      "name": "Bog Grass",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0.0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "bog_grass",
        "side": "bog_grass",
        "bottom": "bog_grass"
      },
      "label": "Bog Grass",
      "sprite": [
        656,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 198,
      "name": "Blue Orchid",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0.0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "blue_orchid",
        "side": "blue_orchid",
        "bottom": "blue_orchid"
      },
      "label": "Blue Orchid",
      "sprite": [
        672,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 199,
      "name": "Dead Bush",
      "drop": "Stick",
      "drop_chance": 0.6666667,
      "drop_count": 1,
      "drop_count_max": 2,
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0.0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "dead_bush",
        "side": "dead_bush",
        "bottom": "dead_bush"
      },
      "label": "Dead Bush",
      "sprite": [
        688,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 200,
      "name": "Wildflower",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0.0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "wildflower",
        "side": "wildflower",
        "bottom": "wildflower"
      },
      "label": "Wildflower",
      "sprite": [
        704,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 201,
      "name": "Beech Planks",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3.0,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "axe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "beech_planks",
        "side": "beech_planks",
        "bottom": "beech_planks"
      },
      "label": "Beech Planks",
      "sprite": [
        784,
        32,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 202,
      "name": "Redwood Planks",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3.0,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "axe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "redwood_planks",
        "side": "redwood_planks",
        "bottom": "redwood_planks"
      },
      "label": "Redwood Planks",
      "sprite": [
        864,
        32,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 203,
      "name": "Mangrove Planks",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3.0,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "axe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "mangrove_planks",
        "side": "mangrove_planks",
        "bottom": "mangrove_planks"
      },
      "label": "Mangrove Planks",
      "sprite": [
        944,
        32,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 204,
      "name": "Willow Planks",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3.0,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "axe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "willow_planks",
        "side": "willow_planks",
        "bottom": "willow_planks"
      },
      "label": "Willow Planks",
      "sprite": [
        0,
        48,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 205,
      "name": "Skywood Planks",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3.0,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "axe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "skywood_planks",
        "side": "skywood_planks",
        "bottom": "skywood_planks"
      },
      "label": "Skywood Planks",
      "sprite": [
        80,
        48,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 206,
      "name": "Glowwood Planks",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3.0,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "axe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "glowwood_planks",
        "side": "glowwood_planks",
        "bottom": "glowwood_planks"
      },
      "label": "Glowwood Planks",
      "sprite": [
        160,
        48,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 207,
      "name": "Baobab Planks",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3.0,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "axe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "baobab_planks",
        "side": "baobab_planks",
        "bottom": "baobab_planks"
      },
      "label": "Baobab Planks",
      "sprite": [
        240,
        48,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 208,
      "name": "Palm Planks",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3.0,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "axe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "beech_planks",
        "side": "beech_planks",
        "bottom": "beech_planks"
      },
      "label": "Palm Planks",
      "sprite": [
        784,
        32,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 209,
      "name": "Beech Sapling",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "beech_sapling",
        "side": "beech_sapling",
        "bottom": "beech_sapling"
      },
      "label": "Beech Sapling",
      "sprite": [
        800,
        32,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 210,
      "name": "Redwood Sapling",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "redwood_sapling",
        "side": "redwood_sapling",
        "bottom": "redwood_sapling"
      },
      "label": "Redwood Sapling",
      "sprite": [
        880,
        32,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 211,
      "name": "Mangrove Sapling",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "mangrove_sapling",
        "side": "mangrove_sapling",
        "bottom": "mangrove_sapling"
      },
      "label": "Mangrove Sapling",
      "sprite": [
        960,
        32,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 212,
      "name": "Willow Sapling",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "willow_sapling",
        "side": "willow_sapling",
        "bottom": "willow_sapling"
      },
      "label": "Willow Sapling",
      "sprite": [
        16,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 213,
      "name": "Skywood Sapling",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "skywood_sapling",
        "side": "skywood_sapling",
        "bottom": "skywood_sapling"
      },
      "label": "Skywood Sapling",
      "sprite": [
        96,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 214,
      "name": "Glowwood Sapling",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "glowwood_sapling",
        "side": "glowwood_sapling",
        "bottom": "glowwood_sapling"
      },
      "label": "Glowwood Sapling",
      "sprite": [
        176,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 215,
      "name": "Baobab Sapling",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "baobab_sapling",
        "side": "baobab_sapling",
        "bottom": "baobab_sapling"
      },
      "label": "Baobab Sapling",
      "sprite": [
        256,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 216,
      "name": "Palm Sapling",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "palm_sapling",
        "side": "palm_sapling",
        "bottom": "palm_sapling"
      },
      "label": "Palm Sapling",
      "sprite": [
        336,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 217,
      "name": "Cherry Log",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.2,
      "blast_resistance": 2.2,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "orientation": "axis",
      "effective_tool": "axe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "cherry_log_top",
        "side": "cherry_log_side",
        "bottom": "cherry_log_top"
      },
      "label": "Cherry Log",
      "sprite": [
        352,
        48,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 218,
      "name": "Cherry Leaves",
      "solid": true,
      "opaque": false,
      "can_update": true,
      "hardness": 0.2,
      "blast_resistance": 0.2,
      "mesh_type": "Flora",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "Cherry Sapling",
      "drop_chance": 0.045,
      "drop_count": 1,
      "texture": {
        "atlas": "blocks_main",
        "top": "cherry_leaves",
        "side": "cherry_leaves",
        "bottom": "cherry_leaves"
      },
      "label": "Cherry Leaves",
      "sprite": [
        384,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 219,
      "name": "Cherry Planks",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3.0,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "axe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "cherry_planks",
        "side": "cherry_planks",
        "bottom": "cherry_planks"
      },
      "label": "Cherry Planks",
      "sprite": [
        400,
        48,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 220,
      "name": "Cherry Sapling",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "cherry_sapling",
        "side": "cherry_sapling",
        "bottom": "cherry_sapling"
      },
      "label": "Cherry Sapling",
      "sprite": [
        720,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 221,
      "name": "Aspen Log",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.2,
      "blast_resistance": 4.4,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "orientation": "axis",
      "effective_tool": "axe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "aspen_log_top",
        "side": "aspen_log_side",
        "bottom": "aspen_log_top"
      },
      "label": "Aspen Log",
      "sprite": [
        736,
        48,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 222,
      "name": "Aspen Leaves",
      "solid": true,
      "opaque": false,
      "can_update": true,
      "hardness": 0.2,
      "blast_resistance": 0.4,
      "mesh_type": "Flora",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "Aspen Sapling",
      "drop_chance": 0.045,
      "drop_count": 1,
      "texture": {
        "atlas": "blocks_main",
        "top": "aspen_leaves",
        "side": "aspen_leaves",
        "bottom": "aspen_leaves"
      },
      "label": "Aspen Leaves",
      "sprite": [
        768,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 223,
      "name": "Aspen Planks",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 4.0,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "axe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "aspen_planks",
        "side": "aspen_planks",
        "bottom": "aspen_planks"
      },
      "label": "Aspen Planks",
      "sprite": [
        784,
        48,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 224,
      "name": "Aspen Sapling",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0.0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "aspen_sapling",
        "side": "aspen_sapling",
        "bottom": "aspen_sapling"
      },
      "label": "Aspen Sapling",
      "sprite": [
        800,
        48,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 225,
      "name": "Oak Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oak_planks",
        "side": "oak_planks",
        "bottom": "oak_planks"
      },
      "orientation": "facing",
      "label": "Oak Stairs",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 226,
      "name": "Oak Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oak_planks",
        "side": "oak_planks",
        "bottom": "oak_planks"
      },
      "label": "Oak Slab",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 227,
      "name": "Birch Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "birch_planks",
        "side": "birch_planks",
        "bottom": "birch_planks"
      },
      "orientation": "facing",
      "label": "Birch Stairs",
      "sprite": [
        384,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 228,
      "name": "Birch Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "birch_planks",
        "side": "birch_planks",
        "bottom": "birch_planks"
      },
      "label": "Birch Slab",
      "sprite": [
        384,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 229,
      "name": "Spruce Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "spruce_planks",
        "side": "spruce_planks",
        "bottom": "spruce_planks"
      },
      "orientation": "facing",
      "label": "Spruce Stairs",
      "sprite": [
        448,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 230,
      "name": "Spruce Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "spruce_planks",
        "side": "spruce_planks",
        "bottom": "spruce_planks"
      },
      "label": "Spruce Slab",
      "sprite": [
        448,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 231,
      "name": "Jungle Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "jungle_planks",
        "side": "jungle_planks",
        "bottom": "jungle_planks"
      },
      "orientation": "facing",
      "label": "Jungle Stairs",
      "sprite": [
        512,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 232,
      "name": "Jungle Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "jungle_planks",
        "side": "jungle_planks",
        "bottom": "jungle_planks"
      },
      "label": "Jungle Slab",
      "sprite": [
        512,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 233,
      "name": "Acacia Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "acacia_planks",
        "side": "acacia_planks",
        "bottom": "acacia_planks"
      },
      "orientation": "facing",
      "label": "Acacia Stairs",
      "sprite": [
        576,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 234,
      "name": "Acacia Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "acacia_planks",
        "side": "acacia_planks",
        "bottom": "acacia_planks"
      },
      "label": "Acacia Slab",
      "sprite": [
        576,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 235,
      "name": "Slimewood Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "slimewood_planks",
        "side": "slimewood_planks",
        "bottom": "slimewood_planks"
      },
      "orientation": "facing",
      "label": "Slimewood Stairs",
      "sprite": [
        224,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 236,
      "name": "Slimewood Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "slimewood_planks",
        "side": "slimewood_planks",
        "bottom": "slimewood_planks"
      },
      "label": "Slimewood Slab",
      "sprite": [
        224,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 237,
      "name": "Beech Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "beech_planks",
        "side": "beech_planks",
        "bottom": "beech_planks"
      },
      "orientation": "facing",
      "label": "Beech Stairs",
      "sprite": [
        784,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 238,
      "name": "Beech Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "beech_planks",
        "side": "beech_planks",
        "bottom": "beech_planks"
      },
      "label": "Beech Slab",
      "sprite": [
        784,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 239,
      "name": "Redwood Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "redwood_planks",
        "side": "redwood_planks",
        "bottom": "redwood_planks"
      },
      "orientation": "facing",
      "label": "Redwood Stairs",
      "sprite": [
        864,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 240,
      "name": "Redwood Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "redwood_planks",
        "side": "redwood_planks",
        "bottom": "redwood_planks"
      },
      "label": "Redwood Slab",
      "sprite": [
        864,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 241,
      "name": "Mangrove Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "mangrove_planks",
        "side": "mangrove_planks",
        "bottom": "mangrove_planks"
      },
      "orientation": "facing",
      "label": "Mangrove Stairs",
      "sprite": [
        944,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 242,
      "name": "Mangrove Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "mangrove_planks",
        "side": "mangrove_planks",
        "bottom": "mangrove_planks"
      },
      "label": "Mangrove Slab",
      "sprite": [
        944,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 243,
      "name": "Willow Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "willow_planks",
        "side": "willow_planks",
        "bottom": "willow_planks"
      },
      "orientation": "facing",
      "label": "Willow Stairs",
      "sprite": [
        0,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 244,
      "name": "Willow Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "baobab_planks",
        "side": "baobab_planks",
        "bottom": "baobab_planks"
      },
      "label": "Willow Slab",
      "sprite": [
        240,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 245,
      "name": "Skywood Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "skywood_planks",
        "side": "skywood_planks",
        "bottom": "skywood_planks"
      },
      "orientation": "facing",
      "label": "Skywood Stairs",
      "sprite": [
        80,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 246,
      "name": "Skywood Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "skywood_planks",
        "side": "skywood_planks",
        "bottom": "skywood_planks"
      },
      "label": "Skywood Slab",
      "sprite": [
        80,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 247,
      "name": "Glowwood Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "glowwood_planks",
        "side": "glowwood_planks",
        "bottom": "glowwood_planks"
      },
      "orientation": "facing",
      "label": "Glowwood Stairs",
      "sprite": [
        160,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 248,
      "name": "Glowwood Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "glowwood_planks",
        "side": "glowwood_planks",
        "bottom": "glowwood_planks"
      },
      "label": "Glowwood Slab",
      "sprite": [
        160,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 249,
      "name": "Baobab Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "baobab_planks",
        "side": "baobab_planks",
        "bottom": "baobab_planks"
      },
      "orientation": "facing",
      "label": "Baobab Stairs",
      "sprite": [
        240,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 250,
      "name": "Baobab Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "baobab_planks",
        "side": "baobab_planks",
        "bottom": "baobab_planks"
      },
      "label": "Baobab Slab",
      "sprite": [
        240,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 251,
      "name": "Palm Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "palm_planks",
        "side": "palm_planks",
        "bottom": "palm_planks"
      },
      "orientation": "facing",
      "label": "Palm Stairs",
      "sprite": [
        320,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 252,
      "name": "Palm Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "palm_planks",
        "side": "palm_planks",
        "bottom": "palm_planks"
      },
      "label": "Palm Slab",
      "sprite": [
        320,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 253,
      "name": "Cherry Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "cherry_planks",
        "side": "cherry_planks",
        "bottom": "cherry_planks"
      },
      "orientation": "facing",
      "label": "Cherry Stairs",
      "sprite": [
        400,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 254,
      "name": "Cherry Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "cherry_planks",
        "side": "cherry_planks",
        "bottom": "cherry_planks"
      },
      "label": "Cherry Slab",
      "sprite": [
        400,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 255,
      "name": "Aspen Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "aspen_planks",
        "side": "aspen_planks",
        "bottom": "aspen_planks"
      },
      "orientation": "facing",
      "label": "Aspen Stairs",
      "sprite": [
        784,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 256,
      "name": "Aspen Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "aspen_planks",
        "side": "aspen_planks",
        "bottom": "aspen_planks"
      },
      "label": "Aspen Slab",
      "sprite": [
        784,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 257,
      "name": "Iron Block",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 5,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_iron",
        "side": "opt_iron",
        "bottom": "opt_iron"
      },
      "label": "Iron Block",
      "sprite": [
        816,
        48,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 258,
      "name": "Gold Block",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 3,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_gold",
        "side": "opt_gold",
        "bottom": "opt_gold"
      },
      "label": "Gold Block",
      "sprite": [
        832,
        48,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 259,
      "name": "Copper Block",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 3,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_copper",
        "side": "opt_copper",
        "bottom": "opt_copper"
      },
      "label": "Copper Block",
      "sprite": [
        848,
        48,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 260,
      "name": "Glass",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_glass",
        "side": "opt_glass",
        "bottom": "opt_glass"
      },
      "drop": "none",
      "drop_count": 0,
      "label": "Glass",
      "sprite": [
        864,
        48,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 261,
      "name": "White Wool",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "recolor_white_wool",
        "side": "recolor_white_wool",
        "bottom": "recolor_white_wool"
      },
      "label": "White Wool",
      "sprite": [
        992,
        64,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 262,
      "name": "Red Wool",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "recolor_red_wool",
        "side": "recolor_red_wool",
        "bottom": "recolor_red_wool"
      },
      "label": "Red Wool",
      "sprite": [
        1008,
        64,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 263,
      "name": "Brick Block",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_brick",
        "side": "opt_brick",
        "bottom": "opt_brick"
      },
      "label": "Brick Block",
      "sprite": [
        944,
        48,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 264,
      "name": "Chain",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "chain",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_chain",
        "side": "opt_chain",
        "bottom": "opt_chain"
      },
      "label": "Chain",
      "sprite": [
        928,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 265,
      "name": "Birch Fence",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_birch_end",
        "side": "joinery_birch_side",
        "bottom": "joinery_birch_end",
        "icon": "joinery_birch_fence_icon"
      },
      "label": "Birch Fence",
      "sprite": [
        560,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 266,
      "name": "Birch Fence Gate",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence_gate",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_birch_end",
        "side": "joinery_birch_side",
        "bottom": "joinery_birch_end",
        "icon": "joinery_birch_gate_icon"
      },
      "label": "Birch Fence Gate",
      "sprite": [
        560,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 267,
      "name": "Birch Door",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "door",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_birch_door_face",
        "side": "oc_birch_door_edge",
        "bottom": "oc_birch_door_upper",
        "icon": "oc_birch_door_item",
        "furniture_palette": "birch_planks",
        "south": "oc_birch_door_full"
      },
      "label": "Birch Door",
      "sprite": [
        96,
        224,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 268,
      "name": "Birch Trapdoor",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trapdoor",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_birch_trapdoor_face",
        "side": "oc_birch_trapdoor_edge",
        "bottom": "oc_birch_trapdoor_face",
        "icon": "oc_birch_trapdoor_item",
        "furniture_palette": "birch_planks"
      },
      "label": "Birch Trapdoor",
      "sprite": [
        160,
        224,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 269,
      "name": "Birch Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "birch_planks",
        "side": "birch_planks",
        "bottom": "birch_planks"
      },
      "label": "Birch Pressure Plate",
      "sprite": [
        384,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 270,
      "name": "Birch Button",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "button",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "birch_planks",
        "side": "birch_planks",
        "bottom": "birch_planks"
      },
      "label": "Birch Button",
      "sprite": [
        384,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 271,
      "name": "Birch Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "birch_planks",
        "side": "birch_planks",
        "bottom": "birch_planks"
      },
      "label": "Birch Sign",
      "sprite": [
        384,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 272,
      "name": "Birch Hanging Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "hanging_sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "birch_planks",
        "side": "birch_planks",
        "bottom": "birch_planks"
      },
      "label": "Birch Hanging Sign",
      "sprite": [
        384,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 273,
      "name": "Spruce Fence",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_spruce_end",
        "side": "joinery_spruce_side",
        "bottom": "joinery_spruce_end",
        "icon": "joinery_spruce_fence_icon"
      },
      "label": "Spruce Fence",
      "sprite": [
        592,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 274,
      "name": "Spruce Fence Gate",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence_gate",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_spruce_end",
        "side": "joinery_spruce_side",
        "bottom": "joinery_spruce_end",
        "icon": "joinery_spruce_gate_icon"
      },
      "label": "Spruce Fence Gate",
      "sprite": [
        592,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 275,
      "name": "Spruce Door",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "door",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_spruce_door_face",
        "side": "oc_spruce_door_edge",
        "bottom": "oc_spruce_door_upper",
        "icon": "oc_spruce_door_item",
        "furniture_palette": "spruce_planks",
        "south": "oc_spruce_door_full"
      },
      "label": "Spruce Door",
      "sprite": [
        208,
        224,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 276,
      "name": "Spruce Trapdoor",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trapdoor",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_spruce_trapdoor_face",
        "side": "oc_spruce_trapdoor_edge",
        "bottom": "oc_spruce_trapdoor_face",
        "icon": "oc_spruce_trapdoor_item",
        "furniture_palette": "spruce_planks"
      },
      "label": "Spruce Trapdoor",
      "sprite": [
        272,
        224,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 277,
      "name": "Spruce Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "spruce_planks",
        "side": "spruce_planks",
        "bottom": "spruce_planks"
      },
      "label": "Spruce Pressure Plate",
      "sprite": [
        448,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 278,
      "name": "Spruce Button",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "button",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "spruce_planks",
        "side": "spruce_planks",
        "bottom": "spruce_planks"
      },
      "label": "Spruce Button",
      "sprite": [
        448,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 279,
      "name": "Spruce Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "spruce_planks",
        "side": "spruce_planks",
        "bottom": "spruce_planks"
      },
      "label": "Spruce Sign",
      "sprite": [
        448,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 280,
      "name": "Spruce Hanging Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "hanging_sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "spruce_planks",
        "side": "spruce_planks",
        "bottom": "spruce_planks"
      },
      "label": "Spruce Hanging Sign",
      "sprite": [
        448,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 281,
      "name": "Jungle Fence",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_jungle_end",
        "side": "joinery_jungle_side",
        "bottom": "joinery_jungle_end",
        "icon": "joinery_jungle_fence_icon"
      },
      "label": "Jungle Fence",
      "sprite": [
        624,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 282,
      "name": "Jungle Fence Gate",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence_gate",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_jungle_end",
        "side": "joinery_jungle_side",
        "bottom": "joinery_jungle_end",
        "icon": "joinery_jungle_gate_icon"
      },
      "label": "Jungle Fence Gate",
      "sprite": [
        624,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 283,
      "name": "Jungle Door",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "door",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_jungle_door_face",
        "side": "oc_jungle_door_edge",
        "bottom": "oc_jungle_door_upper",
        "icon": "oc_jungle_door_item",
        "furniture_palette": "jungle_planks",
        "south": "oc_jungle_door_full"
      },
      "label": "Jungle Door",
      "sprite": [
        320,
        224,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 284,
      "name": "Jungle Trapdoor",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trapdoor",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_jungle_trapdoor_face",
        "side": "oc_jungle_trapdoor_edge",
        "bottom": "oc_jungle_trapdoor_face",
        "icon": "oc_jungle_trapdoor_item",
        "furniture_palette": "jungle_planks"
      },
      "label": "Jungle Trapdoor",
      "sprite": [
        384,
        224,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 285,
      "name": "Jungle Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "jungle_planks",
        "side": "jungle_planks",
        "bottom": "jungle_planks"
      },
      "label": "Jungle Pressure Plate",
      "sprite": [
        512,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 286,
      "name": "Jungle Button",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "button",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "jungle_planks",
        "side": "jungle_planks",
        "bottom": "jungle_planks"
      },
      "label": "Jungle Button",
      "sprite": [
        512,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 287,
      "name": "Jungle Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "jungle_planks",
        "side": "jungle_planks",
        "bottom": "jungle_planks"
      },
      "label": "Jungle Sign",
      "sprite": [
        512,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 288,
      "name": "Jungle Hanging Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "hanging_sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "jungle_planks",
        "side": "jungle_planks",
        "bottom": "jungle_planks"
      },
      "label": "Jungle Hanging Sign",
      "sprite": [
        512,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 289,
      "name": "Acacia Fence",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_acacia_end",
        "side": "joinery_acacia_side",
        "bottom": "joinery_acacia_end",
        "icon": "joinery_acacia_fence_icon"
      },
      "label": "Acacia Fence",
      "sprite": [
        528,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 290,
      "name": "Acacia Fence Gate",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence_gate",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_acacia_end",
        "side": "joinery_acacia_side",
        "bottom": "joinery_acacia_end",
        "icon": "joinery_acacia_gate_icon"
      },
      "label": "Acacia Fence Gate",
      "sprite": [
        528,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 291,
      "name": "Acacia Door",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "door",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_acacia_door_face",
        "side": "oc_acacia_door_edge",
        "bottom": "oc_acacia_door_upper",
        "icon": "oc_acacia_door_item",
        "furniture_palette": "acacia_planks",
        "south": "oc_acacia_door_full"
      },
      "label": "Acacia Door",
      "sprite": [
        432,
        224,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 292,
      "name": "Acacia Trapdoor",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trapdoor",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_acacia_trapdoor_face",
        "side": "oc_acacia_trapdoor_edge",
        "bottom": "oc_acacia_trapdoor_face",
        "icon": "oc_acacia_trapdoor_item",
        "furniture_palette": "acacia_planks"
      },
      "label": "Acacia Trapdoor",
      "sprite": [
        496,
        224,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 293,
      "name": "Acacia Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "acacia_planks",
        "side": "acacia_planks",
        "bottom": "acacia_planks"
      },
      "label": "Acacia Pressure Plate",
      "sprite": [
        576,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 294,
      "name": "Acacia Button",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "button",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "acacia_planks",
        "side": "acacia_planks",
        "bottom": "acacia_planks"
      },
      "label": "Acacia Button",
      "sprite": [
        576,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 295,
      "name": "Acacia Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "acacia_planks",
        "side": "acacia_planks",
        "bottom": "acacia_planks"
      },
      "label": "Acacia Sign",
      "sprite": [
        576,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 296,
      "name": "Acacia Hanging Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "hanging_sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "acacia_planks",
        "side": "acacia_planks",
        "bottom": "acacia_planks"
      },
      "label": "Acacia Hanging Sign",
      "sprite": [
        576,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 297,
      "name": "Oak Fence",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_oak_end",
        "side": "joinery_oak_side",
        "bottom": "joinery_oak_end",
        "icon": "joinery_oak_fence_icon"
      },
      "label": "Oak Fence",
      "sprite": [
        464,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 298,
      "name": "Oak Fence Gate",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence_gate",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_oak_end",
        "side": "joinery_oak_side",
        "bottom": "joinery_oak_end",
        "icon": "joinery_oak_gate_icon"
      },
      "label": "Oak Fence Gate",
      "sprite": [
        464,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 299,
      "name": "Oak Door",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "door",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_oak_door_face",
        "side": "oc_oak_door_edge",
        "bottom": "oc_oak_door_upper",
        "icon": "oc_oak_door_item",
        "furniture_palette": "oak_planks",
        "south": "oc_oak_door_full"
      },
      "label": "Oak Door",
      "sprite": [
        544,
        224,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 300,
      "name": "Oak Trapdoor",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trapdoor",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_oak_trapdoor_face",
        "side": "oc_oak_trapdoor_edge",
        "bottom": "oc_oak_trapdoor_face",
        "icon": "oc_oak_trapdoor_item",
        "furniture_palette": "oak_planks"
      },
      "label": "Oak Trapdoor",
      "sprite": [
        608,
        224,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 301,
      "name": "Oak Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oak_planks",
        "side": "oak_planks",
        "bottom": "oak_planks"
      },
      "label": "Oak Pressure Plate",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 302,
      "name": "Oak Button",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "button",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oak_planks",
        "side": "oak_planks",
        "bottom": "oak_planks"
      },
      "label": "Oak Button",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 303,
      "name": "Oak Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oak_planks",
        "side": "oak_planks",
        "bottom": "oak_planks"
      },
      "label": "Oak Sign",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 304,
      "name": "Oak Hanging Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "hanging_sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oak_planks",
        "side": "oak_planks",
        "bottom": "oak_planks"
      },
      "label": "Oak Hanging Sign",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 305,
      "name": "Slimewood Fence",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_slimewood_end",
        "side": "joinery_slimewood_side",
        "bottom": "joinery_slimewood_end",
        "icon": "joinery_slimewood_fence_icon"
      },
      "label": "Slimewood Fence",
      "sprite": [
        656,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 306,
      "name": "Slimewood Fence Gate",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence_gate",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_slimewood_end",
        "side": "joinery_slimewood_side",
        "bottom": "joinery_slimewood_end",
        "icon": "joinery_slimewood_gate_icon"
      },
      "label": "Slimewood Fence Gate",
      "sprite": [
        656,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 307,
      "name": "Slimewood Door",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "door",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_slimewood_door_face",
        "side": "oc_slimewood_door_edge",
        "bottom": "oc_slimewood_door_upper",
        "icon": "oc_slimewood_door_item",
        "furniture_palette": "slimewood_planks",
        "south": "oc_slimewood_door_full"
      },
      "label": "Slimewood Door",
      "sprite": [
        656,
        224,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 308,
      "name": "Slimewood Trapdoor",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trapdoor",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_slimewood_trapdoor_face",
        "side": "oc_slimewood_trapdoor_edge",
        "bottom": "oc_slimewood_trapdoor_face",
        "icon": "oc_slimewood_trapdoor_item",
        "furniture_palette": "slimewood_planks"
      },
      "label": "Slimewood Trapdoor",
      "sprite": [
        720,
        224,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 309,
      "name": "Slimewood Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "slimewood_planks",
        "side": "slimewood_planks",
        "bottom": "slimewood_planks"
      },
      "label": "Slimewood Pressure Plate",
      "sprite": [
        224,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 310,
      "name": "Slimewood Button",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "button",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "slimewood_planks",
        "side": "slimewood_planks",
        "bottom": "slimewood_planks"
      },
      "label": "Slimewood Button",
      "sprite": [
        224,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 311,
      "name": "Slimewood Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "slimewood_planks",
        "side": "slimewood_planks",
        "bottom": "slimewood_planks"
      },
      "label": "Slimewood Sign",
      "sprite": [
        224,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 312,
      "name": "Slimewood Hanging Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "hanging_sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "slimewood_planks",
        "side": "slimewood_planks",
        "bottom": "slimewood_planks"
      },
      "label": "Slimewood Hanging Sign",
      "sprite": [
        224,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 313,
      "name": "Beech Fence",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_beech_end",
        "side": "joinery_beech_side",
        "bottom": "joinery_beech_end",
        "icon": "joinery_beech_fence_icon"
      },
      "label": "Beech Fence",
      "sprite": [
        688,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 314,
      "name": "Beech Fence Gate",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence_gate",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_beech_end",
        "side": "joinery_beech_side",
        "bottom": "joinery_beech_end",
        "icon": "joinery_beech_gate_icon"
      },
      "label": "Beech Fence Gate",
      "sprite": [
        688,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 315,
      "name": "Beech Door",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "door",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_beech_door_face",
        "side": "oc_beech_door_edge",
        "bottom": "oc_beech_door_upper",
        "icon": "oc_beech_door_item",
        "furniture_palette": "beech_planks",
        "south": "oc_beech_door_full"
      },
      "label": "Beech Door",
      "sprite": [
        768,
        224,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 316,
      "name": "Beech Trapdoor",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trapdoor",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_beech_trapdoor_face",
        "side": "oc_beech_trapdoor_edge",
        "bottom": "oc_beech_trapdoor_face",
        "icon": "oc_beech_trapdoor_item",
        "furniture_palette": "beech_planks"
      },
      "label": "Beech Trapdoor",
      "sprite": [
        832,
        224,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 317,
      "name": "Beech Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "beech_planks",
        "side": "beech_planks",
        "bottom": "beech_planks"
      },
      "label": "Beech Pressure Plate",
      "sprite": [
        784,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 318,
      "name": "Beech Button",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "button",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "beech_planks",
        "side": "beech_planks",
        "bottom": "beech_planks"
      },
      "label": "Beech Button",
      "sprite": [
        784,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 319,
      "name": "Beech Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "beech_planks",
        "side": "beech_planks",
        "bottom": "beech_planks"
      },
      "label": "Beech Sign",
      "sprite": [
        784,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 320,
      "name": "Beech Hanging Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "hanging_sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "beech_planks",
        "side": "beech_planks",
        "bottom": "beech_planks"
      },
      "label": "Beech Hanging Sign",
      "sprite": [
        784,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 321,
      "name": "Redwood Fence",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_redwood_end",
        "side": "joinery_redwood_side",
        "bottom": "joinery_redwood_end",
        "icon": "joinery_redwood_fence_icon"
      },
      "label": "Redwood Fence",
      "sprite": [
        720,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 322,
      "name": "Redwood Fence Gate",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence_gate",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_redwood_end",
        "side": "joinery_redwood_side",
        "bottom": "joinery_redwood_end",
        "icon": "joinery_redwood_gate_icon"
      },
      "label": "Redwood Fence Gate",
      "sprite": [
        720,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 323,
      "name": "Redwood Door",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "door",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_redwood_door_face",
        "side": "oc_redwood_door_edge",
        "bottom": "oc_redwood_door_upper",
        "icon": "oc_redwood_door_item",
        "furniture_palette": "redwood_planks",
        "south": "oc_redwood_door_full"
      },
      "label": "Redwood Door",
      "sprite": [
        880,
        224,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 324,
      "name": "Redwood Trapdoor",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trapdoor",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_redwood_trapdoor_face",
        "side": "oc_redwood_trapdoor_edge",
        "bottom": "oc_redwood_trapdoor_face",
        "icon": "oc_redwood_trapdoor_item",
        "furniture_palette": "redwood_planks"
      },
      "label": "Redwood Trapdoor",
      "sprite": [
        944,
        224,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 325,
      "name": "Redwood Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "redwood_planks",
        "side": "redwood_planks",
        "bottom": "redwood_planks"
      },
      "label": "Redwood Pressure Plate",
      "sprite": [
        864,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 326,
      "name": "Redwood Button",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "button",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "redwood_planks",
        "side": "redwood_planks",
        "bottom": "redwood_planks"
      },
      "label": "Redwood Button",
      "sprite": [
        864,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 327,
      "name": "Redwood Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "redwood_planks",
        "side": "redwood_planks",
        "bottom": "redwood_planks"
      },
      "label": "Redwood Sign",
      "sprite": [
        864,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 328,
      "name": "Redwood Hanging Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "hanging_sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "redwood_planks",
        "side": "redwood_planks",
        "bottom": "redwood_planks"
      },
      "label": "Redwood Hanging Sign",
      "sprite": [
        864,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 329,
      "name": "Mangrove Fence",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_mangrove_end",
        "side": "joinery_mangrove_side",
        "bottom": "joinery_mangrove_end",
        "icon": "joinery_mangrove_fence_icon"
      },
      "label": "Mangrove Fence",
      "sprite": [
        752,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 330,
      "name": "Mangrove Fence Gate",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence_gate",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_mangrove_end",
        "side": "joinery_mangrove_side",
        "bottom": "joinery_mangrove_end",
        "icon": "joinery_mangrove_gate_icon"
      },
      "label": "Mangrove Fence Gate",
      "sprite": [
        752,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 331,
      "name": "Mangrove Door",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "door",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_mangrove_door_face",
        "side": "oc_mangrove_door_edge",
        "bottom": "oc_mangrove_door_upper",
        "icon": "oc_mangrove_door_item",
        "furniture_palette": "mangrove_planks",
        "south": "oc_mangrove_door_full"
      },
      "label": "Mangrove Door",
      "sprite": [
        992,
        224,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 332,
      "name": "Mangrove Trapdoor",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trapdoor",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_mangrove_trapdoor_face",
        "side": "oc_mangrove_trapdoor_edge",
        "bottom": "oc_mangrove_trapdoor_face",
        "icon": "oc_mangrove_trapdoor_item",
        "furniture_palette": "mangrove_planks"
      },
      "label": "Mangrove Trapdoor",
      "sprite": [
        32,
        240,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 333,
      "name": "Mangrove Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "mangrove_planks",
        "side": "mangrove_planks",
        "bottom": "mangrove_planks"
      },
      "label": "Mangrove Pressure Plate",
      "sprite": [
        944,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 334,
      "name": "Mangrove Button",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "button",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "mangrove_planks",
        "side": "mangrove_planks",
        "bottom": "mangrove_planks"
      },
      "label": "Mangrove Button",
      "sprite": [
        944,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 335,
      "name": "Mangrove Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "mangrove_planks",
        "side": "mangrove_planks",
        "bottom": "mangrove_planks"
      },
      "label": "Mangrove Sign",
      "sprite": [
        944,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 336,
      "name": "Mangrove Hanging Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "hanging_sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "mangrove_planks",
        "side": "mangrove_planks",
        "bottom": "mangrove_planks"
      },
      "label": "Mangrove Hanging Sign",
      "sprite": [
        944,
        32,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 337,
      "name": "Willow Fence",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_willow_end",
        "side": "joinery_willow_side",
        "bottom": "joinery_willow_end",
        "icon": "joinery_willow_fence_icon"
      },
      "label": "Willow Fence",
      "sprite": [
        784,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 338,
      "name": "Willow Fence Gate",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence_gate",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_willow_end",
        "side": "joinery_willow_side",
        "bottom": "joinery_willow_end",
        "icon": "joinery_willow_gate_icon"
      },
      "label": "Willow Fence Gate",
      "sprite": [
        784,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 339,
      "name": "Willow Door",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "door",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_willow_door_face",
        "side": "oc_willow_door_edge",
        "bottom": "oc_willow_door_upper",
        "icon": "oc_willow_door_item",
        "furniture_palette": "willow_planks",
        "south": "oc_willow_door_full"
      },
      "label": "Willow Door",
      "sprite": [
        80,
        240,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 340,
      "name": "Willow Trapdoor",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trapdoor",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_willow_trapdoor_face",
        "side": "oc_willow_trapdoor_edge",
        "bottom": "oc_willow_trapdoor_face",
        "icon": "oc_willow_trapdoor_item",
        "furniture_palette": "willow_planks"
      },
      "label": "Willow Trapdoor",
      "sprite": [
        144,
        240,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 341,
      "name": "Willow Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "willow_planks",
        "side": "willow_planks",
        "bottom": "willow_planks"
      },
      "label": "Willow Pressure Plate",
      "sprite": [
        0,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 342,
      "name": "Willow Button",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "button",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "willow_planks",
        "side": "willow_planks",
        "bottom": "willow_planks"
      },
      "label": "Willow Button",
      "sprite": [
        0,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 343,
      "name": "Willow Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "baobab_planks",
        "side": "baobab_planks",
        "bottom": "baobab_planks"
      },
      "label": "Willow Sign",
      "sprite": [
        240,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 344,
      "name": "Willow Hanging Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "hanging_sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "willow_planks",
        "side": "willow_planks",
        "bottom": "willow_planks"
      },
      "label": "Willow Hanging Sign",
      "sprite": [
        0,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 345,
      "name": "Skywood Fence",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_skywood_end",
        "side": "joinery_skywood_side",
        "bottom": "joinery_skywood_end",
        "icon": "joinery_skywood_fence_icon"
      },
      "label": "Skywood Fence",
      "sprite": [
        816,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 346,
      "name": "Skywood Fence Gate",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence_gate",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_skywood_end",
        "side": "joinery_skywood_side",
        "bottom": "joinery_skywood_end",
        "icon": "joinery_skywood_gate_icon"
      },
      "label": "Skywood Fence Gate",
      "sprite": [
        816,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 347,
      "name": "Skywood Door",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "door",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_skywood_door_face",
        "side": "oc_skywood_door_edge",
        "bottom": "oc_skywood_door_upper",
        "icon": "oc_skywood_door_item",
        "furniture_palette": "skywood_planks",
        "south": "oc_skywood_door_full"
      },
      "label": "Skywood Door",
      "sprite": [
        192,
        240,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 348,
      "name": "Skywood Trapdoor",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trapdoor",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_skywood_trapdoor_face",
        "side": "oc_skywood_trapdoor_edge",
        "bottom": "oc_skywood_trapdoor_face",
        "icon": "oc_skywood_trapdoor_item",
        "furniture_palette": "skywood_planks"
      },
      "label": "Skywood Trapdoor",
      "sprite": [
        256,
        240,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 349,
      "name": "Skywood Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "skywood_planks",
        "side": "skywood_planks",
        "bottom": "skywood_planks"
      },
      "label": "Skywood Pressure Plate",
      "sprite": [
        80,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 350,
      "name": "Skywood Button",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "button",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "skywood_planks",
        "side": "skywood_planks",
        "bottom": "skywood_planks"
      },
      "label": "Skywood Button",
      "sprite": [
        80,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 351,
      "name": "Skywood Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "skywood_planks",
        "side": "skywood_planks",
        "bottom": "skywood_planks"
      },
      "label": "Skywood Sign",
      "sprite": [
        80,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 352,
      "name": "Skywood Hanging Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "hanging_sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "skywood_planks",
        "side": "skywood_planks",
        "bottom": "skywood_planks"
      },
      "label": "Skywood Hanging Sign",
      "sprite": [
        80,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 353,
      "name": "Glowwood Fence",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_glowwood_end",
        "side": "joinery_glowwood_side",
        "bottom": "joinery_glowwood_end",
        "icon": "joinery_glowwood_fence_icon"
      },
      "label": "Glowwood Fence",
      "sprite": [
        848,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 354,
      "name": "Glowwood Fence Gate",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence_gate",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_glowwood_end",
        "side": "joinery_glowwood_side",
        "bottom": "joinery_glowwood_end",
        "icon": "joinery_glowwood_gate_icon"
      },
      "label": "Glowwood Fence Gate",
      "sprite": [
        848,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 355,
      "name": "Glowwood Door",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "door",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_glowwood_door_face",
        "side": "oc_glowwood_door_edge",
        "bottom": "oc_glowwood_door_upper",
        "icon": "oc_glowwood_door_item",
        "furniture_palette": "glowwood_planks",
        "south": "oc_glowwood_door_full"
      },
      "label": "Glowwood Door",
      "sprite": [
        304,
        240,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 356,
      "name": "Glowwood Trapdoor",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trapdoor",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_glowwood_trapdoor_face",
        "side": "oc_glowwood_trapdoor_edge",
        "bottom": "oc_glowwood_trapdoor_face",
        "icon": "oc_glowwood_trapdoor_item",
        "furniture_palette": "glowwood_planks"
      },
      "label": "Glowwood Trapdoor",
      "sprite": [
        368,
        240,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 357,
      "name": "Glowwood Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "glowwood_planks",
        "side": "glowwood_planks",
        "bottom": "glowwood_planks"
      },
      "label": "Glowwood Pressure Plate",
      "sprite": [
        160,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 358,
      "name": "Glowwood Button",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "button",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "glowwood_planks",
        "side": "glowwood_planks",
        "bottom": "glowwood_planks"
      },
      "label": "Glowwood Button",
      "sprite": [
        160,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 359,
      "name": "Glowwood Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "glowwood_planks",
        "side": "glowwood_planks",
        "bottom": "glowwood_planks"
      },
      "label": "Glowwood Sign",
      "sprite": [
        160,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 360,
      "name": "Glowwood Hanging Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "hanging_sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "glowwood_planks",
        "side": "glowwood_planks",
        "bottom": "glowwood_planks"
      },
      "label": "Glowwood Hanging Sign",
      "sprite": [
        160,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 361,
      "name": "Baobab Fence",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_baobab_end",
        "side": "joinery_baobab_side",
        "bottom": "joinery_baobab_end",
        "icon": "joinery_baobab_fence_icon"
      },
      "label": "Baobab Fence",
      "sprite": [
        880,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 362,
      "name": "Baobab Fence Gate",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence_gate",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_baobab_end",
        "side": "joinery_baobab_side",
        "bottom": "joinery_baobab_end",
        "icon": "joinery_baobab_gate_icon"
      },
      "label": "Baobab Fence Gate",
      "sprite": [
        880,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 363,
      "name": "Baobab Door",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "door",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_baobab_door_face",
        "side": "oc_baobab_door_edge",
        "bottom": "oc_baobab_door_upper",
        "icon": "oc_baobab_door_item",
        "furniture_palette": "baobab_planks",
        "south": "oc_baobab_door_full"
      },
      "label": "Baobab Door",
      "sprite": [
        416,
        240,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 364,
      "name": "Baobab Trapdoor",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trapdoor",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_baobab_trapdoor_face",
        "side": "oc_baobab_trapdoor_edge",
        "bottom": "oc_baobab_trapdoor_face",
        "icon": "oc_baobab_trapdoor_item",
        "furniture_palette": "baobab_planks"
      },
      "label": "Baobab Trapdoor",
      "sprite": [
        480,
        240,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 365,
      "name": "Baobab Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "baobab_planks",
        "side": "baobab_planks",
        "bottom": "baobab_planks"
      },
      "label": "Baobab Pressure Plate",
      "sprite": [
        240,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 366,
      "name": "Baobab Button",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "button",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "baobab_planks",
        "side": "baobab_planks",
        "bottom": "baobab_planks"
      },
      "label": "Baobab Button",
      "sprite": [
        240,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 367,
      "name": "Baobab Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "baobab_planks",
        "side": "baobab_planks",
        "bottom": "baobab_planks"
      },
      "label": "Baobab Sign",
      "sprite": [
        240,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 368,
      "name": "Baobab Hanging Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "hanging_sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "baobab_planks",
        "side": "baobab_planks",
        "bottom": "baobab_planks"
      },
      "label": "Baobab Hanging Sign",
      "sprite": [
        240,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 369,
      "name": "Palm Fence",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_palm_end",
        "side": "joinery_palm_side",
        "bottom": "joinery_palm_end",
        "icon": "joinery_palm_fence_icon"
      },
      "label": "Palm Fence",
      "sprite": [
        496,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 370,
      "name": "Palm Fence Gate",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence_gate",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_palm_end",
        "side": "joinery_palm_side",
        "bottom": "joinery_palm_end",
        "icon": "joinery_palm_gate_icon"
      },
      "label": "Palm Fence Gate",
      "sprite": [
        496,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 371,
      "name": "Palm Door",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "door",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_palm_door_face",
        "side": "oc_palm_door_edge",
        "bottom": "oc_palm_door_upper",
        "icon": "oc_palm_door_item",
        "furniture_palette": "palm_planks",
        "south": "oc_palm_door_full"
      },
      "label": "Palm Door",
      "sprite": [
        528,
        240,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 372,
      "name": "Palm Trapdoor",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trapdoor",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_palm_trapdoor_face",
        "side": "oc_palm_trapdoor_edge",
        "bottom": "oc_palm_trapdoor_face",
        "icon": "oc_palm_trapdoor_item",
        "furniture_palette": "palm_planks"
      },
      "label": "Palm Trapdoor",
      "sprite": [
        592,
        240,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 373,
      "name": "Palm Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "palm_planks",
        "side": "palm_planks",
        "bottom": "palm_planks"
      },
      "label": "Palm Pressure Plate",
      "sprite": [
        320,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 374,
      "name": "Palm Button",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "button",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "palm_planks",
        "side": "palm_planks",
        "bottom": "palm_planks"
      },
      "label": "Palm Button",
      "sprite": [
        320,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 375,
      "name": "Palm Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "palm_planks",
        "side": "palm_planks",
        "bottom": "palm_planks"
      },
      "label": "Palm Sign",
      "sprite": [
        320,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 376,
      "name": "Palm Hanging Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "hanging_sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "palm_planks",
        "side": "palm_planks",
        "bottom": "palm_planks"
      },
      "label": "Palm Hanging Sign",
      "sprite": [
        320,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 377,
      "name": "Cherry Fence",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_cherry_end",
        "side": "joinery_cherry_side",
        "bottom": "joinery_cherry_end",
        "icon": "joinery_cherry_fence_icon"
      },
      "label": "Cherry Fence",
      "sprite": [
        912,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 378,
      "name": "Cherry Fence Gate",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence_gate",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_cherry_end",
        "side": "joinery_cherry_side",
        "bottom": "joinery_cherry_end",
        "icon": "joinery_cherry_gate_icon"
      },
      "label": "Cherry Fence Gate",
      "sprite": [
        912,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 379,
      "name": "Cherry Door",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "door",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_cherry_door_face",
        "side": "oc_cherry_door_edge",
        "bottom": "oc_cherry_door_upper",
        "icon": "oc_cherry_door_item",
        "furniture_palette": "cherry_planks",
        "south": "oc_cherry_door_full"
      },
      "label": "Cherry Door",
      "sprite": [
        640,
        240,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 380,
      "name": "Cherry Trapdoor",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trapdoor",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_cherry_trapdoor_face",
        "side": "oc_cherry_trapdoor_edge",
        "bottom": "oc_cherry_trapdoor_face",
        "icon": "oc_cherry_trapdoor_item",
        "furniture_palette": "cherry_planks"
      },
      "label": "Cherry Trapdoor",
      "sprite": [
        704,
        240,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 381,
      "name": "Cherry Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "cherry_planks",
        "side": "cherry_planks",
        "bottom": "cherry_planks"
      },
      "label": "Cherry Pressure Plate",
      "sprite": [
        400,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 382,
      "name": "Cherry Button",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "button",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "cherry_planks",
        "side": "cherry_planks",
        "bottom": "cherry_planks"
      },
      "label": "Cherry Button",
      "sprite": [
        400,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 383,
      "name": "Cherry Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "cherry_planks",
        "side": "cherry_planks",
        "bottom": "cherry_planks"
      },
      "label": "Cherry Sign",
      "sprite": [
        400,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 384,
      "name": "Cherry Hanging Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "hanging_sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "cherry_planks",
        "side": "cherry_planks",
        "bottom": "cherry_planks"
      },
      "label": "Cherry Hanging Sign",
      "sprite": [
        400,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 385,
      "name": "Aspen Fence",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_aspen_end",
        "side": "joinery_aspen_side",
        "bottom": "joinery_aspen_end",
        "icon": "joinery_aspen_fence_icon"
      },
      "label": "Aspen Fence",
      "sprite": [
        944,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 386,
      "name": "Aspen Fence Gate",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence_gate",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "joinery_aspen_end",
        "side": "joinery_aspen_side",
        "bottom": "joinery_aspen_end",
        "icon": "joinery_aspen_gate_icon"
      },
      "label": "Aspen Fence Gate",
      "sprite": [
        944,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 387,
      "name": "Aspen Door",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "door",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_aspen_door_face",
        "side": "oc_aspen_door_edge",
        "bottom": "oc_aspen_door_upper",
        "icon": "oc_aspen_door_item",
        "furniture_palette": "aspen_planks",
        "south": "oc_aspen_door_full"
      },
      "label": "Aspen Door",
      "sprite": [
        752,
        240,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 388,
      "name": "Aspen Trapdoor",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trapdoor",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_aspen_trapdoor_face",
        "side": "oc_aspen_trapdoor_edge",
        "bottom": "oc_aspen_trapdoor_face",
        "icon": "oc_aspen_trapdoor_item",
        "furniture_palette": "aspen_planks"
      },
      "label": "Aspen Trapdoor",
      "sprite": [
        816,
        240,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 389,
      "name": "Aspen Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "aspen_planks",
        "side": "aspen_planks",
        "bottom": "aspen_planks"
      },
      "label": "Aspen Pressure Plate",
      "sprite": [
        784,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 390,
      "name": "Aspen Button",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "button",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "aspen_planks",
        "side": "aspen_planks",
        "bottom": "aspen_planks"
      },
      "label": "Aspen Button",
      "sprite": [
        784,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 391,
      "name": "Aspen Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "aspen_planks",
        "side": "aspen_planks",
        "bottom": "aspen_planks"
      },
      "label": "Aspen Sign",
      "sprite": [
        784,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 392,
      "name": "Aspen Hanging Sign",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "hanging_sign",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "aspen_planks",
        "side": "aspen_planks",
        "bottom": "aspen_planks"
      },
      "label": "Aspen Hanging Sign",
      "sprite": [
        784,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 393,
      "name": "Cobblestone Stairs",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "effective_tool": "pickaxe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "cobblestone",
        "side": "cobblestone",
        "bottom": "cobblestone"
      },
      "label": "Cobblestone Stairs",
      "sprite": [
        32,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 394,
      "name": "Cobblestone Slab",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "cobblestone",
        "side": "cobblestone",
        "bottom": "cobblestone"
      },
      "label": "Cobblestone Slab",
      "sprite": [
        32,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 395,
      "name": "Cobblestone Wall",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "wall",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "cobblestone",
        "side": "cobblestone",
        "bottom": "cobblestone"
      },
      "label": "Cobblestone Wall",
      "sprite": [
        32,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 396,
      "name": "Mossy Stone Stairs",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "effective_tool": "pickaxe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "mossy_stone",
        "side": "mossy_stone",
        "bottom": "mossy_stone"
      },
      "label": "Mossy Stone Stairs",
      "sprite": [
        128,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 397,
      "name": "Mossy Stone Slab",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "mossy_stone",
        "side": "mossy_stone",
        "bottom": "mossy_stone"
      },
      "label": "Mossy Stone Slab",
      "sprite": [
        128,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 398,
      "name": "Mossy Stone Wall",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "wall",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "mossy_stone",
        "side": "mossy_stone",
        "bottom": "mossy_stone"
      },
      "label": "Mossy Stone Wall",
      "sprite": [
        128,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 399,
      "name": "Deep Stone Stairs",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "effective_tool": "pickaxe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "deep_stone",
        "side": "deep_stone",
        "bottom": "deep_stone"
      },
      "label": "Deep Stone Stairs",
      "sprite": [
        144,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 400,
      "name": "Deep Stone Slab",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "deep_stone",
        "side": "deep_stone",
        "bottom": "deep_stone"
      },
      "label": "Deep Stone Slab",
      "sprite": [
        144,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 401,
      "name": "Deep Stone Wall",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "wall",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "deep_stone",
        "side": "deep_stone",
        "bottom": "deep_stone"
      },
      "label": "Deep Stone Wall",
      "sprite": [
        144,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 402,
      "name": "Brick Stairs",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "effective_tool": "pickaxe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_brick",
        "side": "opt_brick",
        "bottom": "opt_brick"
      },
      "label": "Brick Stairs",
      "sprite": [
        944,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 403,
      "name": "Brick Slab",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_brick",
        "side": "opt_brick",
        "bottom": "opt_brick"
      },
      "label": "Brick Slab",
      "sprite": [
        944,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 404,
      "name": "Brick Wall",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "wall",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_brick",
        "side": "opt_brick",
        "bottom": "opt_brick"
      },
      "label": "Brick Wall",
      "sprite": [
        944,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 405,
      "name": "Stone Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "stone",
        "side": "stone",
        "bottom": "stone"
      },
      "label": "Stone Pressure Plate",
      "sprite": [
        16,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 407,
      "name": "Cobblestone Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "cobblestone",
        "side": "cobblestone",
        "bottom": "cobblestone"
      },
      "label": "Cobblestone Pressure Plate",
      "sprite": [
        32,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 408,
      "name": "Cobblestone Button",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "button",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "cobblestone",
        "side": "cobblestone",
        "bottom": "cobblestone"
      },
      "label": "Cobblestone Button",
      "sprite": [
        32,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 409,
      "name": "Iron Bars",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pane",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_iron",
        "side": "opt_iron",
        "bottom": "opt_iron"
      },
      "label": "Iron Bars",
      "sprite": [
        816,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 410,
      "name": "Glass Pane",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pane",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_glass",
        "side": "opt_glass",
        "bottom": "opt_glass"
      },
      "drop": "none",
      "drop_count": 0,
      "label": "Glass Pane",
      "sprite": [
        864,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 411,
      "name": "Ladder",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "ladder",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_wood_ladder",
        "side": "oc_wood_ladder",
        "bottom": "oc_wood_ladder"
      },
      "label": "Ladder",
      "sprite": [
        32,
        320,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 412,
      "name": "White Carpet",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "carpet",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc2_412_t_0",
        "side": "oc2_412_t_0",
        "bottom": "oc2_412_t_0"
      },
      "label": "White Carpet",
      "sprite": [
        32,
        80,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 413,
      "name": "Red Carpet",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "carpet",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_wool_red",
        "side": "opt_wool_red",
        "bottom": "opt_wool_red"
      },
      "label": "Red Carpet",
      "sprite": [
        896,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 414,
      "name": "Snow Layer",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "snow_layer",
      "effective_tool": "shovel",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_snow",
        "side": "opt_snow",
        "bottom": "opt_snow"
      },
      "label": "Snow Layer",
      "sprite": [
        992,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 415,
      "name": "Rail",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "rail",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_rail",
        "side": "opt_rail",
        "bottom": "opt_rail"
      },
      "label": "Rail",
      "sprite": [
        912,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 416,
      "name": "Lantern",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "lantern",
      "effective_tool": "pickaxe",
      "light_emission": 15,
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_lantern",
        "side": "opt_lantern",
        "bottom": "opt_lantern"
      },
      "label": "Lantern",
      "sprite": [
        960,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 417,
      "name": "Soul Lantern",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "lantern",
      "effective_tool": "pickaxe",
      "light_emission": 10,
      "texture": {
        "atlas": "blocks_main",
        "top": "sun_stone",
        "side": "sun_stone",
        "bottom": "sun_stone"
      },
      "label": "Soul Lantern",
      "sprite": [
        240,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 418,
      "name": "Cauldron",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "cauldron",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_iron",
        "side": "opt_iron",
        "bottom": "opt_iron"
      },
      "label": "Cauldron",
      "sprite": [
        816,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 419,
      "name": "Hopper",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "hopper",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_iron",
        "side": "opt_iron",
        "bottom": "opt_iron"
      },
      "label": "Hopper",
      "sprite": [
        816,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 420,
      "name": "White Bed",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "bed",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "recolor_white_wool",
        "side": "oak_planks",
        "bottom": "recolor_white_wool",
        "icon": "recolor_white_bed"
      },
      "label": "White Bed",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 421,
      "name": "Red Bed",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "bed",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "recolor_red_wool",
        "side": "oak_planks",
        "bottom": "recolor_white_wool",
        "icon": "recolor_red_bed"
      },
      "label": "Red Bed",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 422,
      "name": "Candle",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "candle",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_lantern",
        "side": "opt_lantern",
        "bottom": "opt_lantern"
      },
      "label": "Candle",
      "sprite": [
        960,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 423,
      "name": "End Rod",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "rod",
      "effective_tool": "pickaxe",
      "light_emission": 14,
      "texture": {
        "atlas": "blocks_main",
        "top": "sun_stone",
        "side": "sun_stone",
        "bottom": "sun_stone"
      },
      "label": "End Rod",
      "sprite": [
        240,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 424,
      "name": "Flower Pot",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "flower_pot",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_pot",
        "side": "opt_pot",
        "bottom": "opt_pot"
      },
      "label": "Flower Pot",
      "sprite": [
        976,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 425,
      "name": "Bell",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "bell",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_bell",
        "side": "opt_bell",
        "bottom": "opt_bell"
      },
      "label": "Bell",
      "sprite": [
        1008,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 426,
      "name": "Grindstone",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "grindstone",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "stone",
        "side": "stone",
        "bottom": "stone"
      },
      "label": "Grindstone",
      "sprite": [
        16,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 427,
      "name": "Lectern",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "lectern",
      "effective_tool": "axe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oak_planks",
        "side": "oak_planks",
        "bottom": "oak_planks"
      },
      "label": "Lectern",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 428,
      "name": "Iron Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 4.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_iron",
        "side": "opt_iron",
        "bottom": "opt_iron"
      },
      "label": "Iron Pressure Plate",
      "sprite": [
        816,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 429,
      "name": "Iron Trapdoor",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 4.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trapdoor",
      "effective_tool": "pickaxe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_iron_trapdoor_face",
        "side": "oc_iron_trapdoor_edge",
        "bottom": "oc_iron_trapdoor_face",
        "icon": "oc_iron_trapdoor_item",
        "furniture_palette": "opt_iron"
      },
      "label": "Iron Trapdoor",
      "sprite": [
        864,
        240,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 430,
      "name": "Iron Door",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 4.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "door",
      "effective_tool": "pickaxe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_iron_door_face",
        "side": "oc_iron_door_edge",
        "bottom": "oc_iron_door_upper",
        "icon": "oc_iron_door_item",
        "furniture_palette": "opt_iron",
        "south": "oc_iron_door_full"
      },
      "label": "Iron Door",
      "sprite": [
        912,
        240,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 431,
      "name": "Gold Bars",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pane",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_gold",
        "side": "opt_gold",
        "bottom": "opt_gold"
      },
      "label": "Gold Bars",
      "sprite": [
        832,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 432,
      "name": "Gold Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 4.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_gold",
        "side": "opt_gold",
        "bottom": "opt_gold"
      },
      "label": "Gold Pressure Plate",
      "sprite": [
        832,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 433,
      "name": "Gold Trapdoor",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 4.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trapdoor",
      "effective_tool": "pickaxe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_gold_trapdoor_face",
        "side": "oc_gold_trapdoor_edge",
        "bottom": "oc_gold_trapdoor_face",
        "icon": "oc_gold_trapdoor_item",
        "furniture_palette": "opt_gold"
      },
      "label": "Gold Trapdoor",
      "sprite": [
        976,
        240,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 434,
      "name": "Gold Door",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 4.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "door",
      "effective_tool": "pickaxe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_gold_door_face",
        "side": "oc_gold_door_edge",
        "bottom": "oc_gold_door_upper",
        "icon": "oc_gold_door_item",
        "furniture_palette": "opt_gold",
        "south": "oc_gold_door_full"
      },
      "label": "Gold Door",
      "sprite": [
        0,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 435,
      "name": "Copper Bars",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pane",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_copper",
        "side": "opt_copper",
        "bottom": "opt_copper"
      },
      "label": "Copper Bars",
      "sprite": [
        848,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 436,
      "name": "Copper Pressure Plate",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 4.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "pressure_plate",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_copper",
        "side": "opt_copper",
        "bottom": "opt_copper"
      },
      "label": "Copper Pressure Plate",
      "sprite": [
        848,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 437,
      "name": "Copper Trapdoor",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 4.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trapdoor",
      "effective_tool": "pickaxe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_copper_trapdoor_face",
        "side": "oc_copper_trapdoor_edge",
        "bottom": "oc_copper_trapdoor_face",
        "icon": "oc_copper_trapdoor_item",
        "furniture_palette": "opt_copper"
      },
      "label": "Copper Trapdoor",
      "sprite": [
        64,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 438,
      "name": "Copper Door",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 4.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "door",
      "effective_tool": "pickaxe",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_copper_door_face",
        "side": "oc_copper_door_edge",
        "bottom": "oc_copper_door_upper",
        "icon": "oc_copper_door_item",
        "furniture_palette": "opt_copper",
        "south": "oc_copper_door_full"
      },
      "label": "Copper Door",
      "sprite": [
        112,
        256,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 440,
      "name": "Cornflower",
      "item": false,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "flower_cornflower",
        "side": "flower_cornflower",
        "bottom": "flower_cornflower"
      },
      "label": "Cornflower",
      "sprite": [
        16,
        64,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 441,
      "name": "Orange Tulip",
      "item": false,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "flower_orange_tulip",
        "side": "flower_orange_tulip",
        "bottom": "flower_orange_tulip"
      },
      "label": "Orange Tulip",
      "sprite": [
        32,
        64,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 442,
      "name": "Pink Tulip",
      "item": false,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "flower_pink_tulip",
        "side": "flower_pink_tulip",
        "bottom": "flower_pink_tulip"
      },
      "label": "Pink Tulip",
      "sprite": [
        48,
        64,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 443,
      "name": "White Tulip",
      "item": false,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "flower_white_tulip",
        "side": "flower_white_tulip",
        "bottom": "flower_white_tulip"
      },
      "label": "White Tulip",
      "sprite": [
        64,
        64,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 444,
      "name": "Lilac",
      "item": false,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "flower_lilac",
        "side": "flower_lilac",
        "bottom": "flower_lilac"
      },
      "label": "Lilac",
      "sprite": [
        80,
        64,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 445,
      "name": "Oxeye Daisy",
      "item": false,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "flower_oxeye_daisy",
        "side": "flower_oxeye_daisy",
        "bottom": "flower_oxeye_daisy"
      },
      "label": "Oxeye Daisy",
      "sprite": [
        96,
        64,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 446,
      "name": "Azure Bluet",
      "item": false,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "flower_azure_bluet",
        "side": "flower_azure_bluet",
        "bottom": "flower_azure_bluet"
      },
      "label": "Azure Bluet",
      "sprite": [
        112,
        64,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 463,
      "name": "Orange Wool",
      "item": false,
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_orange",
        "side": "new_wool_orange",
        "bottom": "new_wool_orange"
      },
      "label": "Orange Wool",
      "sprite": [
        384,
        64,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 464,
      "name": "Magenta Wool",
      "item": false,
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_magenta",
        "side": "new_wool_magenta",
        "bottom": "new_wool_magenta"
      },
      "label": "Magenta Wool",
      "sprite": [
        400,
        64,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 465,
      "name": "Light Blue Wool",
      "item": false,
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_light_blue",
        "side": "new_wool_light_blue",
        "bottom": "new_wool_light_blue"
      },
      "label": "Light Blue Wool",
      "sprite": [
        416,
        64,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 466,
      "name": "Yellow Wool",
      "item": false,
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_yellow",
        "side": "new_wool_yellow",
        "bottom": "new_wool_yellow"
      },
      "label": "Yellow Wool",
      "sprite": [
        432,
        64,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 467,
      "name": "Lime Wool",
      "item": false,
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_lime",
        "side": "new_wool_lime",
        "bottom": "new_wool_lime"
      },
      "label": "Lime Wool",
      "sprite": [
        448,
        64,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 468,
      "name": "Pink Wool",
      "item": false,
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_pink",
        "side": "new_wool_pink",
        "bottom": "new_wool_pink"
      },
      "label": "Pink Wool",
      "sprite": [
        464,
        64,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 469,
      "name": "Gray Wool",
      "item": false,
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_gray",
        "side": "new_wool_gray",
        "bottom": "new_wool_gray"
      },
      "label": "Gray Wool",
      "sprite": [
        480,
        64,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 470,
      "name": "Light Gray Wool",
      "item": false,
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_light_gray",
        "side": "new_wool_light_gray",
        "bottom": "new_wool_light_gray"
      },
      "label": "Light Gray Wool",
      "sprite": [
        496,
        64,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 471,
      "name": "Cyan Wool",
      "item": false,
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_cyan",
        "side": "new_wool_cyan",
        "bottom": "new_wool_cyan"
      },
      "label": "Cyan Wool",
      "sprite": [
        512,
        64,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 472,
      "name": "Purple Wool",
      "item": false,
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_purple",
        "side": "new_wool_purple",
        "bottom": "new_wool_purple"
      },
      "label": "Purple Wool",
      "sprite": [
        528,
        64,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 473,
      "name": "Blue Wool",
      "item": false,
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_blue",
        "side": "new_wool_blue",
        "bottom": "new_wool_blue"
      },
      "label": "Blue Wool",
      "sprite": [
        544,
        64,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 474,
      "name": "Brown Wool",
      "item": false,
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_brown",
        "side": "new_wool_brown",
        "bottom": "new_wool_brown"
      },
      "label": "Brown Wool",
      "sprite": [
        560,
        64,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 475,
      "name": "Green Wool",
      "item": false,
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_green",
        "side": "new_wool_green",
        "bottom": "new_wool_green"
      },
      "label": "Green Wool",
      "sprite": [
        576,
        64,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 476,
      "name": "Black Wool",
      "item": false,
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_black",
        "side": "new_wool_black",
        "bottom": "new_wool_black"
      },
      "label": "Black Wool",
      "sprite": [
        592,
        64,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 477,
      "name": "Orange Bed",
      "item": false,
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_orange",
        "side": "oak_planks",
        "bottom": "recolor_white_wool",
        "icon": "new_bed_orange"
      },
      "shape": "bed",
      "orientation": "facing",
      "effective_tool": "axe",
      "label": "Orange Bed",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 478,
      "name": "Magenta Bed",
      "item": false,
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_magenta",
        "side": "oak_planks",
        "bottom": "recolor_white_wool",
        "icon": "new_bed_magenta"
      },
      "shape": "bed",
      "orientation": "facing",
      "effective_tool": "axe",
      "label": "Magenta Bed",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 479,
      "name": "Light Blue Bed",
      "item": false,
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_light_blue",
        "side": "oak_planks",
        "bottom": "recolor_white_wool",
        "icon": "new_bed_light_blue"
      },
      "shape": "bed",
      "orientation": "facing",
      "effective_tool": "axe",
      "label": "Light Blue Bed",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 480,
      "name": "Yellow Bed",
      "item": false,
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_yellow",
        "side": "oak_planks",
        "bottom": "recolor_white_wool",
        "icon": "new_bed_yellow"
      },
      "shape": "bed",
      "orientation": "facing",
      "effective_tool": "axe",
      "label": "Yellow Bed",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 481,
      "name": "Lime Bed",
      "item": false,
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_lime",
        "side": "oak_planks",
        "bottom": "recolor_white_wool",
        "icon": "new_bed_lime"
      },
      "shape": "bed",
      "orientation": "facing",
      "effective_tool": "axe",
      "label": "Lime Bed",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 482,
      "name": "Pink Bed",
      "item": false,
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_pink",
        "side": "oak_planks",
        "bottom": "recolor_white_wool",
        "icon": "new_bed_pink"
      },
      "shape": "bed",
      "orientation": "facing",
      "effective_tool": "axe",
      "label": "Pink Bed",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 483,
      "name": "Gray Bed",
      "item": false,
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_gray",
        "side": "oak_planks",
        "bottom": "recolor_white_wool",
        "icon": "new_bed_gray"
      },
      "shape": "bed",
      "orientation": "facing",
      "effective_tool": "axe",
      "label": "Gray Bed",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 484,
      "name": "Light Gray Bed",
      "item": false,
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_light_gray",
        "side": "oak_planks",
        "bottom": "recolor_white_wool",
        "icon": "new_bed_light_gray"
      },
      "shape": "bed",
      "orientation": "facing",
      "effective_tool": "axe",
      "label": "Light Gray Bed",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 485,
      "name": "Cyan Bed",
      "item": false,
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_cyan",
        "side": "oak_planks",
        "bottom": "recolor_white_wool",
        "icon": "new_bed_cyan"
      },
      "shape": "bed",
      "orientation": "facing",
      "effective_tool": "axe",
      "label": "Cyan Bed",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 486,
      "name": "Purple Bed",
      "item": false,
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_purple",
        "side": "oak_planks",
        "bottom": "recolor_white_wool",
        "icon": "new_bed_purple"
      },
      "shape": "bed",
      "orientation": "facing",
      "effective_tool": "axe",
      "label": "Purple Bed",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 487,
      "name": "Blue Bed",
      "item": false,
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_blue",
        "side": "oak_planks",
        "bottom": "recolor_white_wool",
        "icon": "new_bed_blue"
      },
      "shape": "bed",
      "orientation": "facing",
      "effective_tool": "axe",
      "label": "Blue Bed",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 488,
      "name": "Brown Bed",
      "item": false,
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_brown",
        "side": "oak_planks",
        "bottom": "recolor_white_wool",
        "icon": "new_bed_brown"
      },
      "shape": "bed",
      "orientation": "facing",
      "effective_tool": "axe",
      "label": "Brown Bed",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 489,
      "name": "Green Bed",
      "item": false,
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_green",
        "side": "oak_planks",
        "bottom": "recolor_white_wool",
        "icon": "new_bed_green"
      },
      "shape": "bed",
      "orientation": "facing",
      "effective_tool": "axe",
      "label": "Green Bed",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 490,
      "name": "Black Bed",
      "item": false,
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_black",
        "side": "oak_planks",
        "bottom": "recolor_white_wool",
        "icon": "new_bed_black"
      },
      "shape": "bed",
      "orientation": "facing",
      "effective_tool": "axe",
      "label": "Black Bed",
      "sprite": [
        320,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 501,
      "name": "Enchanting Table I",
      "item": false,
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 4.0,
      "blast_resistance": 8,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_enchant_top",
        "side": "oc_enchant_side",
        "bottom": "oc_enchant_bottom"
      },
      "effective_tool": "pickaxe",
      "label": "Enchanting Table I",
      "sprite": [
        272,
        80,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 502,
      "name": "Lapis Ore",
      "item": false,
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 3,
      "blast_resistance": 3.0,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc2_502_t_0",
        "side": "oc2_502_t_0",
        "bottom": "oc2_502_t_0"
      },
      "drop": "Lapis Lazuli",
      "drop_count": 4,
      "drop_count_max": 8,
      "effective_tool": "pickaxe",
      "harvest_tier": 2,
      "label": "Lapis Ore",
      "sprite": [
        64,
        80,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 508,
      "name": "Enchanting Table II",
      "item": false,
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 4.0,
      "blast_resistance": 8,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_enchant_2_top",
        "side": "oc_enchant_2_side",
        "bottom": "oc_enchant_2_bottom"
      },
      "effective_tool": "pickaxe",
      "label": "Enchanting Table II",
      "sprite": [
        336,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 509,
      "name": "Enchanting Table III",
      "item": false,
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 4.0,
      "blast_resistance": 8,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_enchant_3_top",
        "side": "oc_enchant_3_side",
        "bottom": "oc_enchant_3_bottom"
      },
      "effective_tool": "pickaxe",
      "label": "Enchanting Table III",
      "sprite": [
        384,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 510,
      "name": "Enchanting Table IV",
      "item": false,
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 4.0,
      "blast_resistance": 8,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_enchant_4_top",
        "side": "oc_enchant_4_side",
        "bottom": "oc_enchant_4_bottom"
      },
      "effective_tool": "pickaxe",
      "label": "Enchanting Table IV",
      "sprite": [
        432,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 511,
      "name": "Observer",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_observer_side",
        "bottom": "opt_observer_side",
        "side": "opt_observer_side",
        "front": "opt_observer_face"
      },
      "orientation": "facing",
      "label": "Observer",
      "sprite": [
        16,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 512,
      "name": "Piston",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_piston_side",
        "bottom": "opt_piston_side",
        "side": "opt_piston_side",
        "front": "opt_piston_face"
      },
      "orientation": "facing",
      "label": "Piston",
      "sprite": [
        64,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 513,
      "name": "Sticky Piston",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_piston_side",
        "bottom": "opt_piston_side",
        "side": "opt_piston_side",
        "front": "opt_sticky_face"
      },
      "orientation": "facing",
      "label": "Sticky Piston",
      "sprite": [
        64,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 514,
      "name": "Piston Head",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_piston_face",
        "side": "opt_piston_face",
        "bottom": "opt_piston_face"
      },
      "creative": false,
      "drop": "none",
      "shape": "piston_head",
      "label": "Piston Head",
      "sprite": [
        48,
        96,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 515,
      "name": "Copper Lamp",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_lamp_off",
        "side": "opt_lamp_off",
        "bottom": "opt_lamp_off"
      },
      "label": "Copper Lamp",
      "sprite": [
        96,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 516,
      "name": "Copper Lamp On",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_lamp_on",
        "side": "opt_lamp_on",
        "bottom": "opt_lamp_on"
      },
      "creative": false,
      "drop": "Copper Lamp",
      "light_emission": 12,
      "label": "Copper Lamp On",
      "sprite": [
        112,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 517,
      "name": "Nether Rock",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 24,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_nether_rock",
        "side": "oc_nether_rock",
        "bottom": "oc_nether_rock"
      },
      "effective_tool": "pickaxe",
      "label": "Nether Rock",
      "sprite": [
        304,
        80,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 518,
      "name": "Basalt",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 24,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_basalt",
        "side": "oc_basalt",
        "bottom": "oc_basalt"
      },
      "effective_tool": "pickaxe",
      "label": "Basalt",
      "sprite": [
        320,
        80,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 519,
      "name": "End Stone",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 24,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_end_stone",
        "side": "oc_end_stone",
        "bottom": "oc_end_stone"
      },
      "effective_tool": "pickaxe",
      "label": "End Stone",
      "sprite": [
        336,
        80,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 520,
      "name": "Obsidian",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 12.0,
      "blast_resistance": 24,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_obsidian",
        "side": "oc_obsidian",
        "bottom": "oc_obsidian"
      },
      "effective_tool": "pickaxe",
      "label": "Obsidian",
      "sprite": [
        352,
        80,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 521,
      "name": "Nether Portal",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": -1,
      "blast_resistance": 24,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Gas",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_nether_portal",
        "side": "oc_nether_portal",
        "bottom": "oc_nether_portal"
      },
      "item": false,
      "drop": "none",
      "light_emission": 10,
      "creative": false,
      "label": "Nether Portal",
      "sprite": [
        368,
        80,
        16,
        16
      ],
      "category": "Газ"
    },
    {
      "id": 522,
      "name": "End Portal Frame",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": -1.0,
      "blast_resistance": 360000,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_rift_frame_empty_top",
        "side": "oc_rift_frame_carved_side",
        "bottom": "oc_rift_frame_stone_bottom"
      },
      "label": "End Portal Frame",
      "sprite": [
        448,
        496,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 523,
      "name": "End Portal",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": -1,
      "blast_resistance": 24,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Gas",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_end_portal",
        "side": "oc_end_portal",
        "bottom": "oc_end_portal"
      },
      "item": false,
      "drop": "none",
      "light_emission": 10,
      "creative": false,
      "label": "End Portal",
      "sprite": [
        400,
        80,
        16,
        16
      ],
      "category": "Газ"
    },
    {
      "id": 524,
      "name": "Nether Ember",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 24,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_nether_ember",
        "side": "oc_nether_ember",
        "bottom": "oc_nether_ember"
      },
      "light_emission": 8,
      "effective_tool": "pickaxe",
      "label": "Nether Ember",
      "sprite": [
        416,
        80,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 527,
      "name": "End Portal Frame Filled",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": -1,
      "blast_resistance": 360000,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_rift_frame_filled_top",
        "side": "oc_rift_frame_carved_side",
        "bottom": "oc_rift_frame_stone_bottom"
      },
      "label": "End Portal Frame Filled",
      "sprite": [
        448,
        496,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 528,
      "name": "Dried Kelp Block",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 0.5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "hoe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_dried_kelp_top",
        "side": "oc_dried_kelp_side",
        "bottom": "oc_dried_kelp_top"
      },
      "label": "Dried Kelp Block",
      "sprite": [
        480,
        80,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 529,
      "name": "Fire",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": -1,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Gas",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_fire",
        "side": "oc_fire",
        "bottom": "oc_fire"
      },
      "item": false,
      "drop": "none",
      "light_emission": 15,
      "creative": false,
      "label": "Fire",
      "sprite": [
        496,
        80,
        16,
        16
      ],
      "category": "Газ"
    },
    {
      "id": 530,
      "name": "Fletching Table",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 10,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_fletching",
        "side": "oc_fletching",
        "bottom": "oc_fletching"
      },
      "label": "Fletching Table",
      "sprite": [
        0,
        144,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 531,
      "name": "Hunter Bench",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 10,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_hunter_bench",
        "side": "oc_hunter_bench",
        "bottom": "oc_hunter_bench"
      },
      "label": "Hunter Bench",
      "sprite": [
        16,
        144,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 532,
      "name": "Smoker",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 10,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_village_smoker",
        "side": "oc_village_smoker",
        "bottom": "oc_village_smoker"
      },
      "label": "Smoker",
      "sprite": [
        32,
        144,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 533,
      "name": "Composter",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 10,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_composter",
        "side": "oc_composter",
        "bottom": "oc_composter"
      },
      "label": "Composter",
      "sprite": [
        48,
        144,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 534,
      "name": "Smithing Table",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 10,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_smithing_table",
        "side": "oc_smithing_table",
        "bottom": "oc_smithing_table"
      },
      "label": "Smithing Table",
      "sprite": [
        64,
        144,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 617,
      "name": "Potato Crop 0",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "drop": "none",
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "farm_0132_potato_0",
        "side": "farm_0132_potato_0",
        "bottom": "farm_0132_potato_0"
      },
      "creative": false,
      "label": "Potato Crop 0",
      "sprite": [
        80,
        176,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 618,
      "name": "Potato Crop 1",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "drop": "none",
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "farm_0132_potato_1",
        "side": "farm_0132_potato_1",
        "bottom": "farm_0132_potato_1"
      },
      "creative": false,
      "label": "Potato Crop 1",
      "sprite": [
        96,
        176,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 619,
      "name": "Potato Crop 2",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "drop": "none",
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "farm_0132_potato_2",
        "side": "farm_0132_potato_2",
        "bottom": "farm_0132_potato_2"
      },
      "creative": false,
      "label": "Potato Crop 2",
      "sprite": [
        112,
        176,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 620,
      "name": "Potato Crop 3",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "drop": "none",
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "farm_0132_potato_3",
        "side": "farm_0132_potato_3",
        "bottom": "farm_0132_potato_3"
      },
      "creative": false,
      "label": "Potato Crop 3",
      "sprite": [
        128,
        176,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 637,
      "name": "Infusion Station",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 3.5,
      "blast_resistance": 3.5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_station",
        "side": "oc_station",
        "bottom": "oc_station"
      },
      "effective_tool": "pickaxe",
      "label": "Infusion Station",
      "sprite": [
        752,
        80,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 678,
      "name": "Anvil",
      "item": false,
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 5.0,
      "blast_resistance": 12,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_forge_top",
        "side": "oc_forge_side",
        "bottom": "oc_forge_bottom"
      },
      "effective_tool": "pickaxe",
      "label": "Anvil",
      "sprite": [
        480,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 680,
      "name": "Copper Meter",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "plate",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_copper_meter",
        "side": "oc_copper_meter",
        "bottom": "oc_copper_meter"
      },
      "drop": "self",
      "label": "Copper Meter",
      "sprite": [
        528,
        96,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 681,
      "name": "Copper Dispenser",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2,
      "blast_resistance": 3,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_copper_dispenser",
        "side": "oc_copper_dispenser",
        "bottom": "oc_copper_dispenser",
        "front": "oc_copper_dispenser"
      },
      "drop": "self",
      "effective_tool": "pickaxe",
      "orientation": "facing",
      "label": "Copper Dispenser",
      "sprite": [
        544,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 682,
      "name": "Copper Dropper",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2,
      "blast_resistance": 3,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_copper_dropper",
        "side": "oc_copper_dropper",
        "bottom": "oc_copper_dropper",
        "front": "oc_copper_dropper"
      },
      "drop": "self",
      "effective_tool": "pickaxe",
      "orientation": "facing",
      "label": "Copper Dropper",
      "sprite": [
        560,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 683,
      "name": "Copper Daylight",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2,
      "blast_resistance": 3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_copper_daylight",
        "side": "oc_copper_daylight",
        "bottom": "oc_copper_daylight"
      },
      "drop": "self",
      "effective_tool": "pickaxe",
      "shape": "plate",
      "label": "Copper Daylight",
      "sprite": [
        576,
        96,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 684,
      "name": "Rune Cage",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 4,
      "blast_resistance": 8,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "cave_crystal",
        "side": "mossy_stone",
        "bottom": "deep_stone"
      },
      "drop": "none",
      "effective_tool": "pickaxe",
      "harvest_tier": 1,
      "shape": "lantern",
      "creative": true,
      "label": "Rune Cage",
      "sprite": [
        128,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 685,
      "name": "Bloodroot Soil",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 12,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_bloodroot_soil",
        "side": "oc_bloodroot_soil",
        "bottom": "oc_bloodroot_soil"
      },
      "effective_tool": "shovel",
      "label": "Bloodroot Soil",
      "sprite": [
        0,
        192,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 686,
      "name": "Azure Spore Soil",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 12,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_azure_spore_soil",
        "side": "oc_azure_spore_soil",
        "bottom": "oc_azure_spore_soil"
      },
      "effective_tool": "shovel",
      "label": "Azure Spore Soil",
      "sprite": [
        16,
        192,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 687,
      "name": "Cinder Ash",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 12,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_cinder_ash",
        "side": "oc_cinder_ash",
        "bottom": "oc_cinder_ash"
      },
      "effective_tool": "shovel",
      "label": "Cinder Ash",
      "sprite": [
        32,
        192,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 688,
      "name": "Echo Sand",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 12,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_echo_sand",
        "side": "oc_echo_sand",
        "bottom": "oc_echo_sand"
      },
      "effective_tool": "shovel",
      "label": "Echo Sand",
      "sprite": [
        48,
        192,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 689,
      "name": "Scoria",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 12,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_scoria",
        "side": "oc_scoria",
        "bottom": "oc_scoria"
      },
      "effective_tool": "pickaxe",
      "label": "Scoria",
      "sprite": [
        64,
        192,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 690,
      "name": "Blackglass",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 12,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_blackglass",
        "side": "oc_blackglass",
        "bottom": "oc_blackglass"
      },
      "effective_tool": "pickaxe",
      "label": "Blackglass",
      "sprite": [
        80,
        192,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 691,
      "name": "Nether Quartz",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 3.6,
      "blast_resistance": 12,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_nether_quartz",
        "side": "oc_nether_quartz",
        "bottom": "oc_nether_quartz"
      },
      "effective_tool": "pickaxe",
      "harvest_tier": 1,
      "drop": "Quartz Crystal",
      "label": "Nether Quartz",
      "sprite": [
        96,
        192,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 692,
      "name": "Ember Fungus Stem",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 12,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_ember_stem",
        "side": "oc_ember_stem",
        "bottom": "oc_ember_stem"
      },
      "effective_tool": "axe",
      "label": "Ember Fungus Stem",
      "sprite": [
        112,
        192,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 693,
      "name": "Ember Fungus Crown",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 12,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_ember_cap",
        "side": "oc_ember_cap",
        "bottom": "oc_ember_cap"
      },
      "effective_tool": "axe",
      "label": "Ember Fungus Crown",
      "sprite": [
        128,
        192,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 694,
      "name": "Azure Fungus Stem",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 12,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_azure_stem",
        "side": "oc_azure_stem",
        "bottom": "oc_azure_stem"
      },
      "effective_tool": "axe",
      "label": "Azure Fungus Stem",
      "sprite": [
        144,
        192,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 695,
      "name": "Azure Fungus Crown",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 12,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_azure_cap",
        "side": "oc_azure_cap",
        "bottom": "oc_azure_cap"
      },
      "effective_tool": "axe",
      "label": "Azure Fungus Crown",
      "sprite": [
        160,
        192,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 696,
      "name": "Glow Shard",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 12,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_glow_shard",
        "side": "oc_glow_shard",
        "bottom": "oc_glow_shard"
      },
      "effective_tool": "pickaxe",
      "light_emission": 12,
      "label": "Glow Shard",
      "sprite": [
        176,
        192,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 697,
      "name": "Ancient Alloy Ore",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 3.6,
      "blast_resistance": 12,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_ancient_alloy",
        "side": "oc_ancient_alloy",
        "bottom": "oc_ancient_alloy"
      },
      "effective_tool": "pickaxe",
      "label": "Ancient Alloy Ore",
      "sprite": [
        192,
        192,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 698,
      "name": "Nether Fossil",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 10,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_nether_fossil",
        "side": "oc_nether_fossil",
        "bottom": "oc_nether_fossil"
      },
      "effective_tool": "pickaxe",
      "label": "Nether Fossil",
      "sprite": [
        208,
        192,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 720,
      "name": "White Concrete Powder",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "shovel",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_white_powder",
        "side": "workshop_white_powder",
        "bottom": "workshop_white_powder"
      },
      "label": "White Concrete Powder",
      "sprite": [
        704,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 721,
      "name": "Orange Concrete Powder",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "shovel",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_orange_powder",
        "side": "workshop_orange_powder",
        "bottom": "workshop_orange_powder"
      },
      "label": "Orange Concrete Powder",
      "sprite": [
        784,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 722,
      "name": "Magenta Concrete Powder",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "shovel",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_magenta_powder",
        "side": "workshop_magenta_powder",
        "bottom": "workshop_magenta_powder"
      },
      "label": "Magenta Concrete Powder",
      "sprite": [
        864,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 723,
      "name": "Light Blue Concrete Powder",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "shovel",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_light_blue_powder",
        "side": "workshop_light_blue_powder",
        "bottom": "workshop_light_blue_powder"
      },
      "label": "Light Blue Concrete Powder",
      "sprite": [
        944,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 724,
      "name": "Yellow Concrete Powder",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "shovel",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_yellow_powder",
        "side": "workshop_yellow_powder",
        "bottom": "workshop_yellow_powder"
      },
      "label": "Yellow Concrete Powder",
      "sprite": [
        0,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 725,
      "name": "Lime Concrete Powder",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "shovel",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_lime_powder",
        "side": "workshop_lime_powder",
        "bottom": "workshop_lime_powder"
      },
      "label": "Lime Concrete Powder",
      "sprite": [
        80,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 726,
      "name": "Pink Concrete Powder",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "shovel",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_pink_powder",
        "side": "workshop_pink_powder",
        "bottom": "workshop_pink_powder"
      },
      "label": "Pink Concrete Powder",
      "sprite": [
        160,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 727,
      "name": "Gray Concrete Powder",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "shovel",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_gray_powder",
        "side": "workshop_gray_powder",
        "bottom": "workshop_gray_powder"
      },
      "label": "Gray Concrete Powder",
      "sprite": [
        240,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 728,
      "name": "Light Gray Concrete Powder",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "shovel",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_light_gray_powder",
        "side": "workshop_light_gray_powder",
        "bottom": "workshop_light_gray_powder"
      },
      "label": "Light Gray Concrete Powder",
      "sprite": [
        320,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 729,
      "name": "Cyan Concrete Powder",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "shovel",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_cyan_powder",
        "side": "workshop_cyan_powder",
        "bottom": "workshop_cyan_powder"
      },
      "label": "Cyan Concrete Powder",
      "sprite": [
        400,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 730,
      "name": "Purple Concrete Powder",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "shovel",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_purple_powder",
        "side": "workshop_purple_powder",
        "bottom": "workshop_purple_powder"
      },
      "label": "Purple Concrete Powder",
      "sprite": [
        480,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 731,
      "name": "Blue Concrete Powder",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "shovel",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_blue_powder",
        "side": "workshop_blue_powder",
        "bottom": "workshop_blue_powder"
      },
      "label": "Blue Concrete Powder",
      "sprite": [
        560,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 732,
      "name": "Brown Concrete Powder",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "shovel",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_brown_powder",
        "side": "workshop_brown_powder",
        "bottom": "workshop_brown_powder"
      },
      "label": "Brown Concrete Powder",
      "sprite": [
        640,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 733,
      "name": "Green Concrete Powder",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "shovel",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_green_powder",
        "side": "workshop_green_powder",
        "bottom": "workshop_green_powder"
      },
      "label": "Green Concrete Powder",
      "sprite": [
        720,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 734,
      "name": "Red Concrete Powder",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "shovel",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_red_powder",
        "side": "workshop_red_powder",
        "bottom": "workshop_red_powder"
      },
      "label": "Red Concrete Powder",
      "sprite": [
        800,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 735,
      "name": "Black Concrete Powder",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "shovel",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_black_powder",
        "side": "workshop_black_powder",
        "bottom": "workshop_black_powder"
      },
      "label": "Black Concrete Powder",
      "sprite": [
        880,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 736,
      "name": "White Concrete",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_white_concrete",
        "side": "workshop_white_concrete",
        "bottom": "workshop_white_concrete"
      },
      "label": "White Concrete",
      "sprite": [
        720,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 737,
      "name": "Orange Concrete",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_orange_concrete",
        "side": "workshop_orange_concrete",
        "bottom": "workshop_orange_concrete"
      },
      "label": "Orange Concrete",
      "sprite": [
        800,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 738,
      "name": "Magenta Concrete",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_magenta_concrete",
        "side": "workshop_magenta_concrete",
        "bottom": "workshop_magenta_concrete"
      },
      "label": "Magenta Concrete",
      "sprite": [
        880,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 739,
      "name": "Light Blue Concrete",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_light_blue_concrete",
        "side": "workshop_light_blue_concrete",
        "bottom": "workshop_light_blue_concrete"
      },
      "label": "Light Blue Concrete",
      "sprite": [
        960,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 740,
      "name": "Yellow Concrete",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_yellow_concrete",
        "side": "workshop_yellow_concrete",
        "bottom": "workshop_yellow_concrete"
      },
      "label": "Yellow Concrete",
      "sprite": [
        16,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 741,
      "name": "Lime Concrete",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_lime_concrete",
        "side": "workshop_lime_concrete",
        "bottom": "workshop_lime_concrete"
      },
      "label": "Lime Concrete",
      "sprite": [
        96,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 742,
      "name": "Pink Concrete",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_pink_concrete",
        "side": "workshop_pink_concrete",
        "bottom": "workshop_pink_concrete"
      },
      "label": "Pink Concrete",
      "sprite": [
        176,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 743,
      "name": "Gray Concrete",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_gray_concrete",
        "side": "workshop_gray_concrete",
        "bottom": "workshop_gray_concrete"
      },
      "label": "Gray Concrete",
      "sprite": [
        256,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 744,
      "name": "Light Gray Concrete",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_light_gray_concrete",
        "side": "workshop_light_gray_concrete",
        "bottom": "workshop_light_gray_concrete"
      },
      "label": "Light Gray Concrete",
      "sprite": [
        336,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 745,
      "name": "Cyan Concrete",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_cyan_concrete",
        "side": "workshop_cyan_concrete",
        "bottom": "workshop_cyan_concrete"
      },
      "label": "Cyan Concrete",
      "sprite": [
        416,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 746,
      "name": "Purple Concrete",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_purple_concrete",
        "side": "workshop_purple_concrete",
        "bottom": "workshop_purple_concrete"
      },
      "label": "Purple Concrete",
      "sprite": [
        496,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 747,
      "name": "Blue Concrete",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_blue_concrete",
        "side": "workshop_blue_concrete",
        "bottom": "workshop_blue_concrete"
      },
      "label": "Blue Concrete",
      "sprite": [
        576,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 748,
      "name": "Brown Concrete",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_brown_concrete",
        "side": "workshop_brown_concrete",
        "bottom": "workshop_brown_concrete"
      },
      "label": "Brown Concrete",
      "sprite": [
        656,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 749,
      "name": "Green Concrete",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_green_concrete",
        "side": "workshop_green_concrete",
        "bottom": "workshop_green_concrete"
      },
      "label": "Green Concrete",
      "sprite": [
        736,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 750,
      "name": "Red Concrete",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_red_concrete",
        "side": "workshop_red_concrete",
        "bottom": "workshop_red_concrete"
      },
      "label": "Red Concrete",
      "sprite": [
        816,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 751,
      "name": "Black Concrete",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_black_concrete",
        "side": "workshop_black_concrete",
        "bottom": "workshop_black_concrete"
      },
      "label": "Black Concrete",
      "sprite": [
        896,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 752,
      "name": "White Fired Clay",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_white_ceramic",
        "side": "workshop_white_ceramic",
        "bottom": "workshop_white_ceramic"
      },
      "label": "White Fired Clay",
      "sprite": [
        736,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 753,
      "name": "Orange Fired Clay",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_orange_ceramic",
        "side": "workshop_orange_ceramic",
        "bottom": "workshop_orange_ceramic"
      },
      "label": "Orange Fired Clay",
      "sprite": [
        816,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 754,
      "name": "Magenta Fired Clay",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_magenta_ceramic",
        "side": "workshop_magenta_ceramic",
        "bottom": "workshop_magenta_ceramic"
      },
      "label": "Magenta Fired Clay",
      "sprite": [
        896,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 755,
      "name": "Light Blue Fired Clay",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_light_blue_ceramic",
        "side": "workshop_light_blue_ceramic",
        "bottom": "workshop_light_blue_ceramic"
      },
      "label": "Light Blue Fired Clay",
      "sprite": [
        976,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 756,
      "name": "Yellow Fired Clay",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_yellow_ceramic",
        "side": "workshop_yellow_ceramic",
        "bottom": "workshop_yellow_ceramic"
      },
      "label": "Yellow Fired Clay",
      "sprite": [
        32,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 757,
      "name": "Lime Fired Clay",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_lime_ceramic",
        "side": "workshop_lime_ceramic",
        "bottom": "workshop_lime_ceramic"
      },
      "label": "Lime Fired Clay",
      "sprite": [
        112,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 758,
      "name": "Pink Fired Clay",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_pink_ceramic",
        "side": "workshop_pink_ceramic",
        "bottom": "workshop_pink_ceramic"
      },
      "label": "Pink Fired Clay",
      "sprite": [
        192,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 759,
      "name": "Gray Fired Clay",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_gray_ceramic",
        "side": "workshop_gray_ceramic",
        "bottom": "workshop_gray_ceramic"
      },
      "label": "Gray Fired Clay",
      "sprite": [
        272,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 760,
      "name": "Light Gray Fired Clay",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_light_gray_ceramic",
        "side": "workshop_light_gray_ceramic",
        "bottom": "workshop_light_gray_ceramic"
      },
      "label": "Light Gray Fired Clay",
      "sprite": [
        352,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 761,
      "name": "Cyan Fired Clay",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_cyan_ceramic",
        "side": "workshop_cyan_ceramic",
        "bottom": "workshop_cyan_ceramic"
      },
      "label": "Cyan Fired Clay",
      "sprite": [
        432,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 762,
      "name": "Purple Fired Clay",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_purple_ceramic",
        "side": "workshop_purple_ceramic",
        "bottom": "workshop_purple_ceramic"
      },
      "label": "Purple Fired Clay",
      "sprite": [
        512,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 763,
      "name": "Blue Fired Clay",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_blue_ceramic",
        "side": "workshop_blue_ceramic",
        "bottom": "workshop_blue_ceramic"
      },
      "label": "Blue Fired Clay",
      "sprite": [
        592,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 764,
      "name": "Brown Fired Clay",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_brown_ceramic",
        "side": "workshop_brown_ceramic",
        "bottom": "workshop_brown_ceramic"
      },
      "label": "Brown Fired Clay",
      "sprite": [
        672,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 765,
      "name": "Green Fired Clay",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_green_ceramic",
        "side": "workshop_green_ceramic",
        "bottom": "workshop_green_ceramic"
      },
      "label": "Green Fired Clay",
      "sprite": [
        752,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 766,
      "name": "Red Fired Clay",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_red_ceramic",
        "side": "workshop_red_ceramic",
        "bottom": "workshop_red_ceramic"
      },
      "label": "Red Fired Clay",
      "sprite": [
        832,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 767,
      "name": "Black Fired Clay",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_black_ceramic",
        "side": "workshop_black_ceramic",
        "bottom": "workshop_black_ceramic"
      },
      "label": "Black Fired Clay",
      "sprite": [
        912,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 768,
      "name": "White Glazed Tiles",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "orientation": "pattern",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_white_glazed",
        "side": "workshop_white_glazed",
        "bottom": "workshop_white_glazed"
      },
      "label": "White Glazed Tiles",
      "sprite": [
        752,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 769,
      "name": "Orange Glazed Tiles",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "orientation": "pattern",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_orange_glazed",
        "side": "workshop_orange_glazed",
        "bottom": "workshop_orange_glazed"
      },
      "label": "Orange Glazed Tiles",
      "sprite": [
        832,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 770,
      "name": "Magenta Glazed Tiles",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "orientation": "pattern",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_magenta_glazed",
        "side": "workshop_magenta_glazed",
        "bottom": "workshop_magenta_glazed"
      },
      "label": "Magenta Glazed Tiles",
      "sprite": [
        912,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 771,
      "name": "Light Blue Glazed Tiles",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "orientation": "pattern",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_light_blue_glazed",
        "side": "workshop_light_blue_glazed",
        "bottom": "workshop_light_blue_glazed"
      },
      "label": "Light Blue Glazed Tiles",
      "sprite": [
        992,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 772,
      "name": "Yellow Glazed Tiles",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "orientation": "pattern",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_yellow_glazed",
        "side": "workshop_yellow_glazed",
        "bottom": "workshop_yellow_glazed"
      },
      "label": "Yellow Glazed Tiles",
      "sprite": [
        48,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 773,
      "name": "Lime Glazed Tiles",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "orientation": "pattern",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_lime_glazed",
        "side": "workshop_lime_glazed",
        "bottom": "workshop_lime_glazed"
      },
      "label": "Lime Glazed Tiles",
      "sprite": [
        128,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 774,
      "name": "Pink Glazed Tiles",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "orientation": "pattern",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_pink_glazed",
        "side": "workshop_pink_glazed",
        "bottom": "workshop_pink_glazed"
      },
      "label": "Pink Glazed Tiles",
      "sprite": [
        208,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 775,
      "name": "Gray Glazed Tiles",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "orientation": "pattern",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_gray_glazed",
        "side": "workshop_gray_glazed",
        "bottom": "workshop_gray_glazed"
      },
      "label": "Gray Glazed Tiles",
      "sprite": [
        288,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 776,
      "name": "Light Gray Glazed Tiles",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "orientation": "pattern",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_light_gray_glazed",
        "side": "workshop_light_gray_glazed",
        "bottom": "workshop_light_gray_glazed"
      },
      "label": "Light Gray Glazed Tiles",
      "sprite": [
        368,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 777,
      "name": "Cyan Glazed Tiles",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "orientation": "pattern",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_cyan_glazed",
        "side": "workshop_cyan_glazed",
        "bottom": "workshop_cyan_glazed"
      },
      "label": "Cyan Glazed Tiles",
      "sprite": [
        448,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 778,
      "name": "Purple Glazed Tiles",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "orientation": "pattern",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_purple_glazed",
        "side": "workshop_purple_glazed",
        "bottom": "workshop_purple_glazed"
      },
      "label": "Purple Glazed Tiles",
      "sprite": [
        528,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 779,
      "name": "Blue Glazed Tiles",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "orientation": "pattern",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_blue_glazed",
        "side": "workshop_blue_glazed",
        "bottom": "workshop_blue_glazed"
      },
      "label": "Blue Glazed Tiles",
      "sprite": [
        608,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 780,
      "name": "Brown Glazed Tiles",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "orientation": "pattern",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_brown_glazed",
        "side": "workshop_brown_glazed",
        "bottom": "workshop_brown_glazed"
      },
      "label": "Brown Glazed Tiles",
      "sprite": [
        688,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 781,
      "name": "Green Glazed Tiles",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "orientation": "pattern",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_green_glazed",
        "side": "workshop_green_glazed",
        "bottom": "workshop_green_glazed"
      },
      "label": "Green Glazed Tiles",
      "sprite": [
        768,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 782,
      "name": "Red Glazed Tiles",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "orientation": "pattern",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_red_glazed",
        "side": "workshop_red_glazed",
        "bottom": "workshop_red_glazed"
      },
      "label": "Red Glazed Tiles",
      "sprite": [
        848,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 783,
      "name": "Black Glazed Tiles",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "orientation": "pattern",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_black_glazed",
        "side": "workshop_black_glazed",
        "bottom": "workshop_black_glazed"
      },
      "label": "Black Glazed Tiles",
      "sprite": [
        928,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 784,
      "name": "White Tinted Glass",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_white_glass",
        "side": "workshop_white_glass",
        "bottom": "workshop_white_glass"
      },
      "transparent": true,
      "drop": "none",
      "drop_count": 0,
      "label": "White Tinted Glass",
      "sprite": [
        768,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 785,
      "name": "Orange Tinted Glass",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_orange_glass",
        "side": "workshop_orange_glass",
        "bottom": "workshop_orange_glass"
      },
      "transparent": true,
      "drop": "none",
      "drop_count": 0,
      "label": "Orange Tinted Glass",
      "sprite": [
        848,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 786,
      "name": "Magenta Tinted Glass",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_magenta_glass",
        "side": "workshop_magenta_glass",
        "bottom": "workshop_magenta_glass"
      },
      "transparent": true,
      "drop": "none",
      "drop_count": 0,
      "label": "Magenta Tinted Glass",
      "sprite": [
        928,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 787,
      "name": "Light Blue Tinted Glass",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_light_blue_glass",
        "side": "workshop_light_blue_glass",
        "bottom": "workshop_light_blue_glass"
      },
      "transparent": true,
      "drop": "none",
      "drop_count": 0,
      "label": "Light Blue Tinted Glass",
      "sprite": [
        1008,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 788,
      "name": "Yellow Tinted Glass",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_yellow_glass",
        "side": "workshop_yellow_glass",
        "bottom": "workshop_yellow_glass"
      },
      "transparent": true,
      "drop": "none",
      "drop_count": 0,
      "label": "Yellow Tinted Glass",
      "sprite": [
        64,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 789,
      "name": "Lime Tinted Glass",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_lime_glass",
        "side": "workshop_lime_glass",
        "bottom": "workshop_lime_glass"
      },
      "transparent": true,
      "drop": "none",
      "drop_count": 0,
      "label": "Lime Tinted Glass",
      "sprite": [
        144,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 790,
      "name": "Pink Tinted Glass",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_pink_glass",
        "side": "workshop_pink_glass",
        "bottom": "workshop_pink_glass"
      },
      "transparent": true,
      "drop": "none",
      "drop_count": 0,
      "label": "Pink Tinted Glass",
      "sprite": [
        224,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 791,
      "name": "Gray Tinted Glass",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_gray_glass",
        "side": "workshop_gray_glass",
        "bottom": "workshop_gray_glass"
      },
      "transparent": true,
      "drop": "none",
      "drop_count": 0,
      "label": "Gray Tinted Glass",
      "sprite": [
        304,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 792,
      "name": "Light Gray Tinted Glass",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_light_gray_glass",
        "side": "workshop_light_gray_glass",
        "bottom": "workshop_light_gray_glass"
      },
      "transparent": true,
      "drop": "none",
      "drop_count": 0,
      "label": "Light Gray Tinted Glass",
      "sprite": [
        384,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 793,
      "name": "Cyan Tinted Glass",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_cyan_glass",
        "side": "workshop_cyan_glass",
        "bottom": "workshop_cyan_glass"
      },
      "transparent": true,
      "drop": "none",
      "drop_count": 0,
      "label": "Cyan Tinted Glass",
      "sprite": [
        464,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 794,
      "name": "Purple Tinted Glass",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_purple_glass",
        "side": "workshop_purple_glass",
        "bottom": "workshop_purple_glass"
      },
      "transparent": true,
      "drop": "none",
      "drop_count": 0,
      "label": "Purple Tinted Glass",
      "sprite": [
        544,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 795,
      "name": "Blue Tinted Glass",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_blue_glass",
        "side": "workshop_blue_glass",
        "bottom": "workshop_blue_glass"
      },
      "transparent": true,
      "drop": "none",
      "drop_count": 0,
      "label": "Blue Tinted Glass",
      "sprite": [
        624,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 796,
      "name": "Brown Tinted Glass",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_brown_glass",
        "side": "workshop_brown_glass",
        "bottom": "workshop_brown_glass"
      },
      "transparent": true,
      "drop": "none",
      "drop_count": 0,
      "label": "Brown Tinted Glass",
      "sprite": [
        704,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 797,
      "name": "Green Tinted Glass",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_green_glass",
        "side": "workshop_green_glass",
        "bottom": "workshop_green_glass"
      },
      "transparent": true,
      "drop": "none",
      "drop_count": 0,
      "label": "Green Tinted Glass",
      "sprite": [
        784,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 798,
      "name": "Red Tinted Glass",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_red_glass",
        "side": "workshop_red_glass",
        "bottom": "workshop_red_glass"
      },
      "transparent": true,
      "drop": "none",
      "drop_count": 0,
      "label": "Red Tinted Glass",
      "sprite": [
        864,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 799,
      "name": "Black Tinted Glass",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_black_glass",
        "side": "workshop_black_glass",
        "bottom": "workshop_black_glass"
      },
      "transparent": true,
      "drop": "none",
      "drop_count": 0,
      "label": "Black Tinted Glass",
      "sprite": [
        944,
        112,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 800,
      "name": "Packed Clay",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.55,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "shovel",
      "drop": "Clay Ball",
      "drop_count": 4,
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_packed_clay",
        "side": "workshop_packed_clay",
        "bottom": "workshop_packed_clay"
      },
      "label": "Packed Clay",
      "sprite": [
        672,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 801,
      "name": "Fired Clay",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_fired_clay",
        "side": "workshop_fired_clay",
        "bottom": "workshop_fired_clay"
      },
      "label": "Fired Clay",
      "sprite": [
        688,
        96,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 843,
      "name": "Rift Coffer",
      "solid": true,
      "opaque": true,
      "hardness": 1.4,
      "blast_resistance": 3,
      "effective_tool": "pickaxe",
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_rift_coffer_top",
        "side": "oc_rift_coffer_side",
        "bottom": "oc_rift_coffer_bottom"
      },
      "label": "Rift Coffer",
      "sprite": [
        416,
        128,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 844,
      "name": "White Banner",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_0_0",
        "front": "oc_banner_0_0",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "White Banner",
      "sprite": [
        480,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 845,
      "name": "Orange Banner",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_1_0",
        "front": "oc_banner_1_0",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Orange Banner",
      "sprite": [
        560,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 846,
      "name": "Magenta Banner",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_2_0",
        "front": "oc_banner_2_0",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Magenta Banner",
      "sprite": [
        640,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 847,
      "name": "Light Blue Banner",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_3_0",
        "front": "oc_banner_3_0",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Light Blue Banner",
      "sprite": [
        720,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 848,
      "name": "Yellow Banner",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_4_0",
        "front": "oc_banner_4_0",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Yellow Banner",
      "sprite": [
        800,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 849,
      "name": "Lime Banner",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_5_0",
        "front": "oc_banner_5_0",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Lime Banner",
      "sprite": [
        880,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 850,
      "name": "Pink Banner",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_6_0",
        "front": "oc_banner_6_0",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Pink Banner",
      "sprite": [
        960,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 851,
      "name": "Gray Banner",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_7_0",
        "front": "oc_banner_7_0",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Gray Banner",
      "sprite": [
        112,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 852,
      "name": "Light Gray Banner",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_8_0",
        "front": "oc_banner_8_0",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Light Gray Banner",
      "sprite": [
        192,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 853,
      "name": "Cyan Banner",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_9_0",
        "front": "oc_banner_9_0",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Cyan Banner",
      "sprite": [
        272,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 854,
      "name": "Purple Banner",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_10_0",
        "front": "oc_banner_10_0",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Purple Banner",
      "sprite": [
        352,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 855,
      "name": "Blue Banner",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_11_0",
        "front": "oc_banner_11_0",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Blue Banner",
      "sprite": [
        432,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 856,
      "name": "Brown Banner",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_12_0",
        "front": "oc_banner_12_0",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Brown Banner",
      "sprite": [
        512,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 857,
      "name": "Green Banner",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_13_0",
        "front": "oc_banner_13_0",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Green Banner",
      "sprite": [
        592,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 858,
      "name": "Red Banner",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_14_0",
        "front": "oc_banner_14_0",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Red Banner",
      "sprite": [
        672,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 859,
      "name": "Black Banner",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_15_0",
        "front": "oc_banner_15_0",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Black Banner",
      "sprite": [
        752,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 860,
      "name": "White Banner (Wave)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_0_1",
        "front": "oc_banner_0_1",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "White Banner (Wave)",
      "sprite": [
        496,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 861,
      "name": "Orange Banner (Wave)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_1_1",
        "front": "oc_banner_1_1",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Orange Banner (Wave)",
      "sprite": [
        576,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 862,
      "name": "Magenta Banner (Wave)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_2_1",
        "front": "oc_banner_2_1",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Magenta Banner (Wave)",
      "sprite": [
        656,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 863,
      "name": "Light Blue Banner (Wave)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_3_1",
        "front": "oc_banner_3_1",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Light Blue Banner (Wave)",
      "sprite": [
        736,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 864,
      "name": "Yellow Banner (Wave)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_4_1",
        "front": "oc_banner_4_1",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Yellow Banner (Wave)",
      "sprite": [
        816,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 865,
      "name": "Lime Banner (Wave)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_5_1",
        "front": "oc_banner_5_1",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Lime Banner (Wave)",
      "sprite": [
        896,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 866,
      "name": "Pink Banner (Wave)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_6_1",
        "front": "oc_banner_6_1",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Pink Banner (Wave)",
      "sprite": [
        976,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 867,
      "name": "Gray Banner (Wave)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_7_1",
        "front": "oc_banner_7_1",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Gray Banner (Wave)",
      "sprite": [
        128,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 868,
      "name": "Light Gray Banner (Wave)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_8_1",
        "front": "oc_banner_8_1",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Light Gray Banner (Wave)",
      "sprite": [
        208,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 869,
      "name": "Cyan Banner (Wave)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_9_1",
        "front": "oc_banner_9_1",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Cyan Banner (Wave)",
      "sprite": [
        288,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 870,
      "name": "Purple Banner (Wave)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_10_1",
        "front": "oc_banner_10_1",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Purple Banner (Wave)",
      "sprite": [
        368,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 871,
      "name": "Blue Banner (Wave)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_11_1",
        "front": "oc_banner_11_1",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Blue Banner (Wave)",
      "sprite": [
        448,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 872,
      "name": "Brown Banner (Wave)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_12_1",
        "front": "oc_banner_12_1",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Brown Banner (Wave)",
      "sprite": [
        528,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 873,
      "name": "Green Banner (Wave)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_13_1",
        "front": "oc_banner_13_1",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Green Banner (Wave)",
      "sprite": [
        608,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 874,
      "name": "Red Banner (Wave)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_14_1",
        "front": "oc_banner_14_1",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Red Banner (Wave)",
      "sprite": [
        688,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 875,
      "name": "Black Banner (Wave)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_15_1",
        "front": "oc_banner_15_1",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Black Banner (Wave)",
      "sprite": [
        768,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 876,
      "name": "White Banner (Sun)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_0_2",
        "front": "oc_banner_0_2",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "White Banner (Sun)",
      "sprite": [
        512,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 877,
      "name": "Orange Banner (Sun)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_1_2",
        "front": "oc_banner_1_2",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Orange Banner (Sun)",
      "sprite": [
        592,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 878,
      "name": "Magenta Banner (Sun)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_2_2",
        "front": "oc_banner_2_2",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Magenta Banner (Sun)",
      "sprite": [
        672,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 879,
      "name": "Light Blue Banner (Sun)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_3_2",
        "front": "oc_banner_3_2",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Light Blue Banner (Sun)",
      "sprite": [
        752,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 880,
      "name": "Yellow Banner (Sun)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_4_2",
        "front": "oc_banner_4_2",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Yellow Banner (Sun)",
      "sprite": [
        832,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 881,
      "name": "Lime Banner (Sun)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_5_2",
        "front": "oc_banner_5_2",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Lime Banner (Sun)",
      "sprite": [
        912,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 882,
      "name": "Pink Banner (Sun)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_6_2",
        "front": "oc_banner_6_2",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Pink Banner (Sun)",
      "sprite": [
        992,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 883,
      "name": "Gray Banner (Sun)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_7_2",
        "front": "oc_banner_7_2",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Gray Banner (Sun)",
      "sprite": [
        144,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 884,
      "name": "Light Gray Banner (Sun)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_8_2",
        "front": "oc_banner_8_2",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Light Gray Banner (Sun)",
      "sprite": [
        224,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 885,
      "name": "Cyan Banner (Sun)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_9_2",
        "front": "oc_banner_9_2",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Cyan Banner (Sun)",
      "sprite": [
        304,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 886,
      "name": "Purple Banner (Sun)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_10_2",
        "front": "oc_banner_10_2",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Purple Banner (Sun)",
      "sprite": [
        384,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 887,
      "name": "Blue Banner (Sun)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_11_2",
        "front": "oc_banner_11_2",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Blue Banner (Sun)",
      "sprite": [
        464,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 888,
      "name": "Brown Banner (Sun)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_12_2",
        "front": "oc_banner_12_2",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Brown Banner (Sun)",
      "sprite": [
        544,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 889,
      "name": "Green Banner (Sun)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_13_2",
        "front": "oc_banner_13_2",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Green Banner (Sun)",
      "sprite": [
        624,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 890,
      "name": "Red Banner (Sun)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_14_2",
        "front": "oc_banner_14_2",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Red Banner (Sun)",
      "sprite": [
        704,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 891,
      "name": "Black Banner (Sun)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_15_2",
        "front": "oc_banner_15_2",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Black Banner (Sun)",
      "sprite": [
        784,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 892,
      "name": "White Banner (Rift)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_0_3",
        "front": "oc_banner_0_3",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "White Banner (Rift)",
      "sprite": [
        528,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 893,
      "name": "Orange Banner (Rift)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_1_3",
        "front": "oc_banner_1_3",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Orange Banner (Rift)",
      "sprite": [
        608,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 894,
      "name": "Magenta Banner (Rift)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_2_3",
        "front": "oc_banner_2_3",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Magenta Banner (Rift)",
      "sprite": [
        688,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 895,
      "name": "Light Blue Banner (Rift)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_3_3",
        "front": "oc_banner_3_3",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Light Blue Banner (Rift)",
      "sprite": [
        768,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 896,
      "name": "Yellow Banner (Rift)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_4_3",
        "front": "oc_banner_4_3",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Yellow Banner (Rift)",
      "sprite": [
        848,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 897,
      "name": "Lime Banner (Rift)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_5_3",
        "front": "oc_banner_5_3",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Lime Banner (Rift)",
      "sprite": [
        928,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 898,
      "name": "Pink Banner (Rift)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_6_3",
        "front": "oc_banner_6_3",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Pink Banner (Rift)",
      "sprite": [
        1008,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 899,
      "name": "Gray Banner (Rift)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_7_3",
        "front": "oc_banner_7_3",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Gray Banner (Rift)",
      "sprite": [
        160,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 900,
      "name": "Light Gray Banner (Rift)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_8_3",
        "front": "oc_banner_8_3",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Light Gray Banner (Rift)",
      "sprite": [
        240,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 901,
      "name": "Cyan Banner (Rift)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_9_3",
        "front": "oc_banner_9_3",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Cyan Banner (Rift)",
      "sprite": [
        320,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 902,
      "name": "Purple Banner (Rift)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_10_3",
        "front": "oc_banner_10_3",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Purple Banner (Rift)",
      "sprite": [
        400,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 903,
      "name": "Blue Banner (Rift)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_11_3",
        "front": "oc_banner_11_3",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Blue Banner (Rift)",
      "sprite": [
        480,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 904,
      "name": "Brown Banner (Rift)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_12_3",
        "front": "oc_banner_12_3",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Brown Banner (Rift)",
      "sprite": [
        560,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 905,
      "name": "Green Banner (Rift)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_13_3",
        "front": "oc_banner_13_3",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Green Banner (Rift)",
      "sprite": [
        640,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 906,
      "name": "Red Banner (Rift)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_14_3",
        "front": "oc_banner_14_3",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Red Banner (Rift)",
      "sprite": [
        720,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 907,
      "name": "Black Banner (Rift)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_15_3",
        "front": "oc_banner_15_3",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Black Banner (Rift)",
      "sprite": [
        800,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 908,
      "name": "White Banner (Chevron)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_0_4",
        "front": "oc_banner_0_4",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "White Banner (Chevron)",
      "sprite": [
        544,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 909,
      "name": "Orange Banner (Chevron)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_1_4",
        "front": "oc_banner_1_4",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Orange Banner (Chevron)",
      "sprite": [
        624,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 910,
      "name": "Magenta Banner (Chevron)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_2_4",
        "front": "oc_banner_2_4",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Magenta Banner (Chevron)",
      "sprite": [
        704,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 911,
      "name": "Light Blue Banner (Chevron)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_3_4",
        "front": "oc_banner_3_4",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Light Blue Banner (Chevron)",
      "sprite": [
        784,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 912,
      "name": "Yellow Banner (Chevron)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_4_4",
        "front": "oc_banner_4_4",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Yellow Banner (Chevron)",
      "sprite": [
        864,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 913,
      "name": "Lime Banner (Chevron)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_5_4",
        "front": "oc_banner_5_4",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Lime Banner (Chevron)",
      "sprite": [
        944,
        128,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 914,
      "name": "Pink Banner (Chevron)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_6_4",
        "front": "oc_banner_6_4",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Pink Banner (Chevron)",
      "sprite": [
        96,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 915,
      "name": "Gray Banner (Chevron)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_7_4",
        "front": "oc_banner_7_4",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Gray Banner (Chevron)",
      "sprite": [
        176,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 916,
      "name": "Light Gray Banner (Chevron)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_8_4",
        "front": "oc_banner_8_4",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Light Gray Banner (Chevron)",
      "sprite": [
        256,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 917,
      "name": "Cyan Banner (Chevron)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_9_4",
        "front": "oc_banner_9_4",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Cyan Banner (Chevron)",
      "sprite": [
        336,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 918,
      "name": "Purple Banner (Chevron)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_10_4",
        "front": "oc_banner_10_4",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Purple Banner (Chevron)",
      "sprite": [
        416,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 919,
      "name": "Blue Banner (Chevron)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_11_4",
        "front": "oc_banner_11_4",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Blue Banner (Chevron)",
      "sprite": [
        496,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 920,
      "name": "Brown Banner (Chevron)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_12_4",
        "front": "oc_banner_12_4",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Brown Banner (Chevron)",
      "sprite": [
        576,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 921,
      "name": "Green Banner (Chevron)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_13_4",
        "front": "oc_banner_13_4",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Green Banner (Chevron)",
      "sprite": [
        656,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 922,
      "name": "Red Banner (Chevron)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_14_4",
        "front": "oc_banner_14_4",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Red Banner (Chevron)",
      "sprite": [
        736,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 923,
      "name": "Black Banner (Chevron)",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "mesh_type": "Shaped",
      "shape": "banner",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "side": "oc_banner_15_4",
        "front": "oc_banner_15_4",
        "top": "oc_banner_timber",
        "bottom": "oc_banner_timber"
      },
      "label": "Black Banner (Chevron)",
      "sprite": [
        816,
        144,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 927,
      "name": "Record Player",
      "item": false,
      "solid": true,
      "opaque": true,
      "transparent": false,
      "hardness": 1.5,
      "blast_resistance": 3,
      "can_update": false,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_record_top",
        "side": "oc_record_side",
        "bottom": "oc_record_side"
      },
      "label": "Record Player",
      "sprite": [
        896,
        144,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 931,
      "name": "Expedition Beacon",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 3.0,
      "blast_resistance": 12,
      "light_emission": 12,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_expedition_beacon",
        "side": "oc_expedition_beacon",
        "bottom": "oc_expedition_beacon"
      },
      "label": "Expedition Beacon",
      "sprite": [
        960,
        144,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 932,
      "name": "Sponge",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.6,
      "blast_resistance": 0.6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_dry_sponge",
        "side": "oc_dry_sponge",
        "bottom": "oc_dry_sponge"
      },
      "label": "Sponge",
      "sprite": [
        96,
        160,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 933,
      "name": "Wet Sponge",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.6,
      "blast_resistance": 0.6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_wet_sponge",
        "side": "oc_wet_sponge",
        "bottom": "oc_wet_sponge"
      },
      "label": "Wet Sponge",
      "sprite": [
        112,
        160,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 943,
      "name": "Cake",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 0.5,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "cake",
      "drop": "none",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_cake_top",
        "side": "oc_cake_side",
        "bottom": "oc_cake_base"
      },
      "label": "Cake",
      "sprite": [
        384,
        208,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 946,
      "name": "Pumpkin",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1,
      "blast_resistance": 1,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_pumpkin_top",
        "side": "oc_pumpkin_side",
        "bottom": "oc_pumpkin_top"
      },
      "orientation": "none",
      "effective_tool": "axe",
      "drop": "self",
      "label": "Pumpkin",
      "sprite": [
        432,
        208,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 947,
      "name": "Melon",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1,
      "blast_resistance": 1,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_melon_top",
        "side": "oc_melon_side",
        "bottom": "oc_melon_top"
      },
      "orientation": "none",
      "effective_tool": "axe",
      "drop": "Melon Slice",
      "drop_count": 3,
      "drop_count_max": 7,
      "label": "Melon",
      "sprite": [
        544,
        208,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 949,
      "name": "Pumpkin Stem 0",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "drop": "Pumpkin Seeds",
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_pumpkin_stem_0",
        "side": "oc_pumpkin_stem_0",
        "bottom": "oc_pumpkin_stem_0"
      },
      "creative": false,
      "drop_count": 1,
      "drop_count_max": 1,
      "label": "Pumpkin Stem 0",
      "sprite": [
        464,
        208,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 950,
      "name": "Pumpkin Stem 1",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "drop": "Pumpkin Seeds",
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_pumpkin_stem_1",
        "side": "oc_pumpkin_stem_1",
        "bottom": "oc_pumpkin_stem_1"
      },
      "creative": false,
      "drop_count": 1,
      "drop_count_max": 1,
      "label": "Pumpkin Stem 1",
      "sprite": [
        480,
        208,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 951,
      "name": "Pumpkin Stem 2",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "drop": "Pumpkin Seeds",
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_pumpkin_stem_2",
        "side": "oc_pumpkin_stem_2",
        "bottom": "oc_pumpkin_stem_2"
      },
      "creative": false,
      "drop_count": 1,
      "drop_count_max": 1,
      "label": "Pumpkin Stem 2",
      "sprite": [
        496,
        208,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 952,
      "name": "Pumpkin Stem 3",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "drop": "Pumpkin Seeds",
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_pumpkin_stem_3",
        "side": "oc_pumpkin_stem_3",
        "bottom": "oc_pumpkin_stem_3"
      },
      "creative": false,
      "drop_count": 1,
      "drop_count_max": 1,
      "label": "Pumpkin Stem 3",
      "sprite": [
        512,
        208,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 953,
      "name": "Melon Stem 0",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "drop": "Melon Seeds",
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_melon_stem_0",
        "side": "oc_melon_stem_0",
        "bottom": "oc_melon_stem_0"
      },
      "creative": false,
      "drop_count": 1,
      "drop_count_max": 1,
      "label": "Melon Stem 0",
      "sprite": [
        576,
        208,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 954,
      "name": "Melon Stem 1",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "drop": "Melon Seeds",
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_melon_stem_1",
        "side": "oc_melon_stem_1",
        "bottom": "oc_melon_stem_1"
      },
      "creative": false,
      "drop_count": 1,
      "drop_count_max": 1,
      "label": "Melon Stem 1",
      "sprite": [
        592,
        208,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 955,
      "name": "Melon Stem 2",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "drop": "Melon Seeds",
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_melon_stem_2",
        "side": "oc_melon_stem_2",
        "bottom": "oc_melon_stem_2"
      },
      "creative": false,
      "drop_count": 1,
      "drop_count_max": 1,
      "label": "Melon Stem 2",
      "sprite": [
        608,
        208,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 956,
      "name": "Melon Stem 3",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "drop": "Melon Seeds",
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_melon_stem_3",
        "side": "oc_melon_stem_3",
        "bottom": "oc_melon_stem_3"
      },
      "creative": false,
      "drop_count": 1,
      "drop_count_max": 1,
      "label": "Melon Stem 3",
      "sprite": [
        624,
        208,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 957,
      "name": "Carved Pumpkin",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1,
      "blast_resistance": 1,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_pumpkin_top",
        "side": "oc_pumpkin_side",
        "bottom": "oc_pumpkin_top",
        "front": "oc_carved_pumpkin"
      },
      "orientation": "facing",
      "effective_tool": "axe",
      "drop": "self",
      "armor_slot": "head",
      "armor_points": 0,
      "label": "Carved Pumpkin",
      "sprite": [
        432,
        208,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 958,
      "name": "Pumpkin Lantern",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1,
      "blast_resistance": 1,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_pumpkin_top",
        "side": "oc_pumpkin_side",
        "bottom": "oc_pumpkin_top",
        "front": "oc_pumpkin_lantern"
      },
      "orientation": "facing",
      "effective_tool": "axe",
      "drop": "self",
      "light_emission": 15,
      "label": "Pumpkin Lantern",
      "sprite": [
        432,
        208,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 961,
      "name": "Mine Cobweb",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.2,
      "blast_resistance": 0.4,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "drop": "none",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_mine_cobweb",
        "side": "oc_mine_cobweb",
        "bottom": "oc_mine_cobweb"
      },
      "label": "Шахтная паутина",
      "sprite": [
        720,
        208,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 965,
      "name": "Copper Cell",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 3.0,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "shape": "None",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_lamp_on",
        "side": "opt_copper",
        "bottom": "opt_lamp_on"
      },
      "label": "Медный накопитель",
      "sprite": [
        848,
        48,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 966,
      "name": "Detector Rail",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "rail",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_detector_rail_off",
        "side": "oc_detector_rail_off",
        "bottom": "oc_detector_rail_off"
      },
      "drop": "self",
      "label": "Детекторный рельс",
      "sprite": [
        784,
        208,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 967,
      "name": "Detector Rail On",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "rail",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_detector_rail_on",
        "side": "oc_detector_rail_on",
        "bottom": "oc_detector_rail_on"
      },
      "drop": "Detector Rail",
      "creative": false,
      "label": "Detector Rail On",
      "sprite": [
        800,
        208,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 968,
      "name": "Powered Rail",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "rail",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_powered_rail_off",
        "side": "oc_powered_rail_off",
        "bottom": "oc_powered_rail_off"
      },
      "drop": "self",
      "orientation": "facing",
      "label": "Электрорельсы",
      "sprite": [
        816,
        208,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 969,
      "name": "Powered Rail On",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "rail",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_powered_rail_on",
        "side": "oc_powered_rail_on",
        "bottom": "oc_powered_rail_on"
      },
      "drop": "Powered Rail",
      "orientation": "facing",
      "creative": false,
      "label": "Powered Rail On",
      "sprite": [
        832,
        208,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 970,
      "name": "Copper Resonator",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 1.2,
      "blast_resistance": 2,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_resonator_top",
        "side": "oc_resonator_side",
        "bottom": "oc_resonator_side"
      },
      "drop": "self",
      "effective_tool": "axe",
      "label": "Copper Resonator",
      "sprite": [
        848,
        208,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 971,
      "name": "Copper Activator Rail",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "rail",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_activator_rail_off",
        "side": "oc_activator_rail_off",
        "bottom": "oc_activator_rail_off"
      },
      "drop": "self",
      "orientation": "facing",
      "label": "Copper Activator Rail",
      "sprite": [
        880,
        208,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 972,
      "name": "Copper Activator Rail On",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "rail",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_activator_rail_on",
        "side": "oc_activator_rail_on",
        "bottom": "oc_activator_rail_on"
      },
      "drop": "Copper Activator Rail",
      "orientation": "facing",
      "creative": false,
      "label": "Copper Activator Rail On",
      "sprite": [
        896,
        208,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 973,
      "name": "Copper Tension Hook",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "blast_resistance": 0.3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "hardness": 0.5,
      "shape": "tension_hook",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_lever_metal",
        "side": "oc_lever_metal",
        "bottom": "oc_lever_metal"
      },
      "label": "Copper Tension Hook",
      "sprite": [
        192,
        80,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 974,
      "name": "Tension Thread",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "blast_resistance": 0.3,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "drop": "self",
      "hardness": 0.1,
      "shape": "tension_thread",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_tension_thread",
        "side": "oc_tension_thread",
        "bottom": "oc_tension_thread"
      },
      "label": "Tension Thread",
      "sprite": [
        912,
        208,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 975,
      "name": "Memory Lantern",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_memory_lantern_off",
        "side": "oc_memory_lantern_off",
        "bottom": "oc_memory_lantern_off"
      },
      "drop": "self",
      "label": "Фонарь с памятью",
      "sprite": [
        928,
        208,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 976,
      "name": "Memory Lantern On",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_memory_lantern_on",
        "side": "oc_memory_lantern_on",
        "bottom": "oc_memory_lantern_on"
      },
      "drop": "Memory Lantern",
      "creative": false,
      "light_emission": 15,
      "label": "Зажжённый фонарь с памятью",
      "sprite": [
        944,
        208,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 977,
      "name": "Amber Resin",
      "solid": true,
      "opaque": false,
      "transparent": false,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 1,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "shovel",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_amber_resin",
        "side": "oc_amber_resin",
        "bottom": "oc_amber_resin"
      },
      "drop": "self",
      "label": "Янтарная смола",
      "sprite": [
        960,
        208,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 978,
      "name": "Signal Target",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.6,
      "blast_resistance": 2,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "axe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_signal_target",
        "side": "oc_signal_target",
        "bottom": "oc_signal_target"
      },
      "drop": "self",
      "label": "Сигнальная мишень",
      "sprite": [
        976,
        208,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 979,
      "name": "Echo Sensor",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 1.2,
      "blast_resistance": 4,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_echo_sensor",
        "side": "oc_echo_sensor",
        "bottom": "oc_echo_sensor"
      },
      "drop": "self",
      "label": "Датчик эха",
      "sprite": [
        992,
        208,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 980,
      "name": "Tuned Echo Sensor",
      "orientation": "facing",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 1.2,
      "blast_resistance": 4,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_tuned_echo",
        "side": "oc_tuned_echo",
        "bottom": "oc_tuned_echo",
        "front": "oc_tuned_echo_front"
      },
      "drop": "self",
      "label": "Настраиваемый датчик эха",
      "sprite": [
        1008,
        208,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 981,
      "name": "Echo Crystal Block",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 1.2,
      "blast_resistance": 4,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_echo_crystal",
        "side": "oc_echo_crystal",
        "bottom": "oc_echo_crystal"
      },
      "drop": "self",
      "label": "Резонансный кристалл",
      "sprite": [
        16,
        224,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 982,
      "name": "Copper Assembler",
      "orientation": "facing",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 1.2,
      "blast_resistance": 4,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_copper_assembler",
        "side": "oc_copper_assembler",
        "bottom": "oc_copper_assembler",
        "front": "oc_copper_assembler_face"
      },
      "drop": "self",
      "label": "Медный сборщик",
      "sprite": [
        32,
        224,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 983,
      "name": "Signal Chest",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 2.5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "chest_top",
        "side": "chest_side",
        "bottom": "oak_planks",
        "front": "oc_copper_meter"
      },
      "orientation": "facing",
      "effective_tool": "axe",
      "drop": "self",
      "label": "Сигнальный сундук",
      "sprite": [
        944,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1054,
      "name": "Tamped Path",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.65,
      "blast_resistance": 0.65,
      "drop": "Dirt",
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "tamped_path",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_tamped_path",
        "side": "dirt",
        "bottom": "dirt"
      },
      "effective_tool": "shovel",
      "label": "Утоптанная тропа",
      "sprite": [
        48,
        0,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1060,
      "name": "Beetroot Crop 0",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_beetroot_crop_0",
        "side": "oc_beetroot_crop_0",
        "bottom": "oc_beetroot_crop_0"
      },
      "drop": "none",
      "creative": false,
      "label": "Beetroot Crop 0",
      "sprite": [
        32,
        288,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1061,
      "name": "Beetroot Crop 1",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_beetroot_crop_1",
        "side": "oc_beetroot_crop_1",
        "bottom": "oc_beetroot_crop_1"
      },
      "drop": "none",
      "creative": false,
      "label": "Beetroot Crop 1",
      "sprite": [
        48,
        288,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1062,
      "name": "Beetroot Crop 2",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_beetroot_crop_2",
        "side": "oc_beetroot_crop_2",
        "bottom": "oc_beetroot_crop_2"
      },
      "drop": "none",
      "creative": false,
      "label": "Beetroot Crop 2",
      "sprite": [
        64,
        288,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1063,
      "name": "Beetroot Crop 3",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_beetroot_crop_3",
        "side": "oc_beetroot_crop_3",
        "bottom": "oc_beetroot_crop_3"
      },
      "drop": "none",
      "creative": false,
      "label": "Beetroot Crop 3",
      "sprite": [
        80,
        288,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1070,
      "name": "Cocoa Pod 0 North",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_cocoa_pod_0",
        "side": "oc_cocoa_pod_0",
        "bottom": "oc_cocoa_pod_0"
      },
      "shape": "cocoa_pod_00",
      "creative": false,
      "drop": "none",
      "label": "Cocoa Pod 0 North",
      "sprite": [
        192,
        288,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1071,
      "name": "Cocoa Pod 0 East",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_cocoa_pod_0",
        "side": "oc_cocoa_pod_0",
        "bottom": "oc_cocoa_pod_0"
      },
      "shape": "cocoa_pod_01",
      "creative": false,
      "drop": "none",
      "label": "Cocoa Pod 0 East",
      "sprite": [
        192,
        288,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1072,
      "name": "Cocoa Pod 0 South",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_cocoa_pod_0",
        "side": "oc_cocoa_pod_0",
        "bottom": "oc_cocoa_pod_0"
      },
      "shape": "cocoa_pod_02",
      "creative": false,
      "drop": "none",
      "label": "Cocoa Pod 0 South",
      "sprite": [
        192,
        288,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1073,
      "name": "Cocoa Pod 0 West",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_cocoa_pod_0",
        "side": "oc_cocoa_pod_0",
        "bottom": "oc_cocoa_pod_0"
      },
      "shape": "cocoa_pod_03",
      "creative": false,
      "drop": "none",
      "label": "Cocoa Pod 0 West",
      "sprite": [
        192,
        288,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1074,
      "name": "Cocoa Pod 1 North",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_cocoa_pod_1",
        "side": "oc_cocoa_pod_1",
        "bottom": "oc_cocoa_pod_1"
      },
      "shape": "cocoa_pod_04",
      "creative": false,
      "drop": "none",
      "label": "Cocoa Pod 1 North",
      "sprite": [
        208,
        288,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1075,
      "name": "Cocoa Pod 1 East",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_cocoa_pod_1",
        "side": "oc_cocoa_pod_1",
        "bottom": "oc_cocoa_pod_1"
      },
      "shape": "cocoa_pod_05",
      "creative": false,
      "drop": "none",
      "label": "Cocoa Pod 1 East",
      "sprite": [
        208,
        288,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1076,
      "name": "Cocoa Pod 1 South",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_cocoa_pod_1",
        "side": "oc_cocoa_pod_1",
        "bottom": "oc_cocoa_pod_1"
      },
      "shape": "cocoa_pod_06",
      "creative": false,
      "drop": "none",
      "label": "Cocoa Pod 1 South",
      "sprite": [
        208,
        288,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1077,
      "name": "Cocoa Pod 1 West",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_cocoa_pod_1",
        "side": "oc_cocoa_pod_1",
        "bottom": "oc_cocoa_pod_1"
      },
      "shape": "cocoa_pod_07",
      "creative": false,
      "drop": "none",
      "label": "Cocoa Pod 1 West",
      "sprite": [
        208,
        288,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1078,
      "name": "Cocoa Pod 2 North",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_cocoa_pod_2",
        "side": "oc_cocoa_pod_2",
        "bottom": "oc_cocoa_pod_2"
      },
      "shape": "cocoa_pod_08",
      "creative": false,
      "drop": "none",
      "label": "Cocoa Pod 2 North",
      "sprite": [
        224,
        288,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1079,
      "name": "Cocoa Pod 2 East",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_cocoa_pod_2",
        "side": "oc_cocoa_pod_2",
        "bottom": "oc_cocoa_pod_2"
      },
      "shape": "cocoa_pod_09",
      "creative": false,
      "drop": "none",
      "label": "Cocoa Pod 2 East",
      "sprite": [
        224,
        288,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1080,
      "name": "Cocoa Pod 2 South",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_cocoa_pod_2",
        "side": "oc_cocoa_pod_2",
        "bottom": "oc_cocoa_pod_2"
      },
      "shape": "cocoa_pod_10",
      "creative": false,
      "drop": "none",
      "label": "Cocoa Pod 2 South",
      "sprite": [
        224,
        288,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1081,
      "name": "Cocoa Pod 2 West",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_cocoa_pod_2",
        "side": "oc_cocoa_pod_2",
        "bottom": "oc_cocoa_pod_2"
      },
      "shape": "cocoa_pod_11",
      "creative": false,
      "drop": "none",
      "label": "Cocoa Pod 2 West",
      "sprite": [
        224,
        288,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1087,
      "name": "Brown Mushroom",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_brown_mushroom",
        "side": "oc_brown_mushroom",
        "bottom": "oc_brown_mushroom"
      },
      "label": "Коричневый гриб",
      "sprite": [
        320,
        288,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1089,
      "name": "Dandelion",
      "solid": false,
      "opaque": false,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_dandelion",
        "side": "oc_dandelion",
        "bottom": "oc_dandelion"
      },
      "label": "Одуванчик",
      "sprite": [
        352,
        288,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1096,
      "name": "Soul Sand",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 24,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_soul_sand",
        "side": "oc_soul_sand",
        "bottom": "oc_soul_sand"
      },
      "effective_tool": "shovel",
      "drop": "self",
      "label": "Песок душ",
      "sprite": [
        592,
        288,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1097,
      "name": "Nether Wart Crop 0",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_wart_age0",
        "side": "oc_wart_age0",
        "bottom": "oc_wart_age0"
      },
      "drop": "Nether Wart",
      "creative": false,
      "drop_count": 1,
      "drop_count_max": 1,
      "label": "Nether Wart Crop 0",
      "sprite": [
        608,
        288,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1098,
      "name": "Nether Wart Crop 1",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_wart_age1",
        "side": "oc_wart_age1",
        "bottom": "oc_wart_age1"
      },
      "drop": "Nether Wart",
      "creative": false,
      "drop_count": 1,
      "drop_count_max": 1,
      "label": "Nether Wart Crop 1",
      "sprite": [
        624,
        288,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1099,
      "name": "Nether Wart Crop 2",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_wart_age1",
        "side": "oc_wart_age1",
        "bottom": "oc_wart_age1"
      },
      "drop": "Nether Wart",
      "creative": false,
      "drop_count": 1,
      "drop_count_max": 1,
      "label": "Nether Wart Crop 2",
      "sprite": [
        624,
        288,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1100,
      "name": "Nether Wart Crop 3",
      "solid": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_wart_age3",
        "side": "oc_wart_age3",
        "bottom": "oc_wart_age3"
      },
      "drop": "Nether Wart",
      "creative": false,
      "drop_count": 2,
      "drop_count_max": 4,
      "label": "Nether Wart Crop 3",
      "sprite": [
        640,
        288,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1101,
      "name": "Nether Wart Block",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 24,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_wart_block",
        "side": "oc_wart_block",
        "bottom": "oc_wart_block"
      },
      "effective_tool": "axe",
      "drop": "self",
      "label": "Блок адского нароста",
      "sprite": [
        656,
        288,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1103,
      "name": "Nether Bricks",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 24,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_nether_bricks",
        "side": "oc_nether_bricks",
        "bottom": "oc_nether_bricks"
      },
      "effective_tool": "pickaxe",
      "drop": "self",
      "label": "Адские кирпичи",
      "sprite": [
        688,
        288,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1104,
      "name": "Red Nether Bricks",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 24,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_red_nether_bricks",
        "side": "oc_red_nether_bricks",
        "bottom": "oc_red_nether_bricks"
      },
      "effective_tool": "pickaxe",
      "drop": "self",
      "label": "Красные адские кирпичи",
      "sprite": [
        704,
        288,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1112,
      "name": "Block of Quartz",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 0.8,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_quartz_cap",
        "bottom": "oc_quartz_cap",
        "side": "oc_quartz_face"
      },
      "effective_tool": "pickaxe",
      "drop": "self",
      "harvest_tier": 1,
      "label": "Block of Quartz",
      "sprite": [
        832,
        288,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1113,
      "name": "Chiseled Quartz Block",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 0.8,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_quartz_cap",
        "bottom": "oc_quartz_cap",
        "side": "oc_quartz_chiseled"
      },
      "effective_tool": "pickaxe",
      "drop": "self",
      "harvest_tier": 1,
      "label": "Chiseled Quartz Block",
      "sprite": [
        864,
        288,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1114,
      "name": "Quartz Pillar",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 0.8,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_quartz_pillar_end",
        "bottom": "oc_quartz_pillar_end",
        "side": "oc_quartz_pillar"
      },
      "effective_tool": "pickaxe",
      "drop": "self",
      "harvest_tier": 1,
      "orientation": "axis",
      "label": "Кварцевая колонна",
      "sprite": [
        880,
        288,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1115,
      "name": "Quartz Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 0.8,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_quartz_cap",
        "bottom": "oc_quartz_cap",
        "side": "oc_quartz_face"
      },
      "harvest_tier": 1,
      "label": "Кварцевая плита",
      "sprite": [
        832,
        288,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1116,
      "name": "Quartz Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 0.8,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_quartz_cap",
        "bottom": "oc_quartz_cap",
        "side": "oc_quartz_face"
      },
      "orientation": "facing",
      "harvest_tier": 1,
      "label": "Кварцевые ступеньки",
      "sprite": [
        832,
        288,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1117,
      "name": "Nether Brick Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 24,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_nether_bricks",
        "bottom": "oc_nether_bricks",
        "side": "oc_nether_bricks"
      },
      "harvest_tier": 1,
      "label": "Плита из адского кирпича",
      "sprite": [
        688,
        288,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1118,
      "name": "Nether Brick Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 24,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_nether_bricks",
        "bottom": "oc_nether_bricks",
        "side": "oc_nether_bricks"
      },
      "orientation": "facing",
      "harvest_tier": 1,
      "label": "Ступеньки из адского кирпича",
      "sprite": [
        688,
        288,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1119,
      "name": "Nether Brick Fence",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 24,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "fence",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_nether_bricks",
        "bottom": "oc_nether_bricks",
        "side": "oc_nether_bricks"
      },
      "harvest_tier": 1,
      "label": "Забор из адского кирпича",
      "sprite": [
        688,
        288,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1121,
      "name": "Glowstone",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.3,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_glowstone_block",
        "side": "oc_glowstone_block",
        "bottom": "oc_glowstone_block"
      },
      "effective_tool": "pickaxe",
      "drop": "Glowstone Dust",
      "drop_count": 2,
      "drop_count_max": 4,
      "light_emission": 15,
      "label": "Светокамень",
      "sprite": [
        928,
        288,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1125,
      "name": "Prismarine",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_prismarine",
        "side": "oc_prismarine",
        "bottom": "oc_prismarine"
      },
      "effective_tool": "pickaxe",
      "drop": "self",
      "harvest_tier": 1,
      "label": "Призмарин",
      "sprite": [
        960,
        272,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1126,
      "name": "Prismarine Bricks",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_prismarine_bricks",
        "side": "oc_prismarine_bricks",
        "bottom": "oc_prismarine_bricks"
      },
      "effective_tool": "pickaxe",
      "drop": "self",
      "harvest_tier": 1,
      "label": "Призмариновые кирпичи",
      "sprite": [
        976,
        272,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1127,
      "name": "Dark Prismarine",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_dark_prismarine",
        "side": "oc_dark_prismarine",
        "bottom": "oc_dark_prismarine"
      },
      "effective_tool": "pickaxe",
      "drop": "self",
      "harvest_tier": 1,
      "label": "Тёмный призмарин",
      "sprite": [
        992,
        272,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1128,
      "name": "Sea Lantern",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.3,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_sea_lantern",
        "side": "oc_sea_lantern",
        "bottom": "oc_sea_lantern"
      },
      "effective_tool": "pickaxe",
      "drop": "Prismarine Crystals",
      "drop_count": 2,
      "drop_count_max": 3,
      "light_emission": 15,
      "label": "Морской фонарь",
      "sprite": [
        1008,
        272,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1129,
      "name": "End Stone Bricks",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 24,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_end_stone_bricks",
        "side": "oc_end_stone_bricks",
        "bottom": "oc_end_stone_bricks"
      },
      "effective_tool": "pickaxe",
      "drop": "self",
      "label": "Кирпичи из эндерняка",
      "sprite": [
        0,
        304,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1132,
      "name": "Purpur Block",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_purpur_block",
        "side": "oc_purpur_block",
        "bottom": "oc_purpur_block"
      },
      "effective_tool": "pickaxe",
      "drop": "self",
      "harvest_tier": 1,
      "label": "Пурпурный блок",
      "sprite": [
        48,
        304,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1133,
      "name": "Purpur Pillar",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_purpur_pillar_end",
        "side": "oc_purpur_pillar",
        "bottom": "oc_purpur_pillar_end"
      },
      "effective_tool": "pickaxe",
      "drop": "self",
      "harvest_tier": 1,
      "orientation": "axis",
      "label": "Пурпурная колонна",
      "sprite": [
        64,
        304,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1134,
      "name": "Purpur Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_purpur_block",
        "side": "oc_purpur_block",
        "bottom": "oc_purpur_block"
      },
      "harvest_tier": 1,
      "label": "Пурпурная плита",
      "sprite": [
        48,
        304,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1135,
      "name": "Purpur Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_purpur_block",
        "side": "oc_purpur_block",
        "bottom": "oc_purpur_block"
      },
      "orientation": "facing",
      "harvest_tier": 1,
      "label": "Пурпурные ступеньки",
      "sprite": [
        48,
        304,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1136,
      "name": "Chorus Plant",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.4,
      "blast_resistance": 0.4,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_chorus_plant",
        "side": "oc_chorus_plant",
        "bottom": "oc_chorus_plant"
      },
      "drop": "Chorus Fruit",
      "drop_count": 1,
      "drop_chance": 0.5,
      "label": "Хорус",
      "sprite": [
        96,
        304,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1137,
      "name": "Legacy Purpur",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_purpur_block",
        "side": "oc_purpur_block",
        "bottom": "oc_purpur_block"
      },
      "effective_tool": "pickaxe",
      "drop": "Purpur Block",
      "harvest_tier": 1,
      "creative": false,
      "label": "Legacy Purpur",
      "sprite": [
        48,
        304,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1140,
      "name": "Orange Carpet",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "carpet",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_orange",
        "side": "new_wool_orange",
        "bottom": "new_wool_orange"
      },
      "drop": "self",
      "label": "Orange Carpet",
      "sprite": [
        384,
        64,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1141,
      "name": "Magenta Carpet",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "carpet",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_magenta",
        "side": "new_wool_magenta",
        "bottom": "new_wool_magenta"
      },
      "drop": "self",
      "label": "Magenta Carpet",
      "sprite": [
        400,
        64,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1142,
      "name": "Light Blue Carpet",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "carpet",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_light_blue",
        "side": "new_wool_light_blue",
        "bottom": "new_wool_light_blue"
      },
      "drop": "self",
      "label": "Light Blue Carpet",
      "sprite": [
        416,
        64,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1143,
      "name": "Yellow Carpet",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "carpet",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_yellow",
        "side": "new_wool_yellow",
        "bottom": "new_wool_yellow"
      },
      "drop": "self",
      "label": "Yellow Carpet",
      "sprite": [
        432,
        64,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1144,
      "name": "Lime Carpet",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "carpet",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_lime",
        "side": "new_wool_lime",
        "bottom": "new_wool_lime"
      },
      "drop": "self",
      "label": "Lime Carpet",
      "sprite": [
        448,
        64,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1145,
      "name": "Pink Carpet",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "carpet",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_pink",
        "side": "new_wool_pink",
        "bottom": "new_wool_pink"
      },
      "drop": "self",
      "label": "Pink Carpet",
      "sprite": [
        464,
        64,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1146,
      "name": "Gray Carpet",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "carpet",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_gray",
        "side": "new_wool_gray",
        "bottom": "new_wool_gray"
      },
      "drop": "self",
      "label": "Gray Carpet",
      "sprite": [
        480,
        64,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1147,
      "name": "Light Gray Carpet",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "carpet",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_light_gray",
        "side": "new_wool_light_gray",
        "bottom": "new_wool_light_gray"
      },
      "drop": "self",
      "label": "Light Gray Carpet",
      "sprite": [
        496,
        64,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1148,
      "name": "Cyan Carpet",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "carpet",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_cyan",
        "side": "new_wool_cyan",
        "bottom": "new_wool_cyan"
      },
      "drop": "self",
      "label": "Cyan Carpet",
      "sprite": [
        512,
        64,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1149,
      "name": "Purple Carpet",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "carpet",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_purple",
        "side": "new_wool_purple",
        "bottom": "new_wool_purple"
      },
      "drop": "self",
      "label": "Purple Carpet",
      "sprite": [
        528,
        64,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1150,
      "name": "Blue Carpet",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "carpet",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_blue",
        "side": "new_wool_blue",
        "bottom": "new_wool_blue"
      },
      "drop": "self",
      "label": "Blue Carpet",
      "sprite": [
        544,
        64,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1151,
      "name": "Brown Carpet",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "carpet",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_brown",
        "side": "new_wool_brown",
        "bottom": "new_wool_brown"
      },
      "drop": "self",
      "label": "Brown Carpet",
      "sprite": [
        560,
        64,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1152,
      "name": "Green Carpet",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "carpet",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_green",
        "side": "new_wool_green",
        "bottom": "new_wool_green"
      },
      "drop": "self",
      "label": "Green Carpet",
      "sprite": [
        576,
        64,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1153,
      "name": "Black Carpet",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "carpet",
      "texture": {
        "atlas": "blocks_main",
        "top": "new_wool_black",
        "side": "new_wool_black",
        "bottom": "new_wool_black"
      },
      "drop": "self",
      "label": "Black Carpet",
      "sprite": [
        592,
        64,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1158,
      "name": "Sandstone",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 0.8,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_sandstone_dune_cap",
        "side": "oc_sandstone_dune_layer",
        "bottom": "oc_sandstone_dune_cap"
      },
      "effective_tool": "pickaxe",
      "drop": "self",
      "harvest_tier": 1,
      "label": "Sandstone",
      "sprite": [
        192,
        304,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1159,
      "name": "Smooth Sandstone",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 0.8,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_sandstone_dune_smooth",
        "side": "oc_sandstone_dune_smooth",
        "bottom": "oc_sandstone_dune_smooth"
      },
      "effective_tool": "pickaxe",
      "drop": "self",
      "harvest_tier": 1,
      "label": "Smooth Sandstone",
      "sprite": [
        208,
        304,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1160,
      "name": "Carved Sandstone",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 0.8,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_sandstone_dune_cap",
        "side": "oc_sandstone_dune_carved",
        "bottom": "oc_sandstone_dune_cap"
      },
      "effective_tool": "pickaxe",
      "drop": "self",
      "harvest_tier": 1,
      "label": "Carved Sandstone",
      "sprite": [
        224,
        304,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1161,
      "name": "Sandstone Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 0.8,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_sandstone_dune_cap",
        "side": "oc_sandstone_dune_layer",
        "bottom": "oc_sandstone_dune_cap"
      },
      "harvest_tier": 1,
      "label": "Sandstone Slab",
      "sprite": [
        192,
        304,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1162,
      "name": "Sandstone Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 0.8,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_sandstone_dune_cap",
        "side": "oc_sandstone_dune_layer",
        "bottom": "oc_sandstone_dune_cap"
      },
      "orientation": "facing",
      "harvest_tier": 1,
      "label": "Sandstone Stairs",
      "sprite": [
        192,
        304,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1163,
      "name": "Red Sandstone",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 0.8,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_sandstone_rust_cap",
        "side": "oc_sandstone_rust_layer",
        "bottom": "oc_sandstone_rust_cap"
      },
      "effective_tool": "pickaxe",
      "drop": "self",
      "harvest_tier": 1,
      "label": "Red Sandstone",
      "sprite": [
        256,
        304,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1164,
      "name": "Smooth Red Sandstone",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 0.8,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_sandstone_rust_smooth",
        "side": "oc_sandstone_rust_smooth",
        "bottom": "oc_sandstone_rust_smooth"
      },
      "effective_tool": "pickaxe",
      "drop": "self",
      "harvest_tier": 1,
      "label": "Smooth Red Sandstone",
      "sprite": [
        272,
        304,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1165,
      "name": "Carved Red Sandstone",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 0.8,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_sandstone_rust_cap",
        "side": "oc_sandstone_rust_carved",
        "bottom": "oc_sandstone_rust_cap"
      },
      "effective_tool": "pickaxe",
      "drop": "self",
      "harvest_tier": 1,
      "label": "Carved Red Sandstone",
      "sprite": [
        288,
        304,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1166,
      "name": "Red Sandstone Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 0.8,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_sandstone_rust_cap",
        "side": "oc_sandstone_rust_layer",
        "bottom": "oc_sandstone_rust_cap"
      },
      "harvest_tier": 1,
      "label": "Red Sandstone Slab",
      "sprite": [
        256,
        304,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1167,
      "name": "Red Sandstone Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.8,
      "blast_resistance": 0.8,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_sandstone_rust_cap",
        "side": "oc_sandstone_rust_layer",
        "bottom": "oc_sandstone_rust_cap"
      },
      "orientation": "facing",
      "harvest_tier": 1,
      "label": "Red Sandstone Stairs",
      "sprite": [
        256,
        304,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1168,
      "name": "Stone Masonry",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_masonry_plain",
        "bottom": "oc_masonry_plain",
        "side": "oc_masonry_plain"
      },
      "drop": "self",
      "effective_tool": "pickaxe",
      "harvest_tier": 1,
      "label": "Stone Masonry",
      "sprite": [
        304,
        304,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1169,
      "name": "Mossy Stone Masonry",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_masonry_moss",
        "bottom": "oc_masonry_moss",
        "side": "oc_masonry_moss"
      },
      "drop": "self",
      "effective_tool": "pickaxe",
      "harvest_tier": 1,
      "label": "Mossy Stone Masonry",
      "sprite": [
        320,
        304,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1170,
      "name": "Cracked Stone Masonry",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_masonry_cracked",
        "bottom": "oc_masonry_cracked",
        "side": "oc_masonry_cracked"
      },
      "drop": "self",
      "effective_tool": "pickaxe",
      "harvest_tier": 1,
      "label": "Cracked Stone Masonry",
      "sprite": [
        336,
        304,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1171,
      "name": "Carved Stone Masonry",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_masonry_carved",
        "bottom": "oc_masonry_carved",
        "side": "oc_masonry_carved"
      },
      "drop": "self",
      "effective_tool": "pickaxe",
      "harvest_tier": 1,
      "label": "Carved Stone Masonry",
      "sprite": [
        352,
        304,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1172,
      "name": "Stone Masonry Slab",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "slab",
      "drop": "self",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_masonry_plain",
        "bottom": "oc_masonry_plain",
        "side": "oc_masonry_plain"
      },
      "label": "Stone Masonry Slab",
      "sprite": [
        304,
        304,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1173,
      "name": "Stone Masonry Stairs",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "stairs",
      "drop": "self",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_masonry_plain",
        "bottom": "oc_masonry_plain",
        "side": "oc_masonry_plain"
      },
      "orientation": "facing",
      "label": "Stone Masonry Stairs",
      "sprite": [
        304,
        304,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1174,
      "name": "Stone Masonry Wall",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "wall",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_masonry_plain",
        "bottom": "oc_masonry_plain",
        "side": "oc_masonry_plain"
      },
      "drop": "self",
      "label": "Stone Masonry Wall",
      "sprite": [
        304,
        304,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1175,
      "name": "Survey Desk",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.5,
      "blast_resistance": 2.5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "bottom": "oak_planks",
        "top": "oc_survey_desk_top",
        "side": "oc_survey_desk_side",
        "front": "oc_survey_desk_front"
      },
      "orientation": "facing",
      "effective_tool": "axe",
      "label": "Стол картографа",
      "sprite": [
        384,
        304,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1233,
      "name": "Frost Sheet",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": -1,
      "blast_resistance": 0.5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_frost_sheet",
        "side": "oc_frost_sheet",
        "bottom": "oc_frost_sheet"
      },
      "effective_tool": "pickaxe",
      "creative": false,
      "drop": "none",
      "label": "Морозная корка",
      "sprite": [
        960,
        496,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1237,
      "name": "Anchor Vault",
      "solid": true,
      "opaque": true,
      "transparent": false,
      "can_update": false,
      "hardness": 3.0,
      "blast_resistance": 12,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_anchor_vault_top",
        "side": "oc_anchor_vault_side",
        "bottom": "oc_anchor_vault_bottom"
      },
      "drop": "Anchor Vault",
      "effective_tool": "pickaxe",
      "harvest_tier": 1,
      "label": "Якорный ларь",
      "sprite": [
        832,
        496,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1256,
      "name": "Stone Burrow",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "stone",
        "side": "stone",
        "bottom": "stone"
      },
      "drop": "none",
      "effective_tool": "pickaxe",
      "harvest_tier": 1,
      "creative": false,
      "label": "Stone Burrow",
      "sprite": [
        16,
        0,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1257,
      "name": "Chipped Anvil",
      "item": false,
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 5.0,
      "blast_resistance": 12,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_anvil_chipped_top",
        "side": "oc_anvil_chipped_side",
        "bottom": "oc_forge_bottom"
      },
      "effective_tool": "pickaxe",
      "drop": "Chipped Anvil",
      "label": "Chipped Anvil",
      "sprite": [
        400,
        496,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1258,
      "name": "Damaged Anvil",
      "item": false,
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 5.0,
      "blast_resistance": 12,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_anvil_damaged_top",
        "side": "oc_anvil_damaged_side",
        "bottom": "oc_forge_bottom"
      },
      "effective_tool": "pickaxe",
      "drop": "Damaged Anvil",
      "label": "Damaged Anvil",
      "sprite": [
        368,
        496,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1276,
      "name": "Scribe Shelf",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 3,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_scribe_shelf_top",
        "side": "oc_scribe_shelf_books",
        "bottom": "oc_scribe_shelf_top"
      },
      "effective_tool": "axe",
      "drop": "self",
      "label": "Резная книжная полка",
      "sprite": [
        128,
        496,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1281,
      "name": "Copper Lightning Rod",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 3.0,
      "blast_resistance": 6,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "rod",
      "effective_tool": "pickaxe",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "opt_copper",
        "side": "opt_copper",
        "bottom": "opt_copper"
      },
      "label": "Copper Lightning Rod",
      "sprite": [
        848,
        48,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1284,
      "name": "Mushroom Stem",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.3,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_mushroom_stem",
        "side": "oc_mushroom_stem",
        "bottom": "oc_mushroom_stem"
      },
      "effective_tool": "axe",
      "drop": "none",
      "label": "Ножка гриба",
      "sprite": [
        560,
        288,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1285,
      "name": "Red Mushroom Cap",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.3,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_red_mushroom_cap",
        "side": "oc_red_mushroom_cap",
        "bottom": "oc_red_mushroom_cap"
      },
      "effective_tool": "axe",
      "drop": "Mushroom",
      "drop_count": 1,
      "drop_count_max": 2,
      "drop_chance": 0.25,
      "label": "Красная грибная шляпка",
      "sprite": [
        960,
        288,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1286,
      "name": "Brown Mushroom Cap",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.3,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_brown_mushroom_cap",
        "side": "oc_brown_mushroom_cap",
        "bottom": "oc_brown_mushroom_cap"
      },
      "effective_tool": "axe",
      "drop": "Brown Mushroom",
      "drop_count": 1,
      "drop_count_max": 2,
      "drop_chance": 0.25,
      "label": "Коричневая грибная шляпка",
      "sprite": [
        976,
        288,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1287,
      "name": "Mycelium",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 0.6,
      "drop": "Dirt",
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_mycelium_top",
        "side": "oc_mycelium_side",
        "bottom": "dirt"
      },
      "effective_tool": "shovel",
      "label": "Грибница",
      "sprite": [
        1008,
        288,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1288,
      "name": "Hay Bale",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 0.5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_hay_end",
        "side": "oc_hay_side",
        "bottom": "oc_hay_end"
      },
      "orientation": "axis",
      "effective_tool": "hoe",
      "label": "Сноп сена",
      "sprite": [
        928,
        304,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1289,
      "name": "Coarse Dirt",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 0.5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_coarse_dirt",
        "side": "oc_coarse_dirt",
        "bottom": "oc_coarse_dirt"
      },
      "effective_tool": "shovel",
      "label": "Каменистая земля",
      "sprite": [
        944,
        304,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1290,
      "name": "Podzol",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 0.6,
      "drop": "Dirt",
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_podzol_top",
        "side": "oc_podzol_side",
        "bottom": "dirt"
      },
      "effective_tool": "shovel",
      "label": "Подзол",
      "sprite": [
        976,
        304,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1291,
      "name": "Packed Ice",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 0.5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_packed_ice",
        "side": "oc_packed_ice",
        "bottom": "oc_packed_ice"
      },
      "effective_tool": "pickaxe",
      "drop": "none",
      "label": "Плотный лёд",
      "sprite": [
        992,
        304,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1292,
      "name": "Bone Block",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 2.0,
      "blast_resistance": 2.0,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_bone_block_end",
        "side": "oc_bone_block_side",
        "bottom": "oc_bone_block_end"
      },
      "orientation": "axis",
      "effective_tool": "pickaxe",
      "harvest_tier": 1,
      "drop": "self",
      "label": "Костяной блок",
      "sprite": [
        0,
        320,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1293,
      "name": "Lily Pad",
      "solid": true,
      "opaque": false,
      "transparent": true,
      "can_update": true,
      "hardness": 0.0,
      "blast_resistance": 0.0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_lily_pad",
        "side": "oc_lily_pad",
        "bottom": "oc_lily_pad"
      },
      "shape": "lily_pad",
      "drop": "self",
      "label": "Кувшинка",
      "sprite": [
        16,
        320,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1294,
      "name": "Sunflower",
      "item": false,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_sunflower_lower",
        "side": "oc_sunflower_lower",
        "bottom": "oc_sunflower_lower"
      },
      "label": "Подсолнечник",
      "sprite": [
        48,
        320,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1295,
      "name": "Sunflower Upper",
      "item": false,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_sunflower_upper",
        "side": "oc_sunflower_upper",
        "bottom": "oc_sunflower_upper"
      },
      "creative": false,
      "drop": "none",
      "drop_count": 0,
      "label": "Sunflower Upper",
      "sprite": [
        64,
        320,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1296,
      "name": "Peony",
      "item": false,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_peony_lower",
        "side": "oc_peony_lower",
        "bottom": "oc_peony_lower"
      },
      "label": "Пион",
      "sprite": [
        80,
        320,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1297,
      "name": "Peony Upper",
      "item": false,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_peony_upper",
        "side": "oc_peony_upper",
        "bottom": "oc_peony_upper"
      },
      "creative": false,
      "drop": "none",
      "drop_count": 0,
      "label": "Peony Upper",
      "sprite": [
        96,
        320,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1298,
      "name": "Rose Bush",
      "item": false,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_rose_bush_lower",
        "side": "oc_rose_bush_lower",
        "bottom": "oc_rose_bush_lower"
      },
      "label": "Розовый куст",
      "sprite": [
        112,
        320,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1299,
      "name": "Rose Bush Upper",
      "item": false,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_rose_bush_upper",
        "side": "oc_rose_bush_upper",
        "bottom": "oc_rose_bush_upper"
      },
      "creative": false,
      "drop": "none",
      "drop_count": 0,
      "label": "Rose Bush Upper",
      "sprite": [
        128,
        320,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1301,
      "name": "White Tinted Glass Pane",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_white_glass",
        "side": "workshop_white_glass",
        "bottom": "workshop_white_glass"
      },
      "transparent": true,
      "shape": "pane",
      "drop": "none",
      "drop_count": 0,
      "label": "White Tinted Glass Pane",
      "sprite": [
        768,
        96,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1302,
      "name": "Orange Tinted Glass Pane",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_orange_glass",
        "side": "workshop_orange_glass",
        "bottom": "workshop_orange_glass"
      },
      "transparent": true,
      "shape": "pane",
      "drop": "none",
      "drop_count": 0,
      "label": "Orange Tinted Glass Pane",
      "sprite": [
        848,
        96,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1303,
      "name": "Magenta Tinted Glass Pane",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_magenta_glass",
        "side": "workshop_magenta_glass",
        "bottom": "workshop_magenta_glass"
      },
      "transparent": true,
      "shape": "pane",
      "drop": "none",
      "drop_count": 0,
      "label": "Magenta Tinted Glass Pane",
      "sprite": [
        928,
        96,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1304,
      "name": "Light Blue Tinted Glass Pane",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_light_blue_glass",
        "side": "workshop_light_blue_glass",
        "bottom": "workshop_light_blue_glass"
      },
      "transparent": true,
      "shape": "pane",
      "drop": "none",
      "drop_count": 0,
      "label": "Light Blue Tinted Glass Pane",
      "sprite": [
        1008,
        96,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1305,
      "name": "Yellow Tinted Glass Pane",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_yellow_glass",
        "side": "workshop_yellow_glass",
        "bottom": "workshop_yellow_glass"
      },
      "transparent": true,
      "shape": "pane",
      "drop": "none",
      "drop_count": 0,
      "label": "Yellow Tinted Glass Pane",
      "sprite": [
        64,
        112,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1306,
      "name": "Lime Tinted Glass Pane",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_lime_glass",
        "side": "workshop_lime_glass",
        "bottom": "workshop_lime_glass"
      },
      "transparent": true,
      "shape": "pane",
      "drop": "none",
      "drop_count": 0,
      "label": "Lime Tinted Glass Pane",
      "sprite": [
        144,
        112,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1307,
      "name": "Pink Tinted Glass Pane",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_pink_glass",
        "side": "workshop_pink_glass",
        "bottom": "workshop_pink_glass"
      },
      "transparent": true,
      "shape": "pane",
      "drop": "none",
      "drop_count": 0,
      "label": "Pink Tinted Glass Pane",
      "sprite": [
        224,
        112,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1308,
      "name": "Gray Tinted Glass Pane",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_gray_glass",
        "side": "workshop_gray_glass",
        "bottom": "workshop_gray_glass"
      },
      "transparent": true,
      "shape": "pane",
      "drop": "none",
      "drop_count": 0,
      "label": "Gray Tinted Glass Pane",
      "sprite": [
        304,
        112,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1309,
      "name": "Light Gray Tinted Glass Pane",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_light_gray_glass",
        "side": "workshop_light_gray_glass",
        "bottom": "workshop_light_gray_glass"
      },
      "transparent": true,
      "shape": "pane",
      "drop": "none",
      "drop_count": 0,
      "label": "Light Gray Tinted Glass Pane",
      "sprite": [
        384,
        112,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1310,
      "name": "Cyan Tinted Glass Pane",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_cyan_glass",
        "side": "workshop_cyan_glass",
        "bottom": "workshop_cyan_glass"
      },
      "transparent": true,
      "shape": "pane",
      "drop": "none",
      "drop_count": 0,
      "label": "Cyan Tinted Glass Pane",
      "sprite": [
        464,
        112,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1311,
      "name": "Purple Tinted Glass Pane",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_purple_glass",
        "side": "workshop_purple_glass",
        "bottom": "workshop_purple_glass"
      },
      "transparent": true,
      "shape": "pane",
      "drop": "none",
      "drop_count": 0,
      "label": "Purple Tinted Glass Pane",
      "sprite": [
        544,
        112,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1312,
      "name": "Blue Tinted Glass Pane",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_blue_glass",
        "side": "workshop_blue_glass",
        "bottom": "workshop_blue_glass"
      },
      "transparent": true,
      "shape": "pane",
      "drop": "none",
      "drop_count": 0,
      "label": "Blue Tinted Glass Pane",
      "sprite": [
        624,
        112,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1313,
      "name": "Brown Tinted Glass Pane",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_brown_glass",
        "side": "workshop_brown_glass",
        "bottom": "workshop_brown_glass"
      },
      "transparent": true,
      "shape": "pane",
      "drop": "none",
      "drop_count": 0,
      "label": "Brown Tinted Glass Pane",
      "sprite": [
        704,
        112,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1314,
      "name": "Green Tinted Glass Pane",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_green_glass",
        "side": "workshop_green_glass",
        "bottom": "workshop_green_glass"
      },
      "transparent": true,
      "shape": "pane",
      "drop": "none",
      "drop_count": 0,
      "label": "Green Tinted Glass Pane",
      "sprite": [
        784,
        112,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1315,
      "name": "Red Tinted Glass Pane",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_red_glass",
        "side": "workshop_red_glass",
        "bottom": "workshop_red_glass"
      },
      "transparent": true,
      "shape": "pane",
      "drop": "none",
      "drop_count": 0,
      "label": "Red Tinted Glass Pane",
      "sprite": [
        864,
        112,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1316,
      "name": "Black Tinted Glass Pane",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 0.3,
      "blast_resistance": 0.55,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "texture": {
        "atlas": "blocks_main",
        "top": "workshop_black_glass",
        "side": "workshop_black_glass",
        "bottom": "workshop_black_glass"
      },
      "transparent": true,
      "shape": "pane",
      "drop": "none",
      "drop_count": 0,
      "label": "Black Tinted Glass Pane",
      "sprite": [
        944,
        112,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1319,
      "name": "Bookshelf",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 1.5,
      "blast_resistance": 1.5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "axe",
      "drop": "Book",
      "drop_count": 3,
      "texture": {
        "atlas": "blocks_main",
        "top": "oak_planks",
        "side": "oc_bookshelf_side",
        "bottom": "oak_planks"
      },
      "label": "Книжная полка",
      "sprite": [
        192,
        320,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1320,
      "name": "Coal Block",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 5,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "harvest_tier": 1,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_coal_block",
        "side": "oc_coal_block",
        "bottom": "oc_coal_block"
      },
      "label": "Угольный блок",
      "sprite": [
        208,
        320,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1322,
      "name": "Long Grass",
      "item": false,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_long_grass_lower",
        "side": "oc_long_grass_lower",
        "bottom": "oc_long_grass_lower"
      },
      "drop": "Wheat Seeds",
      "drop_chance": 0.125,
      "drop_count": 1,
      "label": "Высокая трава",
      "sprite": [
        224,
        320,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1323,
      "name": "Long Grass Upper",
      "item": false,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_long_grass_upper",
        "side": "oc_long_grass_upper",
        "bottom": "oc_long_grass_upper"
      },
      "creative": false,
      "drop": "none",
      "drop_count": 0,
      "label": "Long Grass Upper",
      "sprite": [
        240,
        320,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1324,
      "name": "Large Fern",
      "item": false,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_large_fern_lower",
        "side": "oc_large_fern_lower",
        "bottom": "oc_large_fern_lower"
      },
      "drop": "Wheat Seeds",
      "drop_chance": 0.125,
      "drop_count": 1,
      "label": "Большой папоротник",
      "sprite": [
        256,
        320,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1325,
      "name": "Large Fern Upper",
      "item": false,
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.0,
      "blast_resistance": 0,
      "mesh_type": "Flora",
      "mesh_style": "XStyle",
      "state": "Solid",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_large_fern_upper",
        "side": "oc_large_fern_upper",
        "bottom": "oc_large_fern_upper"
      },
      "creative": false,
      "drop": "none",
      "drop_count": 0,
      "label": "Large Fern Upper",
      "sprite": [
        272,
        320,
        16,
        16
      ],
      "category": "Растения и декор"
    },
    {
      "id": 1337,
      "name": "Emerald Ore",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 3.0,
      "blast_resistance": 3,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "harvest_tier": 3,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_emerald_ore",
        "side": "oc_emerald_ore",
        "bottom": "oc_emerald_ore"
      },
      "drop": "Emerald",
      "label": "Изумрудная руда",
      "sprite": [
        480,
        320,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1338,
      "name": "Emerald Block",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 5.0,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "harvest_tier": 3,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_emerald_block",
        "side": "oc_emerald_block",
        "bottom": "oc_emerald_block"
      },
      "label": "Изумрудный блок",
      "sprite": [
        496,
        320,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1340,
      "name": "Magma Block",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 0.5,
      "blast_resistance": 0.5,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "harvest_tier": 1,
      "light_emission": 3,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_magma_block",
        "side": "oc_magma_block",
        "bottom": "oc_magma_block"
      },
      "label": "Magma Block",
      "sprite": [
        528,
        320,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1341,
      "name": "Diamond Block",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 5,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "harvest_tier": 3,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_diamond_block",
        "side": "oc_diamond_block",
        "bottom": "oc_diamond_block"
      },
      "label": "Алмазный блок",
      "sprite": [
        544,
        320,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1342,
      "name": "Lapis Block",
      "solid": true,
      "opaque": true,
      "can_update": false,
      "hardness": 5,
      "blast_resistance": 6,
      "mesh_type": "Solid",
      "mesh_style": "Block",
      "state": "Solid",
      "effective_tool": "pickaxe",
      "harvest_tier": 2,
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_lapis_block",
        "side": "oc_lapis_block",
        "bottom": "oc_lapis_block"
      },
      "label": "Лазуритовый блок",
      "sprite": [
        560,
        320,
        16,
        16
      ],
      "category": "Полные блоки"
    },
    {
      "id": 1344,
      "name": "Vine",
      "solid": false,
      "opaque": false,
      "transparent": true,
      "can_update": false,
      "hardness": 0.2,
      "blast_resistance": 0.2,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "ladder",
      "orientation": "facing",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_wall_vine",
        "side": "oc_wall_vine",
        "bottom": "oc_wall_vine"
      },
      "drop": "none",
      "label": "Vine",
      "sprite": [
        592,
        320,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1352,
      "name": "Zombie Head",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 1.0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trophy_head",
      "orientation": "facing",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_trophy_zombie_top",
        "side": "oc_trophy_zombie_east",
        "bottom": "oc_trophy_zombie_bottom",
        "front": "oc_trophy_zombie_front",
        "east": "oc_trophy_zombie_east",
        "west": "oc_trophy_zombie_west",
        "south": "oc_trophy_zombie_back"
      },
      "label": "Голова зомби",
      "sprite": [
        848,
        320,
        16,
        16
      ],
      "category": "Фигурные блоки"
    },
    {
      "id": 1353,
      "name": "Skeleton Skull",
      "solid": true,
      "opaque": false,
      "can_update": false,
      "hardness": 1.0,
      "blast_resistance": 1.0,
      "mesh_type": "Shaped",
      "mesh_style": "Block",
      "state": "Solid",
      "shape": "trophy_head",
      "orientation": "facing",
      "drop": "self",
      "texture": {
        "atlas": "blocks_main",
        "top": "oc_trophy_skeleton_top",
        "side": "oc_trophy_skeleton_east",
        "bottom": "oc_trophy_skeleton_bottom",
        "front": "oc_trophy_skeleton_front",
        "east": "oc_trophy_skeleton_east",
        "west": "oc_trophy_skeleton_west",
        "south": "oc_trophy_skeleton_back"
      },
      "label": "Череп скелета",
      "sprite": [
        944,
        320,
        16,
        16
      ],
      "category": "Фигурные блоки"
    }
  ]
};
