const items = [
  {
    "id": 1342610602,
    "name": "Close Quarters",
    "category": "Weapon",
    "active": false,
    "cost": 800,
    "tier": 1,
    "effect": "Shots hit harder at close range. You also take less damage from melee hits.",
    "upgrade": "",
    "stats": [
      [
        "+20%",
        "Weapon damage"
      ],
      [
        "15 m",
        "Close range"
      ],
      [
        "+20%",
        "Melee resist"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+20%",
          "Melee resist"
        ]
      ],
      "passive": [
        [
          "+20%",
          "Weapon damage"
        ],
        [
          "15 m",
          "Close range"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1548066885,
    "name": "Extended Magazine",
    "category": "Weapon",
    "active": false,
    "cost": 800,
    "tier": 1,
    "effect": "Carry more ammo between reloads and deal more weapon damage.",
    "upgrade": "",
    "stats": [
      [
        "+30%",
        "Max ammo"
      ],
      [
        "+8%",
        "Weapon damage"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+30%",
          "Max ammo"
        ],
        [
          "+8%",
          "Weapon damage"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 2010028405,
    "name": "Headshot Booster",
    "category": "Weapon",
    "active": false,
    "cost": 800,
    "tier": 1,
    "effect": "When ready, your next headshot on a hero deals extra weapon damage.",
    "upgrade": "",
    "stats": [
      [
        "+45",
        "Headshot bonus"
      ],
      [
        "+30",
        "Bonus health"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+30",
          "Bonus health"
        ]
      ],
      "passive": [
        [
          "+45",
          "Headshot bonus damage"
        ]
      ]
    },
    "cooldown": 9
  },
  {
    "id": 3077079169,
    "name": "High-Velocity Rounds",
    "category": "Weapon",
    "active": false,
    "cost": 800,
    "tier": 1,
    "effect": "Your shots travel faster and hit harder.",
    "upgrade": "",
    "stats": [
      [
        "+45%",
        "Bullet velocity"
      ],
      [
        "+8%",
        "Weapon damage"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+45%",
          "Bullet velocity"
        ],
        [
          "+8%",
          "Weapon damage"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1009965641,
    "name": "Monster Rounds",
    "category": "Weapon",
    "active": false,
    "cost": 800,
    "tier": 1,
    "effect": "Deal more damage to non-player enemies and take less bullet damage from them.",
    "upgrade": "",
    "stats": [
      [
        "+25%",
        "Damage vs. NPCs"
      ],
      [
        "+25%",
        "NPC bullet resist"
      ],
      [
        "+1",
        "Out-of-fight regen"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+25%",
          "Weapon damage vs. NPCs"
        ],
        [
          "+25%",
          "Bullet resist vs. NPCs"
        ],
        [
          "+1",
          "Out of combat regen"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 668299740,
    "name": "Rapid Rounds",
    "category": "Weapon",
    "active": false,
    "cost": 800,
    "tier": 1,
    "effect": "Raises your rate of fire.",
    "upgrade": "",
    "stats": [
      [
        "+9%",
        "Fire rate"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+9%",
          "Fire rate"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 3862866912,
    "name": "Restorative Shot",
    "category": "Weapon",
    "active": false,
    "cost": 800,
    "tier": 1,
    "effect": "When ready, your next hit restores health. The amount depends on what you hit.",
    "upgrade": "",
    "stats": [
      [
        "50",
        "Hero hit heal"
      ],
      [
        "20",
        "NPC / orb heal"
      ],
      [
        "+6%",
        "Weapon damage"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+6%",
          "Weapon damage"
        ]
      ],
      "passive": [
        [
          "50",
          "Healing from heroes"
        ],
        [
          "20",
          "Healing from NPCs / orbs"
        ]
      ]
    },
    "cooldown": 6
  },
  {
    "id": 381961617,
    "name": "Active Reload",
    "category": "Weapon",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Time a second reload press inside the marked window to finish immediately and gain speed, fire rate and bullet lifesteal.",
    "upgrade": "",
    "stats": [
      [
        "+25%",
        "Fire rate"
      ],
      [
        "+16%",
        "Bullet lifesteal"
      ],
      [
        "+0.75 m/s",
        "Move speed"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+20%",
          "Max ammo"
        ]
      ],
      "passive": [
        [
          "+25%",
          "Fire rate"
        ],
        [
          "+16%",
          "Bullet lifesteal"
        ],
        [
          "+0.75 m/s",
          "Move speed"
        ],
        [
          "7 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 12
  },
  {
    "id": 3403085434,
    "name": "Fleetfoot",
    "category": "Weapon",
    "active": true,
    "cost": 1600,
    "tier": 2,
    "effect": "Keep moving at full speed while firing. Activate for more movement speed and resistance to slows.",
    "upgrade": "",
    "stats": [
      [
        "+3 m/s",
        "Move speed"
      ],
      [
        "+40%",
        "Slow resist"
      ],
      [
        "+6%",
        "Weapon damage"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+6%",
          "Weapon damage"
        ],
        [
          "+35%",
          "Slide distance"
        ],
        [
          "+6%",
          "Bullet resist"
        ]
      ],
      "active": [
        [
          "+3 m/s",
          "Move speed"
        ],
        [
          "+40%",
          "Slow resist"
        ],
        [
          "5 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 16
  },
  {
    "id": 2407033488,
    "name": "Intensifying Magazine",
    "category": "Weapon",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "The longer you keep firing, the more weapon damage you deal.",
    "upgrade": "",
    "stats": [
      [
        "45%",
        "Max weapon damage"
      ],
      [
        "2.5 s",
        "Time to max"
      ],
      [
        "+20%",
        "Max ammo"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+20%",
          "Max ammo"
        ]
      ],
      "passive": [
        [
          "45%",
          "Max weapon damage"
        ],
        [
          "2.5 s",
          "Time for max damage"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 3977876567,
    "name": "Kinetic Dash",
    "category": "Weapon",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Dash-jump for a brief burst of fire rate and extra ammo until your next reload.",
    "upgrade": "Extra Stamina",
    "stats": [
      [
        "+25%",
        "Fire rate"
      ],
      [
        "+6",
        "Temp. ammo"
      ],
      [
        "7 s",
        "Duration"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+1",
          "Stamina"
        ],
        [
          "+12%",
          "Stamina recovery"
        ]
      ],
      "passive": [
        [
          "+25%",
          "Fire rate"
        ],
        [
          "+6",
          "Temporary ammo"
        ],
        [
          "7 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 3331811235,
    "name": "Long Range",
    "category": "Weapon",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Hit harder when your target is far away.",
    "upgrade": "",
    "stats": [
      [
        "+40%",
        "Weapon damage"
      ],
      [
        "15 m",
        "Min. distance"
      ],
      [
        "+8%",
        "Falloff range"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+8%",
          "Weapon fall-off range"
        ],
        [
          "+0.75 m/s",
          "Sprint speed"
        ]
      ],
      "passive": [
        [
          "+40%",
          "Weapon damage"
        ],
        [
          "15 m",
          "Min. distance"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 26002154,
    "name": "Melee Charge",
    "category": "Weapon",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Extend the reach of heavy melee and periodically land a stronger heavy hit.",
    "upgrade": "",
    "stats": [
      [
        "+25%",
        "Heavy hit bonus"
      ],
      [
        "+50%",
        "Heavy reach"
      ],
      [
        "+10%",
        "Melee damage"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+50%",
          "Heavy melee distance"
        ],
        [
          "+10%",
          "Melee damage"
        ],
        [
          "+6%",
          "Bullet resist"
        ]
      ],
      "passive": [
        [
          "+25%",
          "Bonus heavy damage"
        ]
      ]
    },
    "cooldown": 5
  },
  {
    "id": 395867183,
    "name": "Mystic Shot",
    "category": "Weapon",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "When ready, your next shot also deals spirit damage.",
    "upgrade": "",
    "stats": [
      [
        "+40",
        "Spirit damage"
      ],
      [
        "+7",
        "Spirit power"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+7",
          "Spirit power"
        ]
      ],
      "passive": [
        [
          "+40",
          "Spirit damage"
        ]
      ]
    },
    "cooldown": 8
  },
  {
    "id": 2064029594,
    "name": "Opening Rounds",
    "category": "Weapon",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Deal extra weapon damage to targets above half health.",
    "upgrade": "High-Velocity Rounds",
    "stats": [
      [
        "+25%",
        "Bonus damage"
      ],
      [
        "+8%",
        "Weapon damage"
      ],
      [
        "+7",
        "Spirit power"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+60%",
          "Bullet velocity"
        ],
        [
          "+8%",
          "Weapon damage"
        ],
        [
          "+7",
          "Spirit power"
        ]
      ],
      "passive": [
        [
          "+25%",
          "Bonus weapon damage"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1763073141,
    "name": "Recharging Rush",
    "category": "Weapon",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Deal enough weapon damage to regain a charge on each ability that uses charges.",
    "upgrade": "",
    "stats": [
      [
        "200",
        "Damage threshold"
      ],
      [
        "+10%",
        "Weapon damage"
      ],
      [
        "3.5 s",
        "Time frame"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+20%",
          "Max ammo"
        ],
        [
          "+10%",
          "Weapon damage"
        ]
      ],
      "passive": [
        [
          "200",
          "Damage threshold"
        ],
        [
          "3.5 s",
          "Time frame"
        ]
      ]
    },
    "cooldown": 25
  },
  {
    "id": 393974127,
    "name": "Slowing Bullets",
    "category": "Weapon",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Repeated hits build up a movement slow on your target.",
    "upgrade": "",
    "stats": [
      [
        "-24%",
        "Enemy speed"
      ],
      [
        "-20%",
        "Enemy dash distance"
      ],
      [
        "3.5 s",
        "Slow duration"
      ]
    ],
    "groups": {
      "passive": [
        [
          "-24%",
          "Enemy move speed"
        ],
        [
          "-20%",
          "Enemy dash distance"
        ],
        [
          "3.5 s",
          "Slow duration"
        ],
        [
          "0.7%",
          "Buildup per shot"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1144549437,
    "name": "Spirit Shredder",
    "category": "Weapon",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Shots lower the target’s spirit resistance and let allies heal from spirit damage against them.",
    "upgrade": "",
    "stats": [
      [
        "-8%",
        "Enemy spirit resist"
      ],
      [
        "+10%",
        "Spirit lifesteal"
      ],
      [
        "8 s",
        "Debuff duration"
      ]
    ],
    "groups": {
      "passive": [
        [
          "-8%",
          "Enemy spirit resist"
        ],
        [
          "+10%",
          "Spirit lifesteal"
        ],
        [
          "8 s",
          "Debuff duration"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 3647584222,
    "name": "Split Shot",
    "category": "Weapon",
    "active": true,
    "cost": 1600,
    "tier": 2,
    "effect": "Fire multiple shots at once. Hitting several heroes in one attack stacks bonus weapon damage.",
    "upgrade": "",
    "stats": [
      [
        "5",
        "Weapon multishot"
      ],
      [
        "+8%",
        "Damage per stack"
      ],
      [
        "5",
        "Max stacks"
      ]
    ],
    "groups": {
      "active": [
        [
          "5",
          "Weapon multishot"
        ],
        [
          "+8%",
          "Weapon damage per stack"
        ],
        [
          "5 s",
          "Buff duration"
        ],
        [
          "5",
          "Max stacks"
        ],
        [
          "12 s",
          "Stack duration"
        ]
      ]
    },
    "cooldown": 27
  },
  {
    "id": 98582110,
    "name": "Stalker",
    "category": "Weapon",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Close hits wound and reveal enemies, lowering their bullet resistance while you gain speed.",
    "upgrade": "",
    "stats": [
      [
        "17",
        "Damage per second"
      ],
      [
        "-6%",
        "Enemy bullet resist"
      ],
      [
        "+1.5 m/s",
        "Move speed"
      ]
    ],
    "groups": {
      "innate": [
        [
          "-50%",
          "Footstep sound distance"
        ],
        [
          "+50",
          "Bonus health"
        ]
      ],
      "passive": [
        [
          "17",
          "Damage per second"
        ],
        [
          "-6%",
          "Enemy bullet resist"
        ],
        [
          "+1.5 m/s",
          "Move speed"
        ],
        [
          "5 s",
          "Debuff duration"
        ],
        [
          "8 m",
          "Close range"
        ]
      ]
    },
    "cooldown": 6
  },
  {
    "id": 4104549924,
    "name": "Swift Striker",
    "category": "Weapon",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Fire faster and gain a boost to weapon damage and sprint speed.",
    "upgrade": "Rapid Rounds",
    "stats": [
      [
        "+20%",
        "Fire rate"
      ],
      [
        "+0.75 m/s",
        "Sprint speed"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+20%",
          "Fire rate"
        ],
        [
          "+0.75 m/s",
          "Sprint speed"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 2356412290,
    "name": "Titanic Magazine",
    "category": "Weapon",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Greatly increases magazine capacity and adds weapon damage.",
    "upgrade": "Extended Magazine",
    "stats": [
      [
        "+100%",
        "Max ammo"
      ],
      [
        "+14%",
        "Weapon damage"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+100%",
          "Max ammo"
        ],
        [
          "+14%",
          "Weapon damage"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1770441818,
    "name": "Weakening Headshot",
    "category": "Weapon",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Headshots make the target more vulnerable to bullet damage.",
    "upgrade": "",
    "stats": [
      [
        "-12%",
        "Enemy bullet resist"
      ],
      [
        "+60",
        "Bonus health"
      ],
      [
        "12 s",
        "Debuff duration"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+60",
          "Bonus health"
        ]
      ],
      "passive": [
        [
          "-12%",
          "Enemy bullet resist"
        ],
        [
          "12 s",
          "Debuff duration"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1932939246,
    "name": "Alchemical Fire",
    "category": "Weapon",
    "active": true,
    "cost": 3200,
    "tier": 3,
    "effect": "Throw a flask that leaves a damaging area. Enemies inside lose bullet resistance and take increasing spirit damage.",
    "upgrade": "",
    "stats": [
      [
        "45",
        "Damage per second"
      ],
      [
        "-7%",
        "Enemy bullet resist"
      ],
      [
        "+10",
        "Spirit power"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+10",
          "Spirit power"
        ]
      ],
      "active": [
        [
          "45",
          "Damage per second"
        ],
        [
          "-7%",
          "Enemy bullet resist"
        ],
        [
          "95",
          "Max DPS"
        ],
        [
          "10 m",
          "Radius"
        ],
        [
          "5 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 30
  },
  {
    "id": 3294954488,
    "name": "Ballistic Enchantment",
    "category": "Weapon",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Extend an ability’s reach. Hitting different heroes with it boosts weapon damage.",
    "upgrade": "Mystic Expansion",
    "stats": [
      [
        "+22%",
        "Ability range"
      ],
      [
        "+20%",
        "Damage per stack"
      ],
      [
        "20 s",
        "Duration"
      ]
    ],
    "groups": {
      "passive": [
        [
          "+20%",
          "Weapon damage per stack"
        ],
        [
          "+22%",
          "Ability range"
        ],
        [
          "20 s",
          "Duration"
        ],
        [
          "+5%",
          "Non-hero weapon damage"
        ],
        [
          "8",
          "Non-hero stack limit"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1414319208,
    "name": "Berserker",
    "category": "Weapon",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Taking damage builds stacks of weapon damage. The longer you stay in a fight, the harder you can hit.",
    "upgrade": "",
    "stats": [
      [
        "120",
        "Damage taken"
      ],
      [
        "+7%",
        "Damage per stack"
      ],
      [
        "10",
        "Max stacks"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+8%",
          "Bullet resist"
        ]
      ],
      "passive": [
        [
          "+7%",
          "Weapon damage per stack"
        ],
        [
          "120",
          "Damage taken to stack"
        ],
        [
          "10",
          "Max stacks"
        ],
        [
          "10 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 989206714,
    "name": "Blood Tribute",
    "category": "Weapon",
    "active": true,
    "cost": 3200,
    "tier": 3,
    "effect": "Toggle to trade health for a faster fire rate, quicker movement and resistance to debuffs.",
    "upgrade": "",
    "stats": [
      [
        "50/s",
        "Health drain"
      ],
      [
        "+35%",
        "Fire rate"
      ],
      [
        "+8%",
        "Spirit resist"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+8%",
          "Debuff resist"
        ],
        [
          "+8%",
          "Spirit resist"
        ],
        [
          "+4",
          "Out of combat regen"
        ]
      ],
      "active": [
        [
          "50/s",
          "Health drain"
        ],
        [
          "+35%",
          "Fire rate"
        ],
        [
          "+35%",
          "Debuff resist"
        ],
        [
          "+2 m/s",
          "Move speed"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 2739107182,
    "name": "Burst Fire",
    "category": "Weapon",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Shooting a hero briefly speeds up your movement and firing.",
    "upgrade": "Rapid Rounds",
    "stats": [
      [
        "+32%",
        "Fire rate"
      ],
      [
        "+1.25 m/s",
        "Move speed"
      ],
      [
        "+50%",
        "Slide distance"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+50%",
          "Slide distance"
        ],
        [
          "+10%",
          "Fire rate"
        ]
      ],
      "passive": [
        [
          "+32%",
          "Fire rate"
        ],
        [
          "+1.25 m/s",
          "Move speed"
        ],
        [
          "4.5 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 9
  },
  {
    "id": 709540378,
    "name": "Cultist Sacrifice",
    "category": "Weapon",
    "active": true,
    "cost": 3200,
    "tier": 3,
    "effect": "Consume an enemy NPC for bonus souls and a long-lasting buff.",
    "upgrade": "Monster Rounds",
    "stats": [
      [
        "+10%",
        "Weapon damage"
      ],
      [
        "+50",
        "Bonus health"
      ],
      [
        "+12%",
        "Ability range"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+2",
          "Out of combat regen"
        ],
        [
          "+30%",
          "Weapon damage vs. NPCs"
        ],
        [
          "+30%",
          "Bullet resist vs. NPCs"
        ]
      ],
      "active": [
        [
          "+10%",
          "Weapon damage"
        ],
        [
          "+50",
          "Bonus health"
        ],
        [
          "+12%",
          "Ability range"
        ],
        [
          "160 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 270
  },
  {
    "id": 2463960640,
    "name": "Escalating Resilience",
    "category": "Weapon",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Gain stacking bullet resistance by landing shots on heroes.",
    "upgrade": "Extended Magazine",
    "stats": [
      [
        "30%",
        "Max bullet resist"
      ],
      [
        "+35%",
        "Max ammo"
      ],
      [
        "+75",
        "Bonus health"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+35%",
          "Max ammo"
        ],
        [
          "+75",
          "Bonus health"
        ],
        [
          "+18%",
          "Weapon damage"
        ]
      ],
      "passive": [
        [
          "30%",
          "Max bullet resist"
        ],
        [
          "2%",
          "Bullet resist per stack"
        ],
        [
          "24 s",
          "Stack duration"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 690458959,
    "name": "Express Shot",
    "category": "Weapon",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Your next empowered attack fires twice in quick succession and spends extra ammo.",
    "upgrade": "High-Velocity Rounds",
    "stats": [
      [
        "+125%",
        "Weapon damage"
      ],
      [
        "+38%",
        "Alt-fire damage"
      ],
      [
        "+60%",
        "Bullet velocity"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+60%",
          "Bullet velocity"
        ],
        [
          "+8%",
          "Weapon damage"
        ]
      ],
      "passive": [
        [
          "+125%",
          "Weapon damage"
        ],
        [
          "+38%",
          "Secondary fire weapon damage"
        ],
        [
          "+100%",
          "Bullet velocity"
        ],
        [
          "2",
          "Extra ammo consumed"
        ]
      ]
    },
    "cooldown": 8
  },
  {
    "id": 4053935515,
    "name": "Headhunter",
    "category": "Weapon",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "A charged headshot on a hero deals bonus damage, heals you and briefly speeds you up.",
    "upgrade": "Headshot Booster",
    "stats": [
      [
        "+75",
        "Headshot bonus"
      ],
      [
        "4%",
        "Heal per headshot"
      ],
      [
        "+5%",
        "Weapon damage"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+5%",
          "Weapon damage"
        ],
        [
          "+50",
          "Bonus health"
        ]
      ],
      "passive": [
        [
          "+75",
          "Headshot bonus damage"
        ],
        [
          "4%",
          "Heal per headshot"
        ],
        [
          "+1.75 m/s",
          "Move speed"
        ],
        [
          "3 s",
          "Move speed duration"
        ]
      ]
    },
    "cooldown": 8
  },
  {
    "id": 2108215830,
    "name": "Heroic Aura",
    "category": "Weapon",
    "active": true,
    "cost": 3200,
    "tier": 3,
    "effect": "Nearby allies gain bullet resistance. Activate to increase movement and fire rate, with a stronger effect on minions.",
    "upgrade": "",
    "stats": [
      [
        "+17%",
        "Bullet resist"
      ],
      [
        "+26%",
        "Fire rate"
      ],
      [
        "+2.25 m/s",
        "Move speed"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+1.5 m/s",
          "Sprint speed"
        ]
      ],
      "passive": [
        [
          "+17%",
          "Bullet resist"
        ],
        [
          "35 m",
          "Radius"
        ]
      ],
      "active": [
        [
          "+2.25 m/s",
          "Move speed"
        ],
        [
          "+26%",
          "Fire rate"
        ],
        [
          "35 m",
          "Active radius"
        ],
        [
          "7 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 22
  },
  {
    "id": 2678489038,
    "name": "Hollow Point",
    "category": "Weapon",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Above 65% health, your shots deal more damage and lower the target’s bullet resistance.",
    "upgrade": "",
    "stats": [
      [
        "+35%",
        "Weapon damage"
      ],
      [
        "-10%",
        "Enemy bullet resist"
      ],
      [
        "+125",
        "Bonus health"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+4.5",
          "Out of combat regen"
        ],
        [
          "+125",
          "Bonus health"
        ]
      ],
      "passive": [
        [
          "+35%",
          "Weapon damage"
        ],
        [
          "-10%",
          "Enemy bullet resist"
        ],
        [
          "8 s",
          "Debuff duration"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 2481177645,
    "name": "Hunter's Aura",
    "category": "Weapon",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Nearby enemies fire more slowly and lose bullet resistance. Both penalties double against a lone enemy hero.",
    "upgrade": "",
    "stats": [
      [
        "15 m",
        "Radius"
      ],
      [
        "-10%",
        "Enemy bullet resist"
      ],
      [
        "-15%",
        "Enemy fire rate"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+100",
          "Bonus health"
        ],
        [
          "+0.75 m/s",
          "Sprint speed"
        ]
      ],
      "passive": [
        [
          "-10%",
          "Enemy bullet resist"
        ],
        [
          "-15%",
          "Enemy fire rate"
        ],
        [
          "15 m",
          "Radius"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 2095565695,
    "name": "Point Blank",
    "category": "Weapon",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "At close range your shots hit harder and slow enemies.",
    "upgrade": "Close Quarters",
    "stats": [
      [
        "+50%",
        "Weapon damage"
      ],
      [
        "-20%",
        "Enemy speed"
      ],
      [
        "+75",
        "Bonus health"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+75",
          "Bonus health"
        ],
        [
          "+30%",
          "Melee resist"
        ]
      ],
      "passive": [
        [
          "+50%",
          "Weapon damage"
        ],
        [
          "-20%",
          "Enemy move speed"
        ],
        [
          "2.5 s",
          "Slow duration"
        ],
        [
          "15 m",
          "Close range"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1798666702,
    "name": "Shadow Weave",
    "category": "Weapon",
    "active": true,
    "cost": 3200,
    "tier": 3,
    "effect": "Enter stealth. Breaking it with an attack or ability briefly increases weapon damage and spirit power.",
    "upgrade": "Sprint Boots",
    "stats": [
      [
        "13 s",
        "Stealth duration"
      ],
      [
        "+50%",
        "Ambush damage"
      ],
      [
        "+25",
        "Ambush power"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+5",
          "Out of combat regen"
        ],
        [
          "+2 m/s",
          "Sprint speed"
        ]
      ],
      "active": [
        [
          "13 s",
          "Stealth duration"
        ],
        [
          "20 m",
          "Spot radius"
        ],
        [
          "+5 m/s",
          "Invis sprint speed"
        ],
        [
          "+50%",
          "Ambush weapon damage"
        ],
        [
          "+25",
          "Ambush spirit power"
        ],
        [
          "5 s",
          "Ambush duration"
        ],
        [
          "6 s",
          "Time to full ambush"
        ]
      ]
    },
    "cooldown": 37
  },
  {
    "id": 2152872419,
    "name": "Sharpshooter",
    "category": "Weapon",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Boosts long-distance damage and extends effective range.",
    "upgrade": "Long Range + High-Velocity Rounds",
    "stats": [
      [
        "+60%",
        "Weapon damage"
      ],
      [
        "+18%",
        "Falloff range"
      ],
      [
        "+25%",
        "Weapon zoom"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+18%",
          "Weapon fall-off range"
        ],
        [
          "+25%",
          "Weapon zoom"
        ],
        [
          "+60%",
          "Bullet velocity"
        ],
        [
          "+10%",
          "Weapon damage"
        ],
        [
          "+1 m/s",
          "Sprint speed"
        ],
        [
          "-0.7 m/s",
          "Move speed"
        ]
      ],
      "passive": [
        [
          "+60%",
          "Weapon damage"
        ],
        [
          "15 m",
          "Min. distance"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 4075861416,
    "name": "Spirit Rend",
    "category": "Weapon",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Shots lower spirit resistance and give your team spirit lifesteal against the target. Headshots lower resistance further.",
    "upgrade": "Spirit Shredder",
    "stats": [
      [
        "-8%",
        "Enemy spirit resist"
      ],
      [
        "+10%",
        "Spirit lifesteal"
      ],
      [
        "-7%",
        "Headshot shred"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+75",
          "Bonus health"
        ]
      ],
      "passive": [
        [
          "-8%",
          "Enemy spirit resist"
        ],
        [
          "+10%",
          "Spirit lifesteal"
        ],
        [
          "-7%",
          "Enemy spirit resist on headshot"
        ],
        [
          "8 s",
          "Debuff duration"
        ],
        [
          "4",
          "Max stacks"
        ],
        [
          "2 s",
          "Max frequency"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 811521119,
    "name": "Tesla Bullets",
    "category": "Weapon",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Hits can trigger an electric shock that jumps to another nearby enemy.",
    "upgrade": "",
    "stats": [
      [
        "33",
        "Shock damage"
      ],
      [
        "15%",
        "Proc chance"
      ],
      [
        "0.2 s",
        "Max frequency"
      ]
    ],
    "groups": {
      "passive": [
        [
          "33",
          "Shock damage"
        ],
        [
          "15%",
          "Proc chance"
        ],
        [
          "0.2 s",
          "Max frequency"
        ],
        [
          "4",
          "Max jumps"
        ],
        [
          "8 m",
          "Jump radius"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 3696726732,
    "name": "Toxic Bullets",
    "category": "Weapon",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Repeated hits cause bleeding based on maximum health and reduce incoming healing.",
    "upgrade": "",
    "stats": [
      [
        "1.9% DPS",
        "Bleed damage"
      ],
      [
        "-40%",
        "Enemy healing"
      ],
      [
        "4 s",
        "Duration"
      ]
    ],
    "groups": {
      "passive": [
        [
          "1.9% DPS",
          "Bleed damage"
        ],
        [
          "-40%",
          "Enemy healing received"
        ],
        [
          "4 s",
          "Duration"
        ],
        [
          "1.28%",
          "Buildup per shot"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 3791587546,
    "name": "Weighted Shots",
    "category": "Weapon",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Repeated hits slow the target. You also gain weapon damage and debuff resistance.",
    "upgrade": "Slowing Bullets",
    "stats": [
      [
        "+30%",
        "Weapon damage"
      ],
      [
        "-24%",
        "Enemy speed"
      ],
      [
        "-20%",
        "Enemy dash distance"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+30%",
          "Weapon damage"
        ],
        [
          "+22%",
          "Debuff resist"
        ],
        [
          "-14%",
          "Stamina recovery"
        ],
        [
          "-0.5 m/s",
          "Move speed"
        ]
      ],
      "passive": [
        [
          "-24%",
          "Enemy move speed"
        ],
        [
          "-20%",
          "Enemy dash distance"
        ],
        [
          "3.5 s",
          "Slow duration"
        ],
        [
          "0.7%",
          "Buildup per shot"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 673001892,
    "name": "Armor Piercer",
    "category": "Weapon",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Some shots ignore bullet resistance and cannot be evaded.",
    "upgrade": "High-Velocity Rounds",
    "stats": [
      [
        "60%",
        "Proc chance"
      ],
      [
        "+8%",
        "Weapon damage"
      ],
      [
        "+60%",
        "Bullet velocity"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+60%",
          "Bullet velocity"
        ],
        [
          "+8%",
          "Weapon damage"
        ]
      ],
      "passive": [
        [
          "60%",
          "Proc chance"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 710436191,
    "name": "Capacitor",
    "category": "Weapon",
    "active": true,
    "cost": 6400,
    "tier": 4,
    "effect": "Passively chains shocks. Activate to slow a target and briefly block stamina and movement abilities.",
    "upgrade": "Tesla Bullets",
    "stats": [
      [
        "100",
        "Damage"
      ],
      [
        "+5%",
        "Fire rate"
      ],
      [
        "37",
        "Shock damage"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+5%",
          "Fire rate"
        ]
      ],
      "passive": [
        [
          "37",
          "Shock damage"
        ],
        [
          "20%",
          "Proc chance"
        ],
        [
          "0.2 s",
          "Max frequency"
        ],
        [
          "6",
          "Max jumps"
        ],
        [
          "10 m",
          "Jump radius"
        ]
      ],
      "active": [
        [
          "100",
          "Damage"
        ],
        [
          "-60%",
          "Enemy max speed"
        ],
        [
          "3 s",
          "Slow duration"
        ]
      ]
    },
    "cooldown": 40
  },
  {
    "id": 3884003354,
    "name": "Crippling Headshot",
    "category": "Weapon",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Headshots lower both types of resistance and reduce healing received.",
    "upgrade": "Weakening Headshot",
    "stats": [
      [
        "-16%",
        "Enemy bullet resist"
      ],
      [
        "-16%",
        "Enemy spirit resist"
      ],
      [
        "-40%",
        "Enemy healing"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+125",
          "Bonus health"
        ]
      ],
      "passive": [
        [
          "-16%",
          "Enemy bullet resist"
        ],
        [
          "-16%",
          "Enemy spirit resist"
        ],
        [
          "-40%",
          "Enemy healing received"
        ],
        [
          "12 s",
          "Debuff duration"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 800008313,
    "name": "Crushing Fists",
    "category": "Weapon",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Melee hits restore ammo and strip bullet resistance. Heavy hits add two stacks. At six stacks, the target is stunned.",
    "upgrade": "Melee Charge",
    "stats": [
      [
        "+22%",
        "Melee damage"
      ],
      [
        "6",
        "Max stacks"
      ],
      [
        "0.75 s",
        "Stun duration"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+60%",
          "Heavy melee distance"
        ],
        [
          "+22%",
          "Melee damage"
        ],
        [
          "+12%",
          "Bullet resist"
        ]
      ],
      "passive": [
        [
          "+25%",
          "Bonus heavy damage"
        ],
        [
          "+15%",
          "Ammo"
        ],
        [
          "-5%",
          "Enemy bullet resist"
        ],
        [
          "6",
          "Max stacks"
        ],
        [
          "0.75 s",
          "Stun duration"
        ],
        [
          "8 s",
          "Debuff duration"
        ]
      ]
    },
    "cooldown": 5
  },
  {
    "id": 339443430,
    "name": "Frenzy",
    "category": "Weapon",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Dropping below half health shortens current debuffs and temporarily boosts your combat stats.",
    "upgrade": "",
    "stats": [
      [
        "40%",
        "Fire rate"
      ],
      [
        "4 m/s",
        "Move speed"
      ],
      [
        "+40%",
        "Debuff resist"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+160",
          "Bonus health"
        ],
        [
          "+15%",
          "Fire rate"
        ],
        [
          "+10%",
          "Bullet lifesteal"
        ]
      ],
      "passive": [
        [
          "4 m/s",
          "Move speed"
        ],
        [
          "40%",
          "Fire rate"
        ],
        [
          "+40%",
          "Debuff resist"
        ],
        [
          "10 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 16
  },
  {
    "id": 365620721,
    "name": "Glass Cannon",
    "category": "Weapon",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Trade maximum health for weapon damage. Hero kills build fire rate, and dying costs a stack.",
    "upgrade": "",
    "stats": [
      [
        "+7%",
        "Fire rate per kill"
      ],
      [
        "+85%",
        "Weapon damage"
      ],
      [
        "-13%",
        "Max health"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+85%",
          "Weapon damage"
        ],
        [
          "-13%",
          "Max health"
        ]
      ],
      "passive": [
        [
          "+7%",
          "Fire rate per kill"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1396247347,
    "name": "Lucky Shot",
    "category": "Weapon",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Shots can randomly deal bonus weapon damage. That extra damage cannot crit.",
    "upgrade": "",
    "stats": [
      [
        "+100%",
        "Bonus damage"
      ],
      [
        "25%",
        "Proc chance"
      ],
      [
        "+30%",
        "Max ammo"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+30%",
          "Max ammo"
        ]
      ],
      "passive": [
        [
          "+100%",
          "Bonus weapon damage"
        ],
        [
          "25%",
          "Proc chance"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 2480592370,
    "name": "Ricochet",
    "category": "Weapon",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Shots bounce to nearby enemies, carrying on-hit effects and a share of the original damage.",
    "upgrade": "",
    "stats": [
      [
        "+18%",
        "Fire rate"
      ],
      [
        "65%",
        "Ricochet damage"
      ],
      [
        "2",
        "Ricochet targets"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+18%",
          "Fire rate"
        ]
      ],
      "passive": [
        [
          "65%",
          "Ricochet damage"
        ],
        [
          "2",
          "Ricochet targets"
        ],
        [
          "13 m",
          "Ricochet range"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1113837674,
    "name": "Silencer",
    "category": "Weapon",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Hits reduce enemy spirit damage and build toward a silence.",
    "upgrade": "",
    "stats": [
      [
        "-25%",
        "Enemy spirit damage"
      ],
      [
        "+12%",
        "Spirit resist"
      ],
      [
        "6 s",
        "Debuff duration"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+12%",
          "Spirit resist"
        ]
      ],
      "passive": [
        [
          "-25%",
          "Enemy spirit damage"
        ],
        [
          "6 s",
          "Debuff duration"
        ],
        [
          "10 s",
          "Immunity duration"
        ],
        [
          "1.04%",
          "Buildup per shot"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 2221211450,
    "name": "Spellslinger",
    "category": "Weapon",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Using abilities or items in combat stacks fire rate and reload speed.",
    "upgrade": "",
    "stats": [
      [
        "+11%",
        "Fire rate"
      ],
      [
        "-10%",
        "Reload time"
      ],
      [
        "6",
        "Max stacks"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+5%",
          "Ability cooldown reduction"
        ]
      ],
      "passive": [
        [
          "+11%",
          "Fire rate"
        ],
        [
          "-10%",
          "Reload time"
        ],
        [
          "6",
          "Max stacks"
        ],
        [
          "18 s",
          "Buff duration"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 2226497419,
    "name": "Spiritual Overflow",
    "category": "Weapon",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Shooting heroes charges a boost to spirit power, spirit lifesteal and fire rate.",
    "upgrade": "Spirit Lifesteal",
    "stats": [
      [
        "+25%",
        "Fire rate"
      ],
      [
        "+30",
        "Spirit power"
      ],
      [
        "+10%",
        "Spirit lifesteal"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+13%",
          "Ability duration"
        ],
        [
          "+15%",
          "Spirit lifesteal"
        ],
        [
          "+90",
          "Bonus health"
        ],
        [
          "+8",
          "Spirit power"
        ]
      ],
      "passive": [
        [
          "+25%",
          "Fire rate"
        ],
        [
          "+30",
          "Spirit power"
        ],
        [
          "+10%",
          "Spirit lifesteal"
        ],
        [
          "1.08%",
          "Buildup per shot"
        ],
        [
          "15 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 3776945997,
    "name": "Extra Charge",
    "category": "Spirit",
    "active": false,
    "cost": 800,
    "tier": 1,
    "effect": "Gives charged abilities an extra use and more spirit power.",
    "upgrade": "",
    "stats": [
      [
        "+1",
        "Ability charges"
      ],
      [
        "+7",
        "Charged spell power"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+1",
          "Bonus ability charges"
        ],
        [
          "+7",
          "Bonus spirit power for charged abilities"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 968099481,
    "name": "Extra Spirit",
    "category": "Spirit",
    "active": false,
    "cost": 800,
    "tier": 1,
    "effect": "Raises spirit power to improve effects that scale with it.",
    "upgrade": "",
    "stats": [
      [
        "+10",
        "Spirit power"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+10",
          "Spirit power"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 2462046703,
    "name": "Golden Goose Egg",
    "category": "Spirit",
    "active": true,
    "cost": 800,
    "tier": 1,
    "effect": "Hold the egg to grow its value. Hatch it for souls and permanent bonuses.",
    "upgrade": "",
    "stats": [
      [
        "80",
        "Souls per minute"
      ],
      [
        "-12%",
        "Damage penalty"
      ],
      [
        "+1 m/s",
        "Sprint speed"
      ]
    ],
    "groups": {
      "innate": [
        [
          "-12%",
          "Damage penalty"
        ],
        [
          "+1 m/s",
          "Sprint speed"
        ],
        [
          "+1",
          "Out of combat regen"
        ]
      ],
      "active": [
        [
          "80",
          "Soul value per minute"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1998374645,
    "name": "Mystic Burst",
    "category": "Spirit",
    "active": false,
    "cost": 800,
    "tier": 1,
    "effect": "A charged damage bonus triggers when an ability hits hard enough.",
    "upgrade": "",
    "stats": [
      [
        "40",
        "Bonus damage"
      ],
      [
        "14 s",
        "Charge-up time"
      ]
    ],
    "groups": {
      "passive": [
        [
          "40",
          "Bonus damage"
        ],
        [
          "14 s",
          "Charge-up time"
        ]
      ]
    },
    "cooldown": 14
  },
  {
    "id": 754480263,
    "name": "Mystic Expansion",
    "category": "Spirit",
    "active": false,
    "cost": 800,
    "tier": 1,
    "effect": "Increases the range and area of one selected ability.",
    "upgrade": "",
    "stats": [
      [
        "+20%",
        "Ability range"
      ]
    ],
    "groups": {
      "passive": [
        [
          "+20%",
          "Ability range"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1439347412,
    "name": "Mystic Regeneration",
    "category": "Spirit",
    "active": false,
    "cost": 800,
    "tier": 1,
    "effect": "Damaging enemy heroes with spirit damage grants health regeneration. Hit different heroes to stack it.",
    "upgrade": "",
    "stats": [
      [
        "4 HP/s",
        "Regeneration"
      ],
      [
        "+50",
        "Bonus health"
      ],
      [
        "7 s",
        "Regen duration"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+50",
          "Bonus health"
        ]
      ],
      "passive": [
        [
          "4 HP/s",
          "Regeneration"
        ],
        [
          "7 s",
          "Regeneration duration"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 2922054143,
    "name": "Rusted Barrel",
    "category": "Spirit",
    "active": true,
    "cost": 800,
    "tier": 1,
    "effect": "Reduce one enemy’s fire rate and bullet resistance.",
    "upgrade": "",
    "stats": [
      [
        "-32%",
        "Enemy fire rate"
      ],
      [
        "-8%",
        "Enemy bullet resist"
      ],
      [
        "+60",
        "Bonus health"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+60",
          "Bonus health"
        ],
        [
          "+0.5 m/s",
          "Sprint speed"
        ]
      ],
      "active": [
        [
          "-32%",
          "Enemy fire rate"
        ],
        [
          "-8%",
          "Enemy bullet resist"
        ],
        [
          "32 m",
          "Cast range"
        ],
        [
          "5 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 16
  },
  {
    "id": 465043967,
    "name": "Spirit Strike",
    "category": "Spirit",
    "active": false,
    "cost": 800,
    "tier": 1,
    "effect": "A melee hit on a hero adds spirit damage and lowers spirit resistance. Light hits take longer to recharge.",
    "upgrade": "",
    "stats": [
      [
        "40",
        "Spirit damage"
      ],
      [
        "-6%",
        "Enemy spirit resist"
      ],
      [
        "6 s",
        "Duration"
      ]
    ],
    "groups": {
      "passive": [
        [
          "40",
          "Spirit damage"
        ],
        [
          "-6%",
          "Enemy spirit resist"
        ],
        [
          "6 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 8
  },
  {
    "id": 1150006784,
    "name": "Arcane Surge",
    "category": "Spirit",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Dash-jump to empower your next ability with more range, duration and spirit power.",
    "upgrade": "Extra Stamina",
    "stats": [
      [
        "+20",
        "Spirit power"
      ],
      [
        "+12%",
        "Ability range"
      ],
      [
        "+15%",
        "Ability duration"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+1",
          "Stamina"
        ],
        [
          "+12%",
          "Stamina recovery"
        ]
      ],
      "passive": [
        [
          "+12%",
          "Ability range"
        ],
        [
          "+15%",
          "Ability duration"
        ],
        [
          "+20",
          "Spirit power"
        ],
        [
          "7 s",
          "Cast window"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 2971868509,
    "name": "Bullet Resist Shredder",
    "category": "Spirit",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Spirit damage makes enemies more vulnerable to bullets.",
    "upgrade": "",
    "stats": [
      [
        "-10%",
        "Enemy bullet resist"
      ],
      [
        "+9%",
        "Bullet resist"
      ],
      [
        "+9%",
        "Weapon damage"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+9%",
          "Bullet resist"
        ],
        [
          "+9%",
          "Weapon damage"
        ]
      ],
      "passive": [
        [
          "-10%",
          "Enemy bullet resist"
        ],
        [
          "8 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1976391348,
    "name": "Cold Front",
    "category": "Spirit",
    "active": true,
    "cost": 1600,
    "tier": 2,
    "effect": "A spreading wave of ice damages and slows nearby enemies.",
    "upgrade": "",
    "stats": [
      [
        "95",
        "Damage"
      ],
      [
        "4 s",
        "Duration"
      ],
      [
        "-48%",
        "Enemy speed"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+6%",
          "Spirit resist"
        ]
      ],
      "active": [
        [
          "95",
          "Damage"
        ],
        [
          "-48%",
          "Enemy move speed"
        ],
        [
          "4 s",
          "Duration"
        ],
        [
          "10 m",
          "End radius"
        ]
      ]
    },
    "cooldown": 25
  },
  {
    "id": 380806748,
    "name": "Compress Cooldown",
    "category": "Spirit",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Reduces the time before one selected ability can be used again.",
    "upgrade": "",
    "stats": [
      [
        "+18%",
        "Ability CDR"
      ]
    ],
    "groups": {
      "passive": [
        [
          "+18%",
          "Ability cooldown reduction"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 2951612397,
    "name": "Duration Extender",
    "category": "Spirit",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Makes the effects of one selected ability last longer.",
    "upgrade": "",
    "stats": [
      [
        "+22%",
        "Ability duration"
      ]
    ],
    "groups": {
      "passive": [
        [
          "+22%",
          "Ability duration"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 7409189,
    "name": "Improved Spirit",
    "category": "Spirit",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Raises spirit power and helps restore health out of combat.",
    "upgrade": "Extra Spirit",
    "stats": [
      [
        "+18",
        "Spirit power"
      ],
      [
        "+1.5",
        "Out-of-fight regen"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+18",
          "Spirit power"
        ],
        [
          "+1.5",
          "Out of combat regen"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1102081447,
    "name": "Mystic Slow",
    "category": "Spirit",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Spirit damage slows the target’s movement.",
    "upgrade": "",
    "stats": [
      [
        "-24%",
        "Enemy speed"
      ],
      [
        "-12%",
        "Enemy dash distance"
      ],
      [
        "+50",
        "Bonus health"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+50",
          "Bonus health"
        ],
        [
          "+0.75 m/s",
          "Sprint speed"
        ]
      ],
      "passive": [
        [
          "-24%",
          "Enemy move speed"
        ],
        [
          "-12%",
          "Enemy dash distance"
        ],
        [
          "2 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 2081037738,
    "name": "Mystic Vulnerability",
    "category": "Spirit",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Spirit damage lowers the target’s spirit resistance.",
    "upgrade": "",
    "stats": [
      [
        "-8%",
        "Enemy spirit resist"
      ],
      [
        "+8%",
        "Spirit resist"
      ],
      [
        "7 s",
        "Duration"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+8%",
          "Spirit resist"
        ]
      ],
      "passive": [
        [
          "-8%",
          "Enemy spirit resist"
        ],
        [
          "7 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 84321454,
    "name": "Quicksilver Reload",
    "category": "Spirit",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Using the selected ability reloads ammo and grants a charged damage and fire rate bonus.",
    "upgrade": "",
    "stats": [
      [
        "44",
        "Damage"
      ],
      [
        "+10%",
        "Fire rate"
      ],
      [
        "100%",
        "Bullets reloaded"
      ]
    ],
    "groups": {
      "passive": [
        [
          "44",
          "Damage"
        ],
        [
          "+10%",
          "Fire rate"
        ],
        [
          "100%",
          "Bullets reloaded"
        ],
        [
          "18 s",
          "Charge-up time"
        ]
      ]
    },
    "cooldown": 18
  },
  {
    "id": 1813726886,
    "name": "Slowing Hex",
    "category": "Spirit",
    "active": true,
    "cost": 1600,
    "tier": 2,
    "effect": "Slows an enemy and blocks movement skills and items. They can still spend stamina.",
    "upgrade": "",
    "stats": [
      [
        "-16%",
        "Enemy speed"
      ],
      [
        "-26%",
        "Enemy dash distance"
      ],
      [
        "3.5 s",
        "Duration"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+0.5 m/s",
          "Sprint speed"
        ]
      ],
      "active": [
        [
          "-16%",
          "Enemy move speed"
        ],
        [
          "-26%",
          "Enemy dash distance"
        ],
        [
          "25 m",
          "Cast range"
        ],
        [
          "3.5 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 29
  },
  {
    "id": 1219329868,
    "name": "Spirit Sap",
    "category": "Spirit",
    "active": true,
    "cost": 1600,
    "tier": 2,
    "effect": "Lower a target’s spirit power and spirit resistance.",
    "upgrade": "",
    "stats": [
      [
        "12 s",
        "Duration"
      ],
      [
        "-9%",
        "Enemy spirit resist"
      ],
      [
        "-30",
        "Enemy spirit power"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+50",
          "Bonus health"
        ]
      ],
      "active": [
        [
          "-9%",
          "Enemy spirit resist"
        ],
        [
          "-30",
          "Enemy spirit power"
        ],
        [
          "12 s",
          "Duration"
        ],
        [
          "35 m",
          "Cast range"
        ]
      ]
    },
    "cooldown": 22
  },
  {
    "id": 1925087134,
    "name": "Suppressor",
    "category": "Spirit",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Spirit damage slows an enemy’s rate of fire.",
    "upgrade": "",
    "stats": [
      [
        "4.5 s",
        "Duration"
      ],
      [
        "-28%",
        "Enemy fire rate"
      ],
      [
        "+6",
        "Spirit power"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+6",
          "Spirit power"
        ],
        [
          "+8%",
          "Bullet resist"
        ]
      ],
      "passive": [
        [
          "-28%",
          "Enemy fire rate"
        ],
        [
          "4.5 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 3144988365,
    "name": "Decay",
    "category": "Spirit",
    "active": true,
    "cost": 3200,
    "tier": 3,
    "effect": "Drains a portion of the target’s current health over time. The drain cannot kill them.",
    "upgrade": "",
    "stats": [
      [
        "1.95% DPS",
        "Bleed damage"
      ],
      [
        "-55%",
        "Enemy healing"
      ],
      [
        "20 m",
        "Cast range"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+8",
          "Spirit power"
        ],
        [
          "+65",
          "Bonus health"
        ]
      ],
      "active": [
        [
          "1.95% DPS",
          "Bleed damage"
        ],
        [
          "-55%",
          "Enemy healing received"
        ],
        [
          "20 m",
          "Cast range"
        ],
        [
          "12 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 30
  },
  {
    "id": 2061878743,
    "name": "Disarming Hex",
    "category": "Spirit",
    "active": true,
    "cost": 3200,
    "tier": 3,
    "effect": "Stop the target from firing and lower their bullet resistance.",
    "upgrade": "Rusted Barrel",
    "stats": [
      [
        "-13%",
        "Enemy bullet resist"
      ],
      [
        "+75",
        "Bonus health"
      ],
      [
        "4.25 s",
        "Duration"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+75",
          "Bonus health"
        ],
        [
          "+0.75 m/s",
          "Sprint speed"
        ]
      ],
      "active": [
        [
          "-13%",
          "Enemy bullet resist"
        ],
        [
          "32 m",
          "Cast range"
        ],
        [
          "4.25 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 16
  },
  {
    "id": 1193964439,
    "name": "Greater Expansion",
    "category": "Spirit",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Your abilities and items reach farther and cover a larger area. You also gain spirit resistance.",
    "upgrade": "Mystic Expansion",
    "stats": [
      [
        "+30%",
        "Ability range"
      ],
      [
        "+10%",
        "Spirit resist"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+10%",
          "Spirit resist"
        ]
      ],
      "passive": [
        [
          "+30%",
          "Ability range"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1254091416,
    "name": "Knockdown",
    "category": "Spirit",
    "active": true,
    "cost": 3200,
    "tier": 3,
    "effect": "Stun a target after a short delay. Airborne targets stay stunned longer.",
    "upgrade": "",
    "stats": [
      [
        "+75",
        "Bonus health"
      ],
      [
        "+5%",
        "Ability range"
      ],
      [
        "45 m",
        "Cast range"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+75",
          "Bonus health"
        ],
        [
          "+5%",
          "Ability range"
        ]
      ],
      "active": [
        [
          "45 m",
          "Cast range"
        ]
      ]
    },
    "cooldown": 35
  },
  {
    "id": 2947183272,
    "name": "Radiant Regeneration",
    "category": "Spirit",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Spirit hits grant regeneration. Casting in combat also heals you and briefly increases movement speed.",
    "upgrade": "Mystic Regeneration",
    "stats": [
      [
        "4 HP/s",
        "Regeneration"
      ],
      [
        "40",
        "Heal per cast"
      ],
      [
        "+1.75 m/s",
        "Move speed"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+90",
          "Bonus health"
        ]
      ],
      "passive": [
        [
          "4 HP/s",
          "Regeneration"
        ],
        [
          "7 s",
          "Regeneration duration"
        ],
        [
          "40",
          "Healing on ability cast"
        ],
        [
          "+1.75 m/s",
          "Move speed"
        ],
        [
          "3 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 6
  },
  {
    "id": 787198704,
    "name": "Rapid Recharge",
    "category": "Spirit",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Adds ability charges, speeds up their recovery and empowers charged abilities.",
    "upgrade": "Extra Charge",
    "stats": [
      [
        "+2",
        "Ability charges"
      ],
      [
        "+30%",
        "Faster charges"
      ],
      [
        "+14%",
        "Charged ability CDR"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+2",
          "Bonus ability charges"
        ],
        [
          "+30%",
          "Faster time between charges"
        ],
        [
          "+14%",
          "Cooldown reduction for charged abilities"
        ],
        [
          "+14",
          "Bonus spirit power for charged abilities"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 619484391,
    "name": "Silence Wave",
    "category": "Spirit",
    "active": true,
    "cost": 3200,
    "tier": 3,
    "effect": "Launch a spreading wave that damages and silences enemies without interrupting channels.",
    "upgrade": "",
    "stats": [
      [
        "75",
        "Damage"
      ],
      [
        "+90",
        "Bonus health"
      ],
      [
        "40 m",
        "Cast range"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+90",
          "Bonus health"
        ]
      ],
      "active": [
        [
          "75",
          "Damage"
        ],
        [
          "40 m",
          "Cast range"
        ]
      ]
    },
    "cooldown": 42
  },
  {
    "id": 3190916303,
    "name": "Spirit Snatch",
    "category": "Spirit",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Melee hits on heroes deal extra spirit damage and steal spirit power and resistance. Light hits steal less.",
    "upgrade": "Spirit Strike",
    "stats": [
      [
        "50",
        "Spirit damage"
      ],
      [
        "12%",
        "Resist steal"
      ],
      [
        "25",
        "Power steal"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+7%",
          "Melee damage"
        ],
        [
          "+75",
          "Bonus health"
        ]
      ],
      "passive": [
        [
          "50",
          "Spirit damage"
        ],
        [
          "12%",
          "Spirit resist steal"
        ],
        [
          "25",
          "Spirit power steal"
        ],
        [
          "10 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 6
  },
  {
    "id": 3261353684,
    "name": "Superior Cooldown",
    "category": "Spirit",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Reduces the time between ability uses.",
    "upgrade": "Compress Cooldown",
    "stats": [
      [
        "+20%",
        "Ability CDR"
      ],
      [
        "+4",
        "Out-of-fight regen"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+4",
          "Out of combat regen"
        ]
      ],
      "passive": [
        [
          "+20%",
          "Ability cooldown reduction"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 2717651715,
    "name": "Superior Duration",
    "category": "Spirit",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Effects from your abilities and items last longer. This also extends the debuffs you apply.",
    "upgrade": "Duration Extender",
    "stats": [
      [
        "+28%",
        "Ability duration"
      ],
      [
        "+8%",
        "Bullet resist"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+8%",
          "Bullet resist"
        ]
      ],
      "passive": [
        [
          "+28%",
          "Ability duration"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1292979587,
    "name": "Surge of Power",
    "category": "Spirit",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Empower one ability. Casting it speeds you up and removes the movement penalty for firing.",
    "upgrade": "Extra Spirit",
    "stats": [
      [
        "+28",
        "Imbued power"
      ],
      [
        "20%",
        "Fire rate bonus"
      ],
      [
        "+1.75 m/s",
        "Move speed"
      ]
    ],
    "groups": {
      "passive": [
        [
          "+28",
          "Imbued ability spirit power"
        ],
        [
          "20%",
          "Fire rate bonus"
        ],
        [
          "+1.75 m/s",
          "Move speed"
        ],
        [
          "8 s",
          "Move speed duration"
        ]
      ]
    },
    "cooldown": 14
  },
  {
    "id": 2121044373,
    "name": "Tankbuster",
    "category": "Spirit",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "A hard-hitting ability triggers extra charged damage that ignores spirit resistance.",
    "upgrade": "Mystic Burst",
    "stats": [
      [
        "40",
        "Damage"
      ],
      [
        "7.5%",
        "Current HP bonus"
      ],
      [
        "+50",
        "Bonus health"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+50",
          "Bonus health"
        ]
      ],
      "passive": [
        [
          "40",
          "Damage"
        ],
        [
          "7.5%",
          "Current health bonus damage"
        ],
        [
          "14 s",
          "Charge-up time"
        ]
      ]
    },
    "cooldown": 14
  },
  {
    "id": 395944548,
    "name": "Torment Pulse",
    "category": "Spirit",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Periodically deals spirit damage to the two nearest enemies in range.",
    "upgrade": "",
    "stats": [
      [
        "25",
        "Pulse damage"
      ],
      [
        "+100",
        "Bonus health"
      ],
      [
        "9 m",
        "Pulse radius"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+100",
          "Bonus health"
        ],
        [
          "+22%",
          "Melee resist"
        ]
      ],
      "passive": [
        [
          "25",
          "Pulse damage"
        ],
        [
          "9 m",
          "Pulse radius"
        ]
      ]
    },
    "cooldown": 1.4
  },
  {
    "id": 3812615317,
    "name": "Arctic Blast",
    "category": "Spirit",
    "active": true,
    "cost": 6400,
    "tier": 4,
    "effect": "An expanding blast freezes enemies, then slows them and pauses their stamina recovery.",
    "upgrade": "Cold Front",
    "stats": [
      [
        "175",
        "Damage"
      ],
      [
        "1 s",
        "Freeze duration"
      ],
      [
        "+10%",
        "Spirit resist"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+10%",
          "Spirit resist"
        ]
      ],
      "active": [
        [
          "175",
          "Damage"
        ],
        [
          "1 s",
          "Freeze duration"
        ],
        [
          "16 m",
          "End radius"
        ]
      ]
    },
    "cooldown": 24
  },
  {
    "id": 2519598785,
    "name": "Boundless Spirit",
    "category": "Spirit",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "A large boost to spirit power, with extra health and out-of-combat regeneration.",
    "upgrade": "Improved Spirit",
    "stats": [
      [
        "+15%",
        "Spirit multiplier"
      ],
      [
        "+30",
        "Spirit power"
      ],
      [
        "+75",
        "Bonus health"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+15%",
          "Spirit power multiplier"
        ],
        [
          "+30",
          "Spirit power"
        ],
        [
          "+75",
          "Bonus health"
        ],
        [
          "+4",
          "Out of combat regen"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 2617435668,
    "name": "Cursed Relic",
    "category": "Spirit",
    "active": true,
    "cost": 6400,
    "tier": 4,
    "effect": "Interrupt a target, strip non-ultimate buffs and briefly block attacks, abilities and items. Your own damage also falls.",
    "upgrade": "",
    "stats": [
      [
        "3.25 s",
        "Duration"
      ],
      [
        "20 m",
        "Cast range"
      ],
      [
        "-25%",
        "Damage penalty"
      ]
    ],
    "groups": {
      "active": [
        [
          "3.25 s",
          "Duration"
        ],
        [
          "20 m",
          "Cast range"
        ],
        [
          "-25%",
          "Damage penalty"
        ]
      ]
    },
    "cooldown": 55
  },
  {
    "id": 630839635,
    "name": "Echo Shard",
    "category": "Spirit",
    "active": true,
    "cost": 6400,
    "tier": 4,
    "effect": "Refresh a selected non-ultimate ability. Its cooldown adds to the item’s recharge time.",
    "upgrade": "",
    "stats": [
      [
        "+5%",
        "Spirit resist"
      ],
      [
        "+5%",
        "Bullet resist"
      ],
      [
        "100%",
        "Imbued cooldown"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+5%",
          "Spirit resist"
        ],
        [
          "+5%",
          "Bullet resist"
        ]
      ],
      "active": [
        [
          "100%",
          "Imbued ability cooldown"
        ]
      ]
    },
    "cooldown": 30
  },
  {
    "id": 3005970438,
    "name": "Escalating Exposure",
    "category": "Spirit",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Each stack makes your next spirit hit against the same target stronger. Repeated hits build up to 12 stacks.",
    "upgrade": "Mystic Vulnerability",
    "stats": [
      [
        "+4.5%",
        "Amp per stack"
      ],
      [
        "12",
        "Max stacks"
      ],
      [
        "12 s",
        "Duration"
      ]
    ],
    "groups": {
      "innate": [
        [
          "-8%",
          "Target spirit resist on spirit hit"
        ],
        [
          "+17%",
          "Spirit resist"
        ]
      ],
      "passive": [
        [
          "+4.5%",
          "Spirit amp per stack"
        ],
        [
          "12",
          "Max stacks"
        ],
        [
          "12 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 0.7
  },
  {
    "id": 2533252781,
    "name": "Ethereal Shift",
    "category": "Spirit",
    "active": true,
    "cost": 6400,
    "tier": 4,
    "effect": "Briefly become invulnerable, then gain temporary bonuses when you return.",
    "upgrade": "",
    "stats": [
      [
        "+20",
        "Spirit power"
      ],
      [
        "+30%",
        "Spirit resist"
      ],
      [
        "4 s",
        "Duration"
      ]
    ],
    "groups": {
      "active": [
        [
          "4 s",
          "Duration"
        ],
        [
          "+20",
          "Spirit power"
        ],
        [
          "+30%",
          "Spirit resist"
        ],
        [
          "+3 m/s",
          "Move speed"
        ],
        [
          "5 s",
          "Buff duration"
        ]
      ]
    },
    "cooldown": 37
  },
  {
    "id": 2142980412,
    "name": "Focus Lens",
    "category": "Spirit",
    "active": true,
    "cost": 6400,
    "tier": 4,
    "effect": "Silence a target. When the silence ends, part of the damage they took is dealt again.",
    "upgrade": "Spirit Sap",
    "stats": [
      [
        "+10%",
        "Fire rate"
      ],
      [
        "35%",
        "Damage on expire"
      ],
      [
        "-9%",
        "Enemy spirit resist"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+10%",
          "Fire rate"
        ]
      ],
      "active": [
        [
          "35%",
          "Damage on expire"
        ],
        [
          "-9%",
          "Enemy spirit resist"
        ],
        [
          "12 s",
          "Resist reduction duration"
        ],
        [
          "25 m",
          "Cast range"
        ],
        [
          "-30",
          "Enemy spirit power"
        ]
      ]
    },
    "cooldown": 40
  },
  {
    "id": 493591231,
    "name": "Lightning Scroll",
    "category": "Spirit",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Your ultimate can trigger a delayed stun and extra spirit damage once per target.",
    "upgrade": "Mystic Slow",
    "stats": [
      [
        "150",
        "Damage"
      ],
      [
        "+50",
        "Bonus health"
      ],
      [
        "3 s",
        "Delay"
      ]
    ],
    "groups": {
      "innate": [
        [
          "-24%",
          "Move speed on spirit damage"
        ],
        [
          "+50",
          "Bonus health"
        ],
        [
          "+0.75 m/s",
          "Sprint speed"
        ]
      ],
      "passive": [
        [
          "150",
          "Damage"
        ],
        [
          "3 s",
          "Delay before effect"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 2800629741,
    "name": "Magic Carpet",
    "category": "Spirit",
    "active": true,
    "cost": 6400,
    "tier": 4,
    "effect": "Summon a flying carpet and ignore slows while airborne. Taking another action ends the flight.",
    "upgrade": "",
    "stats": [
      [
        "+7 m/s",
        "Flight speed"
      ],
      [
        "12 s",
        "Duration"
      ],
      [
        "+15%",
        "Ability duration"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+15%",
          "Ability duration"
        ],
        [
          "+125",
          "Bonus health"
        ],
        [
          "+14",
          "Spirit power"
        ],
        [
          "-15%",
          "Gravity scale"
        ],
        [
          "+25%",
          "Air control"
        ]
      ],
      "active": [
        [
          "12 s",
          "Duration"
        ],
        [
          "+7 m/s",
          "Bonus fly speed"
        ],
        [
          "1.3 s",
          "Summon duration"
        ]
      ]
    },
    "cooldown": 32
  },
  {
    "id": 3919289022,
    "name": "Mercurial Magnum",
    "category": "Spirit",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "The selected ability reloads ammo and empowers your shots with spirit damage until your next reload.",
    "upgrade": "Quicksilver Reload",
    "stats": [
      [
        "60",
        "Damage"
      ],
      [
        "+22%",
        "Fire rate"
      ],
      [
        "+20%",
        "Base bullet damage"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+20%",
          "Max ammo"
        ],
        [
          "+7",
          "Spirit power"
        ]
      ],
      "passive": [
        [
          "+20%",
          "Base bullet damage"
        ],
        [
          "60",
          "Damage"
        ],
        [
          "+22%",
          "Fire rate"
        ],
        [
          "100%",
          "Bullets reloaded"
        ],
        [
          "14 s",
          "Charge-up time"
        ]
      ]
    },
    "cooldown": 15
  },
  {
    "id": 3577481646,
    "name": "Mystic Reverb",
    "category": "Spirit",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "A selected ability gains lifesteal and slows on hit. Part of its damage echoes around the target after a delay.",
    "upgrade": "",
    "stats": [
      [
        "50%",
        "Damage"
      ],
      [
        "+22%",
        "Imbued lifesteal"
      ],
      [
        "-32%",
        "Enemy speed"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+8%",
          "Spirit lifesteal"
        ]
      ],
      "passive": [
        [
          "50%",
          "Damage"
        ],
        [
          "+22%",
          "Imbued lifesteal"
        ],
        [
          "-32%",
          "Enemy move speed"
        ],
        [
          "16 m",
          "Radius"
        ],
        [
          "3 s",
          "Delay duration"
        ]
      ]
    },
    "cooldown": 6.25
  },
  {
    "id": 677738769,
    "name": "Refresher",
    "category": "Spirit",
    "active": true,
    "cost": 6400,
    "tier": 4,
    "effect": "Reset your ability cooldowns and refill all charges.",
    "upgrade": "",
    "stats": [
      [
        "300 s",
        "Cooldown"
      ]
    ],
    "groups": {
      "active": [
        [
          "300 s",
          "Cooldown"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 2417568017,
    "name": "Scourge",
    "category": "Spirit",
    "active": true,
    "cost": 6400,
    "tier": 4,
    "effect": "Protect yourself or an ally with extra spirit and debuff resistance. The aura damages nearby enemies based on their maximum health.",
    "upgrade": "",
    "stats": [
      [
        "+40%",
        "Spirit resist"
      ],
      [
        "+20%",
        "Debuff resist"
      ],
      [
        "10 m",
        "Radius"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+100",
          "Bonus health"
        ]
      ],
      "active": [
        [
          "2.3%",
          "Max health per second"
        ],
        [
          "+40%",
          "Spirit resist"
        ],
        [
          "+20%",
          "Debuff resist"
        ],
        [
          "10 s",
          "Duration"
        ],
        [
          "35 m",
          "Cast range"
        ],
        [
          "10 m",
          "Radius"
        ]
      ]
    },
    "cooldown": 35
  },
  {
    "id": 343572757,
    "name": "Spirit Burn",
    "category": "Spirit",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Enough spirit damage triggers an explosion and a burn that reduces healing. Each enemy has a separate cooldown.",
    "upgrade": "",
    "stats": [
      [
        "24",
        "Damage per second"
      ],
      [
        "500",
        "Damage threshold"
      ],
      [
        "50",
        "Explosion damage"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+6%",
          "Ability range"
        ]
      ],
      "passive": [
        [
          "500",
          "Damage threshold"
        ],
        [
          "50",
          "Explosion damage"
        ],
        [
          "24",
          "Damage per second"
        ],
        [
          "20 s",
          "Immunity duration"
        ],
        [
          "7 s",
          "Debuff duration"
        ],
        [
          "-70%",
          "Enemy healing received"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 915014646,
    "name": "Transcendent Cooldown",
    "category": "Spirit",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Your abilities and active items recharge faster, so you can use them more often in a fight.",
    "upgrade": "Superior Cooldown",
    "stats": [
      [
        "+25%",
        "Ability CDR"
      ],
      [
        "+25%",
        "Item CDR"
      ],
      [
        "+4",
        "Out-of-fight regen"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+4",
          "Out of combat regen"
        ]
      ],
      "passive": [
        [
          "+25%",
          "Ability cooldown reduction"
        ],
        [
          "+25%",
          "Item cooldown reduction"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1152158042,
    "name": "Vortex Web",
    "category": "Spirit",
    "active": true,
    "cost": 6400,
    "tier": 4,
    "effect": "Pull enemies together and slow them with Slowing Hex.",
    "upgrade": "Slowing Hex",
    "stats": [
      [
        "12 m",
        "Capture radius"
      ],
      [
        "-28%",
        "Enemy speed"
      ],
      [
        "4 s",
        "Duration"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+8%",
          "Ability range"
        ],
        [
          "+0.75 m/s",
          "Sprint speed"
        ]
      ],
      "active": [
        [
          "12 m",
          "Capture radius"
        ],
        [
          "-28%",
          "Enemy move speed"
        ],
        [
          "4 s",
          "Duration"
        ],
        [
          "0.5 s",
          "Tether duration"
        ],
        [
          "-36%",
          "Enemy dash distance"
        ]
      ]
    },
    "cooldown": 42
  },
  {
    "id": 3633614685,
    "name": "Extra Health",
    "category": "Vitality",
    "active": false,
    "cost": 800,
    "tier": 1,
    "effect": "Increases maximum health.",
    "upgrade": "",
    "stats": [
      [
        "+210",
        "Bonus health"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+210",
          "Bonus health"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 2829638276,
    "name": "Extra Regen",
    "category": "Vitality",
    "active": false,
    "cost": 800,
    "tier": 1,
    "effect": "Restores health over time, with additional recovery outside combat.",
    "upgrade": "",
    "stats": [
      [
        "+2.5",
        "Health regen"
      ],
      [
        "+1.5",
        "Out-of-fight regen"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+2.5",
          "Health regen"
        ],
        [
          "+1.5",
          "Out of combat regen"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 4139877411,
    "name": "Extra Stamina",
    "category": "Vitality",
    "active": false,
    "cost": 800,
    "tier": 1,
    "effect": "Adds stamina and improves stamina recovery.",
    "upgrade": "",
    "stats": [
      [
        "+1",
        "Stamina"
      ],
      [
        "+12%",
        "Stamina recovery"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+1",
          "Stamina"
        ],
        [
          "+12%",
          "Stamina recovery"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1672893796,
    "name": "Grit",
    "category": "Vitality",
    "active": true,
    "cost": 800,
    "tier": 1,
    "effect": "Gain a temporary barrier that absorbs damage.",
    "upgrade": "",
    "stats": [
      [
        "200",
        "Barrier"
      ],
      [
        "4 s",
        "Barrier duration"
      ],
      [
        "+1",
        "Out-of-fight regen"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+1",
          "Out of combat regen"
        ]
      ],
      "active": [
        [
          "200",
          "Barrier"
        ],
        [
          "4 s",
          "Barrier duration"
        ]
      ]
    },
    "cooldown": 60
  },
  {
    "id": 1710079648,
    "name": "Healing Rite",
    "category": "Vitality",
    "active": true,
    "cost": 800,
    "tier": 1,
    "effect": "Give yourself or an ally regeneration and sprint speed. Enemy hero or objective damage breaks the effect.",
    "upgrade": "",
    "stats": [
      [
        "300",
        "Total HP regen"
      ],
      [
        "+2 m/s",
        "Sprint speed"
      ],
      [
        "20 s",
        "Regen duration"
      ]
    ],
    "groups": {
      "active": [
        [
          "300",
          "Total HP regen"
        ],
        [
          "+2 m/s",
          "Sprint speed"
        ],
        [
          "20 s",
          "Regen duration"
        ],
        [
          "30 m",
          "Cast range"
        ]
      ]
    },
    "cooldown": 70
  },
  {
    "id": 1437614329,
    "name": "Melee Lifesteal",
    "category": "Vitality",
    "active": false,
    "cost": 800,
    "tier": 1,
    "effect": "Your next melee hit heals you. Hitting a non-hero heals less.",
    "upgrade": "",
    "stats": [
      [
        "+12%",
        "Melee damage"
      ],
      [
        "100",
        "Melee heal"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+12%",
          "Melee damage"
        ]
      ],
      "passive": [
        [
          "100",
          "Heal on melee hit"
        ]
      ]
    },
    "cooldown": 8
  },
  {
    "id": 4204808176,
    "name": "Rebuttal",
    "category": "Vitality",
    "active": false,
    "cost": 800,
    "tier": 1,
    "effect": "A successful parry against a hero heals you, reflects damage and briefly boosts your damage.",
    "upgrade": "",
    "stats": [
      [
        "+30%",
        "Bonus damage"
      ],
      [
        "100%",
        "Parried to HP"
      ],
      [
        "+75",
        "Bonus health"
      ]
    ],
    "groups": {
      "innate": [
        [
          "-1.25 s",
          "Parry cooldown"
        ],
        [
          "+18%",
          "Melee resist"
        ],
        [
          "+75",
          "Bonus health"
        ]
      ],
      "passive": [
        [
          "+30%",
          "Bonus damage"
        ],
        [
          "100%",
          "Damage parried as heal"
        ],
        [
          "6 s",
          "Buff duration"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 3399065363,
    "name": "Sprint Boots",
    "category": "Vitality",
    "active": false,
    "cost": 800,
    "tier": 1,
    "effect": "Sprint faster and recover health outside combat.",
    "upgrade": "",
    "stats": [
      [
        "+2 m/s",
        "Sprint speed"
      ],
      [
        "+2",
        "Out-of-fight regen"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+2 m/s",
          "Sprint speed"
        ],
        [
          "+2",
          "Out of combat regen"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1235347618,
    "name": "Battle Vest",
    "category": "Vitality",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Above 65% health, gain extra weapon damage and fire rate.",
    "upgrade": "",
    "stats": [
      [
        "+22%",
        "Weapon damage"
      ],
      [
        "+7%",
        "Fire rate"
      ],
      [
        "+18%",
        "Bullet resist"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+18%",
          "Bullet resist"
        ],
        [
          "+3",
          "Out of combat regen"
        ]
      ],
      "passive": [
        [
          "+22%",
          "Weapon damage"
        ],
        [
          "+7%",
          "Fire rate"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 499683006,
    "name": "Bullet Lifesteal",
    "category": "Vitality",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Recover health from the bullet damage you deal.",
    "upgrade": "",
    "stats": [
      [
        "+15%",
        "Bullet lifesteal"
      ],
      [
        "+90",
        "Bonus health"
      ],
      [
        "+10%",
        "Weapon damage"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+15%",
          "Bullet lifesteal"
        ],
        [
          "+90",
          "Bonus health"
        ],
        [
          "+10%",
          "Weapon damage"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1047818222,
    "name": "Debuff Reducer",
    "category": "Vitality",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Shortens negative effects applied to you.",
    "upgrade": "",
    "stats": [
      [
        "+90",
        "Bonus health"
      ],
      [
        "+25%",
        "Debuff resist"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+90",
          "Bonus health"
        ]
      ],
      "passive": [
        [
          "+25%",
          "Debuff resist"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 3970837787,
    "name": "Enchanter's Emblem",
    "category": "Vitality",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Above 65% health, gain spirit power and faster cooldowns.",
    "upgrade": "",
    "stats": [
      [
        "+15",
        "Spirit power"
      ],
      [
        "+18%",
        "Spirit resist"
      ],
      [
        "+5%",
        "Ability CDR"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+18%",
          "Spirit resist"
        ],
        [
          "+2",
          "Out of combat regen"
        ]
      ],
      "passive": [
        [
          "+15",
          "Spirit power"
        ],
        [
          "+5%",
          "Ability cooldown reduction"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 2447176615,
    "name": "Enduring Speed",
    "category": "Vitality",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Move faster and reduce the impact of enemy slows.",
    "upgrade": "Sprint Boots",
    "stats": [
      [
        "+25%",
        "Slow resist"
      ],
      [
        "+2 m/s",
        "Move speed"
      ],
      [
        "+2",
        "Out-of-fight regen"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+2 m/s",
          "Move speed"
        ],
        [
          "+2",
          "Out of combat regen"
        ]
      ],
      "passive": [
        [
          "+25%",
          "Slow resist"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 857669956,
    "name": "Guardian Ward",
    "category": "Vitality",
    "active": true,
    "cost": 1600,
    "tier": 2,
    "effect": "Give yourself or an ally a barrier and a speed boost. Casting on an ally halves the cooldown.",
    "upgrade": "Grit",
    "stats": [
      [
        "+8%",
        "Ability range"
      ],
      [
        "250",
        "Barrier"
      ],
      [
        "+2.75 m/s",
        "Move speed"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+8%",
          "Ability range"
        ],
        [
          "+1.5",
          "Out of combat regen"
        ]
      ],
      "active": [
        [
          "250",
          "Barrier"
        ],
        [
          "+2.75 m/s",
          "Move speed"
        ],
        [
          "6 s",
          "Buff duration"
        ],
        [
          "40 m",
          "Cast range"
        ]
      ]
    },
    "cooldown": 60
  },
  {
    "id": 2603935618,
    "name": "Healbane",
    "category": "Vitality",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Spirit damage cuts enemy healing. If an affected hero dies, you regain health.",
    "upgrade": "",
    "stats": [
      [
        "+7",
        "Spirit power"
      ],
      [
        "-35%",
        "Enemy healing"
      ],
      [
        "170",
        "Heal on hero kill"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+7",
          "Spirit power"
        ]
      ],
      "passive": [
        [
          "-35%",
          "Enemy healing received"
        ],
        [
          "170",
          "Heal on hero kill"
        ],
        [
          "8 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 2566692615,
    "name": "Healing Booster",
    "category": "Vitality",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Makes your healing more effective.",
    "upgrade": "",
    "stats": [
      [
        "+20%",
        "Outgoing healing"
      ],
      [
        "+2",
        "Out-of-fight regen"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+2",
          "Out of combat regen"
        ]
      ],
      "passive": [
        [
          "+20%",
          "Outgoing healing"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1644605047,
    "name": "Reactive Barrier",
    "category": "Vitality",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Gain a barrier when enemies disable you with effects such as a stun, root or silence.",
    "upgrade": "Grit",
    "stats": [
      [
        "325",
        "Barrier"
      ],
      [
        "10 s",
        "Duration"
      ],
      [
        "+1",
        "Out-of-fight regen"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+1",
          "Out of combat regen"
        ]
      ],
      "passive": [
        [
          "325",
          "Barrier"
        ],
        [
          "10 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 55
  },
  {
    "id": 2059712766,
    "name": "Restorative Locket",
    "category": "Vitality",
    "active": true,
    "cost": 1600,
    "tier": 2,
    "effect": "Nearby enemy casts build charges. Spend them to restore health and stamina.",
    "upgrade": "",
    "stats": [
      [
        "16",
        "Heal per stack"
      ],
      [
        "+8%",
        "Spirit resist"
      ],
      [
        "25",
        "Max stacks"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+8%",
          "Spirit resist"
        ]
      ],
      "active": [
        [
          "16",
          "Heal per stack"
        ],
        [
          "25",
          "Max stacks"
        ],
        [
          "3",
          "Max stamina restore"
        ]
      ]
    },
    "cooldown": 20
  },
  {
    "id": 3361075077,
    "name": "Return Fire",
    "category": "Vitality",
    "active": true,
    "cost": 1600,
    "tier": 2,
    "effect": "While active, automatically return a shot when an enemy damages you.",
    "upgrade": "",
    "stats": [
      [
        "65%",
        "Bullet return"
      ],
      [
        "25%",
        "Spirit return"
      ],
      [
        "+10%",
        "Bullet resist"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+10%",
          "Bullet resist"
        ]
      ],
      "active": [
        [
          "65%",
          "Bullet damage returned"
        ],
        [
          "25%",
          "Spirit damage returned"
        ],
        [
          "6.5 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 23
  },
  {
    "id": 876563814,
    "name": "Spirit Lifesteal",
    "category": "Vitality",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Recover health from the spirit damage you deal.",
    "upgrade": "",
    "stats": [
      [
        "+15%",
        "Spirit lifesteal"
      ],
      [
        "+90",
        "Bonus health"
      ],
      [
        "+8",
        "Spirit power"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+15%",
          "Spirit lifesteal"
        ],
        [
          "+90",
          "Bonus health"
        ],
        [
          "+8",
          "Spirit power"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 112198670,
    "name": "Spirit Shielding",
    "category": "Vitality",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "A burst of enemy spirit damage triggers a protective barrier.",
    "upgrade": "Grit",
    "stats": [
      [
        "+15%",
        "Spirit resist"
      ],
      [
        "300",
        "Barrier"
      ],
      [
        "225",
        "Damage threshold"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+2.5",
          "Out of combat regen"
        ]
      ],
      "passive": [
        [
          "300",
          "Barrier"
        ],
        [
          "+15%",
          "Spirit resist"
        ],
        [
          "225",
          "Damage threshold"
        ],
        [
          "3.5 s",
          "Time frame"
        ],
        [
          "8 s",
          "Barrier duration"
        ]
      ]
    },
    "cooldown": 45
  },
  {
    "id": 3074274290,
    "name": "Trophy Collector",
    "category": "Vitality",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "Kills and assists permanently build up sprint speed, ability range and passive souls.",
    "upgrade": "Sprint Boots",
    "stats": [
      [
        "+0.15 m/s",
        "Sprint speed per stack"
      ],
      [
        "+0.75%",
        "Ability range per stack"
      ],
      [
        "16",
        "Souls per minute per stack"
      ]
    ],
    "groups": {
      "innate": [
        [
          "-15%",
          "Weapon damage vs. NPCs"
        ],
        [
          "+2 m/s",
          "Sprint speed"
        ],
        [
          "+2",
          "Out of combat regen"
        ]
      ],
      "passive": [
        [
          "+0.15 m/s",
          "Sprint speed per stack"
        ],
        [
          "+0.75%",
          "Ability range per stack"
        ],
        [
          "16",
          "Souls per minute per stack"
        ],
        [
          "16",
          "Max stacks"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 805079544,
    "name": "Weapon Shielding",
    "category": "Vitality",
    "active": false,
    "cost": 1600,
    "tier": 2,
    "effect": "A burst of enemy weapon damage triggers a protective barrier.",
    "upgrade": "Grit",
    "stats": [
      [
        "+18%",
        "Bullet resist"
      ],
      [
        "300",
        "Barrier"
      ],
      [
        "250",
        "Damage threshold"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+2.5",
          "Out of combat regen"
        ]
      ],
      "passive": [
        [
          "300",
          "Barrier"
        ],
        [
          "+18%",
          "Bullet resist"
        ],
        [
          "250",
          "Damage threshold"
        ],
        [
          "4 s",
          "Time frame"
        ],
        [
          "8 s",
          "Barrier duration"
        ]
      ]
    },
    "cooldown": 35
  },
  {
    "id": 3140772621,
    "name": "Bullet Resilience",
    "category": "Vitality",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Gain bullet resistance, with extra protection below half health.",
    "upgrade": "",
    "stats": [
      [
        "+35%",
        "Bullet resist"
      ],
      [
        "+15%",
        "Extra bullet resist"
      ],
      [
        "50%",
        "HP threshold"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+35%",
          "Bullet resist"
        ],
        [
          "+5",
          "Out of combat regen"
        ]
      ],
      "passive": [
        [
          "50%",
          "Health threshold"
        ],
        [
          "+15%",
          "Extra bullet resist at low health"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1414025773,
    "name": "Counterspell",
    "category": "Vitality",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Parry enemy abilities and items. A successful spell parry restores health and grants movement speed and spirit power.",
    "upgrade": "",
    "stats": [
      [
        "+20",
        "Spirit power"
      ],
      [
        "150",
        "Healing"
      ],
      [
        "+1.75 m/s",
        "Move speed"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+50",
          "Bonus health"
        ],
        [
          "+5",
          "Spirit power"
        ]
      ],
      "passive": [
        [
          "150",
          "Healing"
        ],
        [
          "+20",
          "Spirit power"
        ],
        [
          "+1.75 m/s",
          "Move speed"
        ],
        [
          "6 s",
          "Buff duration"
        ],
        [
          "0.8 s",
          "Spell parry duration"
        ]
      ]
    },
    "cooldown": 23
  },
  {
    "id": 3731635960,
    "name": "Dispel Magic",
    "category": "Vitality",
    "active": true,
    "cost": 3200,
    "tier": 3,
    "effect": "Remove non-ultimate debuffs. Cleansing an effect heals you and speeds you up.",
    "upgrade": "",
    "stats": [
      [
        "+10%",
        "Spirit resist"
      ],
      [
        "250",
        "Heal amount"
      ],
      [
        "+2 m/s",
        "Move speed"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+10%",
          "Spirit resist"
        ]
      ],
      "active": [
        [
          "250",
          "Heal amount"
        ],
        [
          "+2 m/s",
          "Move speed"
        ],
        [
          "3 s",
          "Buff duration"
        ]
      ]
    },
    "cooldown": 52
  },
  {
    "id": 3585132399,
    "name": "Fortitude",
    "category": "Vitality",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Avoid damage for a while to regenerate health. Above 75% health you also move faster.",
    "upgrade": "Extra Health",
    "stats": [
      [
        "+375",
        "Bonus health"
      ],
      [
        "+10 s",
        "Regen delay"
      ],
      [
        "+2.25%",
        "Max health regen"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+375",
          "Bonus health"
        ]
      ],
      "passive": [
        [
          "+10 s",
          "Restore delay"
        ],
        [
          "+2.25%",
          "Max health regen"
        ],
        [
          "+1.5 m/s",
          "Move speed"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1409190604,
    "name": "Fury Trance",
    "category": "Vitality",
    "active": true,
    "cost": 3200,
    "tier": 3,
    "effect": "Trade ability and stamina use for fire rate, spirit resistance and movement speed.",
    "upgrade": "Bullet Lifesteal",
    "stats": [
      [
        "+32%",
        "Fire rate"
      ],
      [
        "+40%",
        "Spirit resist"
      ],
      [
        "+1.5 m/s",
        "Move speed"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+15%",
          "Bullet lifesteal"
        ],
        [
          "+100",
          "Bonus health"
        ],
        [
          "+10%",
          "Weapon damage"
        ]
      ],
      "active": [
        [
          "+32%",
          "Fire rate"
        ],
        [
          "+1.5 m/s",
          "Move speed"
        ],
        [
          "+40%",
          "Spirit resist"
        ],
        [
          "6.5 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 18
  },
  {
    "id": 2956256701,
    "name": "Healing Nova",
    "category": "Vitality",
    "active": true,
    "cost": 3200,
    "tier": 3,
    "effect": "Restore health to yourself and nearby allies.",
    "upgrade": "Healing Rite",
    "stats": [
      [
        "325",
        "Total HP regen"
      ],
      [
        "+8",
        "Spirit power"
      ],
      [
        "+5%",
        "Ability range"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+5%",
          "Ability range"
        ],
        [
          "+8",
          "Spirit power"
        ]
      ],
      "active": [
        [
          "325",
          "Total HP regen"
        ],
        [
          "2 s",
          "Regen duration"
        ],
        [
          "18 m",
          "Radius"
        ]
      ]
    },
    "cooldown": 60
  },
  {
    "id": 1252627263,
    "name": "Lifestrike",
    "category": "Vitality",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Melee hits slow the target and heal you for a flat amount plus a share of damage dealt. Light hits take longer to recharge.",
    "upgrade": "Melee Lifesteal",
    "stats": [
      [
        "120",
        "Melee heal"
      ],
      [
        "35%",
        "Hit damage healed"
      ],
      [
        "-48%",
        "Enemy speed"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+16%",
          "Melee damage"
        ],
        [
          "+125",
          "Bonus health"
        ]
      ],
      "passive": [
        [
          "-48%",
          "Enemy move speed"
        ],
        [
          "120",
          "Heal on melee hit"
        ],
        [
          "35%",
          "Melee damage healed"
        ],
        [
          "2.5 s",
          "Slow duration"
        ]
      ]
    },
    "cooldown": 4
  },
  {
    "id": 600033864,
    "name": "Majestic Leap",
    "category": "Vitality",
    "active": true,
    "cost": 3200,
    "tier": 3,
    "effect": "Launch into the air with a barrier. Activate again to descend faster.",
    "upgrade": "",
    "stats": [
      [
        "200",
        "Barrier"
      ],
      [
        "5 s",
        "Interrupt cooldown"
      ],
      [
        "8 s",
        "Barrier duration"
      ]
    ],
    "groups": {
      "active": [
        [
          "200",
          "Barrier"
        ],
        [
          "5 s",
          "Interrupt cooldown"
        ],
        [
          "8 s",
          "Barrier duration"
        ],
        [
          "+50%",
          "Air control"
        ]
      ]
    },
    "cooldown": 45
  },
  {
    "id": 1378931225,
    "name": "Metal Skin",
    "category": "Vitality",
    "active": true,
    "cost": 3200,
    "tier": 3,
    "effect": "Temporarily prevents bullet damage.",
    "upgrade": "",
    "stats": [
      [
        "+12%",
        "Bullet resist"
      ],
      [
        "5 s",
        "Duration"
      ],
      [
        "-1.5 m/s",
        "Speed penalty"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+12%",
          "Bullet resist"
        ]
      ],
      "active": [
        [
          "-1.5 m/s",
          "Active movespeed penalty"
        ],
        [
          "+20%",
          "Gravity scale"
        ],
        [
          "-20%",
          "Dash distance"
        ],
        [
          "5 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 24
  },
  {
    "id": 1804594021,
    "name": "Rescue Beam",
    "category": "Vitality",
    "active": true,
    "cost": 3200,
    "tier": 3,
    "effect": "Heal yourself and an ally. You can pull them towards you once while healing.",
    "upgrade": "Healing Rite",
    "stats": [
      [
        "20%",
        "Heal amount"
      ],
      [
        "+6%",
        "Ability range"
      ],
      [
        "2.5 s",
        "Channel duration"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+0.75 m/s",
          "Sprint speed"
        ],
        [
          "+6%",
          "Ability range"
        ]
      ],
      "active": [
        [
          "20%",
          "Heal amount"
        ],
        [
          "2.5 s",
          "Channel duration"
        ],
        [
          "35 m",
          "Cast range"
        ]
      ]
    },
    "cooldown": 60
  },
  {
    "id": 2163598980,
    "name": "Spirit Resilience",
    "category": "Vitality",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Gain spirit resistance, with extra protection below half health.",
    "upgrade": "",
    "stats": [
      [
        "+30%",
        "Spirit resist"
      ],
      [
        "+15%",
        "Extra spirit resist"
      ],
      [
        "50%",
        "HP threshold"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+30%",
          "Spirit resist"
        ],
        [
          "+3",
          "Out of combat regen"
        ]
      ],
      "passive": [
        [
          "50%",
          "Health threshold"
        ],
        [
          "+15%",
          "Extra spirit resist at low health"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 334300056,
    "name": "Stamina Mastery",
    "category": "Vitality",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Gain stamina and another midair jump or dash before you land.",
    "upgrade": "Extra Stamina",
    "stats": [
      [
        "+2",
        "Stamina"
      ],
      [
        "+18%",
        "Stamina recovery"
      ],
      [
        "+23%",
        "Air jump / dash"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+2",
          "Stamina"
        ],
        [
          "+18%",
          "Stamina recovery"
        ],
        [
          "+23%",
          "Air jump/dash distance"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 865958998,
    "name": "Veil Walker",
    "category": "Vitality",
    "active": false,
    "cost": 3200,
    "tier": 3,
    "effect": "Passing through a cosmic veil heals you and briefly grants stealth and speed.",
    "upgrade": "",
    "stats": [
      [
        "3.5 m/s",
        "Invis move speed"
      ],
      [
        "85",
        "Heal"
      ],
      [
        "+125",
        "Bonus health"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+125",
          "Bonus health"
        ],
        [
          "+6",
          "Spirit power"
        ]
      ],
      "passive": [
        [
          "3.5 m/s",
          "Invis move speed"
        ],
        [
          "85",
          "Heal"
        ],
        [
          "8 s",
          "Invisibility duration"
        ]
      ]
    },
    "cooldown": 15
  },
  {
    "id": 3270001687,
    "name": "Warp Stone",
    "category": "Vitality",
    "active": true,
    "cost": 3200,
    "tier": 3,
    "effect": "Teleport forward and gain bullet resistance.",
    "upgrade": "",
    "stats": [
      [
        "+30%",
        "Bullet resist"
      ],
      [
        "11 m",
        "Teleport range"
      ],
      [
        "6 s",
        "Buff duration"
      ]
    ],
    "groups": {
      "active": [
        [
          "11 m",
          "Teleport range"
        ],
        [
          "+30%",
          "Bullet resist"
        ],
        [
          "6 s",
          "Buff duration"
        ]
      ]
    },
    "cooldown": 16
  },
  {
    "id": 3361811174,
    "name": "Cheat Death",
    "category": "Vitality",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Survive an otherwise lethal hit for a short time. Your damage and healing are reduced during that window.",
    "upgrade": "",
    "stats": [
      [
        "4.5 s",
        "Death immunity"
      ],
      [
        "+200",
        "Bonus health"
      ],
      [
        "+15%",
        "Bullet resist"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+200",
          "Bonus health"
        ],
        [
          "+15%",
          "Bullet resist"
        ]
      ],
      "passive": [
        [
          "4.5 s",
          "Death immunity duration"
        ],
        [
          "-60%",
          "Your damage dealt"
        ],
        [
          "-60%",
          "Incoming healing"
        ]
      ]
    },
    "cooldown": 105
  },
  {
    "id": 2407781327,
    "name": "Colossus",
    "category": "Vitality",
    "active": true,
    "cost": 6400,
    "tier": 4,
    "effect": "Grow larger, gain bullet and spirit resistance, and hit harder in melee. Nearby enemies move and dash more slowly.",
    "upgrade": "Extra Health",
    "stats": [
      [
        "+35%",
        "Bullet resist"
      ],
      [
        "+35%",
        "Spirit resist"
      ],
      [
        "+30%",
        "Melee damage"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+25%",
          "Base health"
        ],
        [
          "+15%",
          "Weapon damage"
        ]
      ],
      "active": [
        [
          "+35%",
          "Bullet resist"
        ],
        [
          "+35%",
          "Spirit resist"
        ],
        [
          "+30%",
          "Melee damage"
        ],
        [
          "-24%",
          "Enemy move speed"
        ],
        [
          "14 m",
          "Radius"
        ],
        [
          "7 s",
          "Duration"
        ],
        [
          "+20%",
          "Model scale"
        ]
      ]
    },
    "cooldown": 37
  },
  {
    "id": 1662311306,
    "name": "Divine Barrier",
    "category": "Vitality",
    "active": true,
    "cost": 6400,
    "tier": 4,
    "effect": "Clear non-stun debuffs and grant a barrier and speed. Casting on an ally halves the cooldown.",
    "upgrade": "Guardian Ward",
    "stats": [
      [
        "600",
        "Barrier"
      ],
      [
        "+2.75 m/s",
        "Move speed"
      ],
      [
        "+10%",
        "Ability range"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+10%",
          "Ability range"
        ],
        [
          "+1.5",
          "Out of combat regen"
        ]
      ],
      "active": [
        [
          "600",
          "Barrier"
        ],
        [
          "+2.75 m/s",
          "Move speed"
        ],
        [
          "6 s",
          "Buff duration"
        ],
        [
          "40 m",
          "Cast range"
        ]
      ]
    },
    "cooldown": 55
  },
  {
    "id": 2820116164,
    "name": "Diviner's Kevlar",
    "category": "Vitality",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Casting your ultimate grants a barrier and temporary spirit power.",
    "upgrade": "",
    "stats": [
      [
        "+40",
        "Spirit power"
      ],
      [
        "1000",
        "Barrier"
      ],
      [
        "20 s",
        "Buff duration"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+15%",
          "Ability duration"
        ],
        [
          "+10%",
          "Ultimate cooldown reduction"
        ]
      ],
      "passive": [
        [
          "1000",
          "Barrier"
        ],
        [
          "+40",
          "Spirit power"
        ],
        [
          "20 s",
          "Buff duration"
        ]
      ]
    },
    "cooldown": 40
  },
  {
    "id": 1427630806,
    "name": "Healing Tempo",
    "category": "Vitality",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Healing someone boosts their fire rate and movement speed. Natural regeneration and passive lifesteal do not trigger it.",
    "upgrade": "Healing Booster",
    "stats": [
      [
        "+35%",
        "Fire rate"
      ],
      [
        "+1.25 m/s",
        "Move speed"
      ],
      [
        "+25%",
        "Outgoing healing"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+25%",
          "Outgoing healing"
        ],
        [
          "+10%",
          "Spirit resist"
        ],
        [
          "+6",
          "Health regen"
        ],
        [
          "+4",
          "Out of combat regen"
        ]
      ],
      "passive": [
        [
          "+35%",
          "Fire rate"
        ],
        [
          "+1.25 m/s",
          "Move speed"
        ],
        [
          "7 s",
          "Buff duration"
        ]
      ]
    },
    "cooldown": 1
  },
  {
    "id": 951866250,
    "name": "Indomitable",
    "category": "Vitality",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Automatically clear the next qualifying disable, gain a barrier and reduce ability cooldowns.",
    "upgrade": "Reactive Barrier",
    "stats": [
      [
        "+10%",
        "Bullet resist"
      ],
      [
        "+10%",
        "Spirit resist"
      ],
      [
        "325",
        "Barrier"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+10%",
          "Bullet resist"
        ],
        [
          "+10%",
          "Spirit resist"
        ],
        [
          "+2",
          "Out of combat regen"
        ]
      ],
      "passive": [
        [
          "325",
          "Barrier"
        ],
        [
          "10 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 55
  },
  {
    "id": 1797283378,
    "name": "Infuser",
    "category": "Vitality",
    "active": true,
    "cost": 6400,
    "tier": 4,
    "effect": "Temporarily increase spirit power and recover more health from spirit damage.",
    "upgrade": "Spirit Lifesteal",
    "stats": [
      [
        "+30",
        "Spirit power"
      ],
      [
        "+75%",
        "Spirit lifesteal"
      ],
      [
        "+10%",
        "Spirit resist"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+15%",
          "Spirit lifesteal"
        ],
        [
          "+10%",
          "Spirit resist"
        ],
        [
          "+100",
          "Bonus health"
        ],
        [
          "+8",
          "Spirit power"
        ]
      ],
      "active": [
        [
          "+75%",
          "Spirit lifesteal"
        ],
        [
          "+30",
          "Spirit power"
        ],
        [
          "7 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 30
  },
  {
    "id": 2037039379,
    "name": "Inhibitor",
    "category": "Vitality",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Repeated hits reduce the target’s damage output and the healing they receive.",
    "upgrade": "",
    "stats": [
      [
        "-30%",
        "Enemy damage dealt"
      ],
      [
        "-40%",
        "Enemy healing"
      ],
      [
        "+10%",
        "Weapon damage"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+10%",
          "Weapon damage"
        ],
        [
          "+150",
          "Bonus health"
        ]
      ],
      "passive": [
        [
          "-30%",
          "Enemy damage dealt"
        ],
        [
          "-40%",
          "Enemy healing received"
        ],
        [
          "5 s",
          "Debuff duration"
        ],
        [
          "0.77%",
          "Buildup per shot"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1250307611,
    "name": "Juggernaut",
    "category": "Vitality",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Enemies who shoot you fire more slowly. You also shrug off slows and take less melee damage.",
    "upgrade": "Enduring Speed",
    "stats": [
      [
        "-40%",
        "Enemy fire rate"
      ],
      [
        "4 s",
        "Slow duration"
      ],
      [
        "+50%",
        "Slow resist"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+50%",
          "Slow resist"
        ],
        [
          "+2.5 m/s",
          "Move speed"
        ],
        [
          "+25%",
          "Melee resist"
        ],
        [
          "+15",
          "Health regen"
        ]
      ],
      "passive": [
        [
          "-40%",
          "Enemy fire rate"
        ],
        [
          "4 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 865846625,
    "name": "Leech",
    "category": "Vitality",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Heal from both bullet and spirit damage while gaining bonus health and damage stats.",
    "upgrade": "Bullet Lifesteal + Spirit Lifesteal",
    "stats": [
      [
        "+30%",
        "Bullet lifesteal"
      ],
      [
        "+30%",
        "Spirit lifesteal"
      ],
      [
        "+180",
        "Bonus health"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+30%",
          "Spirit lifesteal"
        ],
        [
          "+30%",
          "Bullet lifesteal"
        ],
        [
          "+180",
          "Bonus health"
        ],
        [
          "+12%",
          "Weapon damage"
        ],
        [
          "+12",
          "Spirit power"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1371725689,
    "name": "Phantom Strike",
    "category": "Vitality",
    "active": true,
    "cost": 6400,
    "tier": 4,
    "effect": "Teleport to an enemy, pull them to the ground, then damage, slow and disarm them.",
    "upgrade": "",
    "stats": [
      [
        "-40%",
        "Enemy speed"
      ],
      [
        "75",
        "Impact damage"
      ],
      [
        "+15%",
        "Weapon damage"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+15%",
          "Weapon damage"
        ],
        [
          "+8",
          "Spirit power"
        ]
      ],
      "active": [
        [
          "-40%",
          "Enemy move speed"
        ],
        [
          "75",
          "Impact damage"
        ],
        [
          "25 m",
          "Cast range"
        ],
        [
          "3 s",
          "Debuff duration"
        ]
      ]
    },
    "cooldown": 35
  },
  {
    "id": 3491236900,
    "name": "Plated Armor",
    "category": "Vitality",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Incoming shots can be deflected or lose their on-hit effects.",
    "upgrade": "",
    "stats": [
      [
        "30%",
        "Deflection"
      ],
      [
        "50%",
        "On-hit prevention"
      ],
      [
        "+130",
        "Bonus health"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+130",
          "Bonus health"
        ]
      ],
      "passive": [
        [
          "30%",
          "Deflection percent"
        ],
        [
          "50%",
          "On-hit prevention percent"
        ]
      ]
    },
    "cooldown": 1
  },
  {
    "id": 1282141666,
    "name": "Siphon Bullets",
    "category": "Vitality",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Hits temporarily steal maximum health. The target regains it when the effect wears off.",
    "upgrade": "",
    "stats": [
      [
        "2.5%",
        "Max HP steal"
      ],
      [
        "+15%",
        "Weapon damage"
      ],
      [
        "+10%",
        "Bullet resist"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+15%",
          "Weapon damage"
        ],
        [
          "+10%",
          "Bullet resist"
        ]
      ],
      "passive": [
        [
          "2.5%",
          "Max HP steal"
        ],
        [
          "17 s",
          "Steal duration"
        ],
        [
          "1.2 s",
          "Max frequency"
        ]
      ]
    },
    "cooldown": 0
  },
  {
    "id": 1955841979,
    "name": "Spellbreaker",
    "category": "Vitality",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Reduce the next large burst of spirit damage you take.",
    "upgrade": "Debuff Reducer",
    "stats": [
      [
        "+18%",
        "Spirit resist"
      ],
      [
        "65%",
        "Spirit reduction"
      ],
      [
        "+25%",
        "Debuff resist"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+18%",
          "Spirit resist"
        ],
        [
          "+25%",
          "Debuff resist"
        ],
        [
          "+90",
          "Bonus health"
        ]
      ],
      "passive": [
        [
          "65%",
          "Spirit damage reduction"
        ],
        [
          "175",
          "Damage threshold"
        ]
      ]
    },
    "cooldown": 9
  },
  {
    "id": 3357231760,
    "name": "Unstoppable",
    "category": "Vitality",
    "active": true,
    "cost": 6400,
    "tier": 4,
    "effect": "Temporarily suppress debuffs and block several disables. You cannot activate it while stunned or asleep.",
    "upgrade": "Debuff Reducer",
    "stats": [
      [
        "5.5 s",
        "Duration"
      ],
      [
        "+125",
        "Bonus health"
      ],
      [
        "+25%",
        "Debuff resist"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+25%",
          "Debuff resist"
        ],
        [
          "+125",
          "Bonus health"
        ]
      ],
      "active": [
        [
          "5.5 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 60
  },
  {
    "id": 1055679805,
    "name": "Vampiric Burst",
    "category": "Vitality",
    "active": true,
    "cost": 6400,
    "tier": 4,
    "effect": "Gain lifesteal, fire rate and extra ammo that can exceed normal magazine capacity.",
    "upgrade": "Bullet Lifesteal",
    "stats": [
      [
        "+34%",
        "Fire rate"
      ],
      [
        "+75%",
        "Bullet lifesteal"
      ],
      [
        "+10%",
        "Bullet resist"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+15%",
          "Bullet lifesteal"
        ],
        [
          "+10%",
          "Bullet resist"
        ],
        [
          "+100",
          "Bonus health"
        ],
        [
          "+10%",
          "Weapon damage"
        ]
      ],
      "active": [
        [
          "+75%",
          "Bullet lifesteal"
        ],
        [
          "+34%",
          "Fire rate"
        ],
        [
          "+75%",
          "Ammo"
        ],
        [
          "5 s",
          "Duration"
        ]
      ]
    },
    "cooldown": 30
  },
  {
    "id": 3028234315,
    "name": "Witchmail",
    "category": "Vitality",
    "active": false,
    "cost": 6400,
    "tier": 4,
    "effect": "Taking a heavy spirit hit shortens the cooldown of a random ability.",
    "upgrade": "",
    "stats": [
      [
        "4 s",
        "Cooldown per hit"
      ],
      [
        "+22%",
        "Spirit resist"
      ],
      [
        "+14",
        "Spirit power"
      ]
    ],
    "groups": {
      "innate": [
        [
          "+22%",
          "Spirit resist"
        ],
        [
          "+14",
          "Spirit power"
        ]
      ],
      "passive": [
        [
          "4 s",
          "Cooldown reduction per hit"
        ],
        [
          "75",
          "Damage threshold"
        ]
      ]
    },
    "cooldown": 1
  }
];
