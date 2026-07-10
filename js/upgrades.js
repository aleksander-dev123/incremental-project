class Upgrade {
    constructor(id, name, baseCost, level, description, unlocked) {
        this.id = id;
        this.name = name;
        this.baseCost = baseCost;
        this.level = 0;
        this.maxLevel = 0;
        this.description = "";
        this.unlocked = false;
        this.htmlUnlocked = false;
        this.eventClick = false;
    }

    cost(){
        return Math.round(this.baseCost * (1.30**this.level));
    }
    increaseLevel(){
        this.level++;
        if (this.level==this.maxLevel) {
            this.htmlUnlocked = false;
        }
    }
}

let goldNugget = new Upgrade("goldN", "Gold Nuggets", 1);
goldNugget.probability = 10;
goldNugget.maxLevel = 1;
goldNugget.description = "Get a gold nugget drop chance when you gather resources (click).";

let autoWood = new Upgrade("autoW", "Auto Wood", 5);
autoWood.toGain = 0;
autoWood.maxLevel = Number.POSITIVE_INFINITY;
autoWood.description = "Automates the wood resource gathering.";

let autoRock = new Upgrade("autoR", "Auto Rock", 10);
autoRock.toGain = 0;
autoRock.maxLevel = Number.POSITIVE_INFINITY;
autoRock.description = "Automates the rock resource gathering.";

let autoIron = new Upgrade("autoI", "Auto Iron", 15);
autoIron.toGain = 0;
autoIron.maxLevel = Number.POSITIVE_INFINITY;
autoIron.description = "Automates the iron ore resource gathering.";

let autoGold = new Upgrade("autoG", "Auto Gold", 20);
autoGold.toGain = 0;
autoGold.maxLevel = Number.POSITIVE_INFINITY;
autoGold.description = "Automates the gold ore resource gathering.";

let createCharcoal = new Upgrade("createC", "Unlock Charcoal", 5);
createCharcoal.maxLevel = 1;
createCharcoal.description = "Creates charcoal with wood to smelt faster.";

let upgradeGoldN = new Upgrade("upgradeG", "More gold nuggets", 20);
upgradeGoldN.maxLevel = 4;
upgradeGoldN.increaseChance = (goldNugget)=>{
    goldNugget.probability = goldNugget.probability * 1.7;
    if (goldNugget.probability>=70) {
        goldNugget.probability = 70;
    }
}
upgradeGoldN.description = "Get a better chance of dropping a gold nugget. (Max 70%)";

let autoFurnace = new Upgrade("autoF", "Auto Furnace", 15);
autoFurnace.maxLevel = 1;
autoFurnace.description = "Automates the furnaces process.";

let upgradeFurnace = new Upgrade("upgradeF", "Faster furnaces", 30);
upgradeFurnace.factor = 1.5;
upgradeFurnace.maxLevel = 3;
upgradeFurnace.description = "Enhances the efficiency of the furnaces.";

let addFurnaces = new Upgrade("addF", "Add more furnaces", 15);
addFurnaces.maxLevel = 2;
addFurnaces.description = "Let you get more furnaces (up to 3)";

let diamondSmelting = new Upgrade("diamondS", "Melt diamonds for gold", 20);
diamondSmelting.maxLevel = 1;
diamondSmelting.description = "Melt diamonds to obtain gold ingots.";


let upgradeDiamondMine = new Upgrade("upgradeD", "Get diamond fast", 100);
upgradeDiamondMine.maxLevel = 1;
upgradeDiamondMine.description = "Enhances your pickaxe to get diamond faster.";

let unlockInfinite = new Upgrade("unlockInfinite", "Reinforced diamond pickaxe", 1000);
unlockInfinite.maxLevel = Number.POSITIVE_INFINITY;
unlockInfinite.description = "Unlock infinite upgrades for the pickaxe.";

export const upgradesList = [
    goldNugget, 
    autoWood, 
    createCharcoal, 
    autoFurnace, 
    addFurnaces,
    autoRock, 
    upgradeGoldN, 
    autoIron, 
    upgradeFurnace,
    autoGold,   
    diamondSmelting,
    upgradeDiamondMine, 
    unlockInfinite
];