export let axe = {
    name: ["Wooden Axe","Stone Axe", "Iron Axe", "Gold Axe", "Diamond Axe"],
    id: "axe",
    level: 0,
    resourceName: ["Wood", "Rock", "Iron Ingot", "Gold Ingot", "Diamond"],
    firstCost: 50,
    secondCost: 20,
    upgrade(g){
        g[0].toGain = g[0].toGain*2;
        this.firstCost = Math.round(this.firstCost * ((1.15 ** this.level) + 0.15));
        this.secondCost = Math.round(this.secondCost * (1.1 ** this.level));
        this.level++;
    }
}

export let pickaxe = {
    name: ["Wooden Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"],
    id: "pickaxe",
    level: 0,
    resourceName: ["Wood", "Rock", "Iron Ingot", "Gold Ingot", "Diamond"],
    firstCost: 100,
    secondCost: 15,
    upgrade(g){
        switch (this.level) {
            case 0:
                g[1].toGain = g[1].toGain;
                break;
            case 1:
                g[1].toGain = g[1].toGain*2;
                g[2].toGain = g[2].toGain;
                break;
            case 2:
                g[1].toGain = g[1].toGain*2;
                g[2].toGain = g[2].toGain*2;
                g[3].toGain = g[3].toGain;
                break;
            case 3:
                g[1].toGain = g[1].toGain*2;
                g[2].toGain = g[2].toGain*2;
                g[3].toGain = g[3].toGain*2;
                g[4].toGain = g[4].toGain;
                break;
            case 4:
                g[1].toGain = g[1].toGain*2;
                g[2].toGain = g[2].toGain*2;
                g[3].toGain = g[3].toGain*2;
                break;
            default:
                break;
        }
        this.firstCost = Math.round(this.firstCost * ((1.30 ** this.level) + 0.30));
        this.secondCost = Math.round(this.secondCost * (1.3 ** this.level));
        this.level++;
    }
}