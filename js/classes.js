export class Generator {
    constructor(name, id, unlocked) {
        this.name = name;
        this.toGain = 1;
        this.id = id;
        this.unlocked = unlocked!=undefined? unlocked : false;
    }
}

export class ResourceType {
    constructor(name, id, quantity, unlocked) {
        this.name = name;
        this.id = id;
        this.quantity = 0;
        this.unlocked = false;
    }

    increaseResource(number){
        this.quantity += number;
    }
}