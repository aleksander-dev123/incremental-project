import { Generator, ResourceType } from "./classes.js";
import * as tools from "./tools.js";
import { upgradesList } from "./upgrades.js";

const gContainer = document.querySelector(".generators");
const currencyDisplay = document.getElementById("currencyDisplay");
const toolsDisplay = document.getElementById("toolsDisplay");
const furnacesDisplay = document.getElementById("furnacesDisplay");
const upgradesDisplay = document.getElementById("upgradesDisplay");

const generators = [];
const resources = [];
const nonRefinedResources = [];

let wood = new ResourceType("Wood", 0);
let rock = new ResourceType("Rock", 1);
let ironI = new ResourceType("Iron Ingot", 2);
let goldI = new ResourceType("Gold Ingot", 3);
let diamond = new ResourceType("Diamond", 4);
wood.unlocked = true;
wood.img = `<img class="iconImg" src="https://stardewvalleywiki.com/mediawiki/images/d/df/Wood.png" alt="">`;
rock.img = `<img class="iconImg" src="https://stardewvalleywiki.com/mediawiki/images/d/d4/Stone.png" alt="">`;
ironI.img = `<img class="iconImg" src="https://minecraft.wiki/images/Iron_Ingot_JE3_BE2.png?849cb" alt="">`;
goldI.img = `<img class="iconImg" src="https://minecraft.wiki/images/Gold_Ingot_JE4_BE2.png?80cd6" alt="">`;
diamond.img = `<img class="iconImg" src="https://minecraft.wiki/images/Diamond_JE3_BE3.png?99d00" alt="">`;
resources.push(wood,rock,ironI, goldI, diamond);

let ironOre = new ResourceType("Iron Ore", 0);
let goldOre = new ResourceType("Gold Ore", 1);
let coal = new ResourceType("Coal", 2);
let goldNugget = new ResourceType("Gold Nugget", 3);
nonRefinedResources.push(ironOre,goldOre, coal, goldNugget);

let tree = new Generator("Tree", 0, true);
let stone = new Generator("Stone", 1);
let iron = new Generator("Iron Mine", 2);
let gold = new Generator("Gold Mine", 3);
let diamondMine = new Generator("Diamond Mine", 4);
generators.push(tree,stone,iron,gold,diamondMine);

let axeAcquired = false;
let pickaxeAcquired = false;

//Seccion de variables del sistema de horno
let furnacesUnlocked = false;
let furnacesToBuy = 1;
let activeFurnaces = 0;
let furnaceClick = [false, false, false];
let activeBtn = [false, false, false];
let smeltingWorking = [false, false, false];
let lastSelectedBurn = [];
let lastSelectedSmelting = [];
let woodBurnTime = 1000;
let coalBurnTime = 500;
let progressMax = [100, 75, 65, 30];

//Seccion de variables del sistema de mejoras
let upgradesUnlocked = false;

//Renderiza los generadores
function genRender(clean) {
    for (let i = 0; i < generators.length; i++) {
        let autoDisplay = "";
        switch (i) {
            case 0:
                if (upgradesList[1].unlocked) {
                    autoDisplay = `<div class="autoDisplay">+${upgradesList[1].toGain}/s</div>`;
                }
                break;
            case 1:
                if (upgradesList[5].unlocked){
                    autoDisplay = `<div class="autoDisplay">+${upgradesList[5].toGain}/s</div>`;
                }
                break;
            case 2:
                if (upgradesList[7].unlocked){
                    autoDisplay = `<div class="autoDisplay">+${upgradesList[7].toGain}/s</div>`;
                }
                break;
            case 3:
                if (upgradesList[9].unlocked){
                    autoDisplay = `<div class="autoDisplay">+${upgradesList[9].toGain}/s</div>`;
                }
                break;
            default:
                break;
        }
        if (generators[i].unlocked) {
            if (clean) {
                gContainer.innerHTML = "";
                clean = false;
            }
            gContainer.innerHTML += `${autoDisplay}
            <div id="${generators[i].id}" class="generator">${generators[i].name} +${generators[i].toGain} (${i==2 || i==3 ?nonRefinedResources[i-2].name : resources[i].name})</div>`;
        }
    }
}

//Funcion que renderiza los generadores principales
function mainRender() {
    if (upgradesUnlocked) {
        for (let i = 0; i < upgradesList.length; i++) {
            if (upgradesList[i].toGain>=1) {
                if (upgradesList[i].unlocked) {
                    switch (upgradesList[i].id) {
                        case "autoW":
                            resources[0].increaseResource(upgradesList[i].toGain/20);
                            break;
                        case "autoR":
                            resources[1].increaseResource(upgradesList[i].toGain/20);
                            break;
                        case "autoI":
                            nonRefinedResources[0].increaseResource(upgradesList[i].toGain/20);
                            break;
                        case "autoG":
                            nonRefinedResources[1].increaseResource(upgradesList[i].toGain/20);
                            break;
                        default:
                            break;
                    }
                }
            }
        }
    }

    let resourcesTitles = "";
    let nonRefinedResourcesTitles = "";
    resourcesTitles = `<div class="mainResources">`;
    for (let i = 0; i < resources.length; i++) {
        if (resources[i].unlocked) {
            resourcesTitles += `${resources[i].name}${resources[i].img}: ${resources[i].quantity.toFixed()} `;
            if (i!=resources.length-1) {
                if (resources[i+1].unlocked) {
                    resourcesTitles += "- ";
                }
            }
        }
    }
    resourcesTitles += "</div>";
    nonRefinedResourcesTitles = `<small class="nonRefinedResources">`;
    for (let i = 0; i < nonRefinedResources.length; i++) {
        if (nonRefinedResources[i].unlocked) {
            nonRefinedResourcesTitles += `${nonRefinedResources[i].name} ${i==3?` [${upgradesList[0].probability.toFixed()}%] `:""}: ${nonRefinedResources[i].quantity.toFixed()} `;
            if (i!=nonRefinedResources.length-1) {
                if (nonRefinedResources[i+1].unlocked) {
                    nonRefinedResourcesTitles += "- ";
                }
            }
        }
    }
    nonRefinedResourcesTitles += "</small>";
    resourcesTitles += nonRefinedResourcesTitles;
    currencyDisplay.innerHTML = resourcesTitles;
}

//Funcion que renderiza en pantalla las mejoras de herramientas
function renderTools() {
    toolsDisplay.innerHTML = "";

    if (tools.axe.level==5) {

        toolsDisplay.innerHTML += `<button id="${tools.axe.id}" class="toolUpgrade">Axe maxed out</button>`;

    } else if (resources[0].quantity>0 || axeAcquired) {
        toolsDisplay.innerHTML += `
        <button id="${tools.axe.id}" class="toolUpgrade ${tools.axe.level>0 ? 
                                                        (resources[0].quantity<tools.axe.firstCost || resources[tools.axe.level].quantity<tools.axe.secondCost ? "blocked": "") :
                                                        (resources[0].quantity<tools.axe.firstCost ? "blocked": "")}">
        ${tools.axe.name[tools.axe.level]}: <br>
        ${tools.axe.firstCost} ${tools.axe.resourceName[0]} ${tools.axe.level>0 ? " - ":""}
        ${tools.axe.level>0 ? tools.axe.secondCost:""} ${tools.axe.level>0 ? tools.axe.resourceName[tools.axe.level]:""}</button>`;
    }

    if (tools.pickaxe.level==5) {

        toolsDisplay.innerHTML += `<button id="${tools.pickaxe.id}" class="toolUpgrade">Pickaxe maxed out?</button>`;

    } else if ((resources[0].quantity>=50 && axeAcquired) || pickaxeAcquired) {
        toolsDisplay.innerHTML += `
        <button id="${tools.pickaxe.id}" class="toolUpgrade ${tools.pickaxe.level>0 ? 
                                                            (resources[0].quantity<tools.pickaxe.firstCost || resources[tools.pickaxe.level].quantity<tools.pickaxe.secondCost ? "blocked": "") :
                                                            (resources[0].quantity<tools.pickaxe.firstCost ? "blocked": "")}">
        ${tools.pickaxe.name[tools.pickaxe.level]}: <br>
        ${tools.pickaxe.firstCost} ${tools.pickaxe.resourceName[0]} ${tools.pickaxe.level>0?" - ":""}
        ${tools.pickaxe.level>0?tools.pickaxe.secondCost:""} ${tools.pickaxe.level>0?tools.pickaxe.resourceName[tools.pickaxe.level]:""}</button>`;
    }

    let axeDOM = document.getElementById("axe");
    axeDOM.addEventListener("click", ()=>{
        upgradeTool(tools.axe);
    });

    let pickaxeDOM = document.getElementById("pickaxe");
    if (!!pickaxeDOM) {
        pickaxeDOM.addEventListener("click", ()=>{
            upgradeTool(tools.pickaxe);
            renderFurnaces();
        });
    }

}

//Funcion que mejora las herramientas
function upgradeTool(tool) {
    if (tool.level==5) {
        return console.log("Tool already maxed out.");
    }
    if (tool.level>0) {
            if (resources[tool.level].quantity>=tool.secondCost && resources[0].quantity>=tool.firstCost) {
                resources[tool.level].quantity -= tool.secondCost;
                resources[0].quantity -= tool.firstCost;
                tool.upgrade(generators);
            }
    } else {
        if (resources[0].quantity>=tool.firstCost) {
            resources[0].quantity -= tool.firstCost;
            tool.upgrade(generators);
            if (tool.id==="axe") {
                axeAcquired = true;
            } else {
                pickaxeAcquired = true;
            }
        }
    }
    if (tool.id==="pickaxe") {
        switch (tool.level) {
            case 1:
                generators[1].unlocked = true;
                resources[1].unlocked = true;
                break;
            case 2:
                generators[2].unlocked = true;
                nonRefinedResources[0].unlocked = true;
                furnacesUnlocked = true;
                renderFurnaces();
                renderTabs();
                break;
            case 3:
                generators[3].unlocked = true;
                nonRefinedResources[1].unlocked = true;
                break;
            case 4:
                generators[4].unlocked = true;
                resources[4].unlocked = true;
                break;
            default:
                break;
        }
    }

    genRender(true);
    renderTools();
}

function renderFurnaces() {
    if (furnacesUnlocked && furnacesToBuy<4) {
        furnacesDisplay.innerHTML = "";
        if (activeFurnaces>=1) {
            for (let i = 1; i < activeFurnaces+1; i++) {
                const furnaceActive = `
                <div id="activeFurnace${i}" class="actFurnace">
                    <div class="bItem">
                    <label for="burnItem${i}">Item to burn</label>
                    <select name="burnItem${i}" id="burnItem${i}">
                        <option value="" disabled>----</option>
                        <option value="wood" ${lastSelectedBurn[i-1]=="wood"?"selected":""}>Wood x 3</option>
                        ${nonRefinedResources[2].unlocked?`<option value="coal" ${lastSelectedBurn[i-1]=="coal"?"selected":""}>Coal x 1</option>`:""}
                    </select>
                    </div>
                    <div class="sItem">
                    <label for="smeltingItem${i}">Item for smelting</label>
                    <select name="smeltingItem${i}" id="smeltingItem${i}">
                        <option value="" disabled>----</option>
                        <option value="iron ore" ${lastSelectedSmelting[i-1]=="iron ore"?"selected":""}>Iron Ore x 2</option>
                        ${nonRefinedResources[1].unlocked?`<option value="gold ore" ${lastSelectedSmelting[i-1]=="gold ore"?"selected":""}>Gold Ore x 4</option>`:""}
                        ${nonRefinedResources[2].unlocked?`<option value="wood" ${lastSelectedSmelting[i-1]=="wood"?"selected":""}>Wood x 2</option>`:""}
                        ${upgradesList[10].unlocked?`<option value="diamond" ${lastSelectedSmelting[i-1]=="diamond"?"selected":""}>Diamond x 1</option>`:""}
                    </select>
                    </div>
                    <div class="btnItem">
                    <button id="smeltingBtn${i}">Smelt</button>
                    ${upgradesList[3].unlocked?`
                    <div class="autoItem">
                    <input type="checkbox" name="autoF${i-1}"" id="autoFurnace${i-1}">
                    <label for="autoFurnace${i-1}"">Auto</label>
                    </div>`:""}
                    </div>
                    <progress id="progressBar${i}" max="${progressMax[upgradesList[8].level]}" value="0"></progress>
                </div>`;
                furnacesDisplay.innerHTML += furnaceActive;
                if (!activeBtn[i-1]) {
                    switch (i) {
                        case 1:
                            activeBtn[0] = true;
                            break;
                        case 2:
                            activeBtn[1] = true;
                            break;
                        case 3:
                            activeBtn[2] = true;
                            break;
                        default:
                            break;
                    }
                    document.addEventListener("click",(event)=>{
                        if (event.target.id==`smeltingBtn${i}`) {
                            smelting(i);
                        }
                    });
                }
            }
        }
        if ((furnacesToBuy-activeFurnaces)>0) {
            for (let i = activeFurnaces+1; i < furnacesToBuy+1; i++) {
                let furnaceCost = 50 * i ** 2;
                const furnaceButton = `<button id="furnace${i}" class="furnace">Add a Furnace: <br>[${furnaceCost} Rock]</button>`;
                furnacesDisplay.innerHTML += furnaceButton;
                if (!furnaceClick[i-1]) {
                    switch (i) {
                        case 1:
                            furnaceClick[0] = true;
                            break;
                        case 2:
                            furnaceClick[1] = true;
                            break;
                        case 3:
                            furnaceClick[2] = true;
                            break;
                        default:
                            break;
                    }
                    document.addEventListener("click", (event)=>{
                        if (event.target.id==`furnace${i}`){
                            buyFurnace(furnaceCost, i);
                        }
                    });
                }
            }
        }
    }
}

function newFurnaces(id, type) {
    let newDiv = document.createElement("div");
    let newFurnace =   `<div class="bItem">
                        <label for="burnItem${id}">Item to burn</label>
                        <select name="burnItem${id}" id="burnItem${id}">
                            <option value="" disabled>----</option>
                            <option value="wood" ${lastSelectedBurn[id-1]=="wood"?"selected":""}>Wood x 3</option>
                            ${nonRefinedResources[2].unlocked?`<option value="coal" ${lastSelectedBurn[id-1]=="coal"?"selected":""}>Coal x 1</option>`:""}
                        </select>
                        </div>
                        <div class="sItem">
                        <label for="smeltingItem${id}">Item for smelting</label>
                        <select name="smeltingItem${id}" id="smeltingItem${id}">
                            <option value="" disabled>----</option>
                            <option value="iron ore" ${lastSelectedSmelting[id-1]=="iron ore"?"selected":""}>Iron Ore x 2</option>
                            ${nonRefinedResources[1].unlocked?`<option value="gold ore" ${lastSelectedSmelting[id-1]=="gold ore"?"selected":""}>Gold Ore x 4</option>`:""}
                            ${nonRefinedResources[2].unlocked?`<option value="wood" ${lastSelectedSmelting[id-1]=="wood"?"selected":""}>Wood x 2</option>`:""}
                            ${upgradesList[10].unlocked?`<option value="diamond" ${lastSelectedSmelting[id-1]=="diamond"?"selected":""}>Diamond x 1</option>`:""}
                        </select>
                        </div>
                        <div class="btnItem">
                        <button id="smeltingBtn${id}">Smelt</button>
                        ${upgradesList[3].unlocked?`
                        <div class="autoItem">
                        <input type="checkbox" name="autoF${id-1}" id="autoFurnace${id-1}">
                        <label for="autoFurnace${id-1}"">Auto</label>
                        </div>`:""}
                        </div>
                        <progress id="progressBar${id}" max="${progressMax[upgradesList[8].level]}" value="0"></progress>`;
    newDiv.id = `activeFurnace${id}`;
    newDiv.className = "actFurnace";
    newDiv.innerHTML = newFurnace;

    for (let i = 1; i < activeFurnaces+1; i++) {
        if (!activeBtn[i-1]) {
            switch (i) {
                case 1:
                    activeBtn[0] = true;
                    break;
                case 2:
                    activeBtn[1] = true;
                    break;
                case 3:
                    activeBtn[2] = true;
                    break;
                default:
                    break;
            }
            document.addEventListener("click",(event)=>{
                if (event.target.id==`smeltingBtn${i}`) {
                    smelting(i);
                }
            });
        }
    }
    document.getElementById(`${type}${id}`).replaceWith(newDiv);

}

//Funcion para crear los hornos al hacer click en el boton
function buyFurnace(cost, id){
    if (resources[1].quantity>cost) {
        activeFurnaces++;
        resources[1].quantity -= cost;

        newFurnaces(id, "furnace");

    } else {
        console.log("Not enough rock");
    }
}

//Funcion para fundir los minerales al seleccionar los items correspondientes segun el resultado requerido
function smelting(id) {
    if (smeltingWorking[id-1]) {
        return console.log("Furnace already working");
    }
    const burnItem = document.getElementById(`burnItem${id}`).value;
    const smeltingItem = document.getElementById(`smeltingItem${id}`).value;
    const smeltingTime = ()=>{
        document.getElementById(`progressBar${id}`).value++;
    }

    
    if (burnItem=="wood") {
        lastSelectedBurn[id-1] = burnItem;
        if (resources[0].quantity<3) {
            console.log("Not enough wood");
            return newFurnaces(id, "activeFurnace");
        }
    }
    if (burnItem=="coal") {
        lastSelectedBurn[id-1] = burnItem;
        if (nonRefinedResources[2].quantity<1) {
            console.log("Not enough coal");
            return newFurnaces(id, "activeFurnace");
        }
    }

    switch (smeltingItem) {
        //Caso mineral de hierro
        case nonRefinedResources[0].name.toLowerCase():
            if (nonRefinedResources[0].quantity>=2) {
                lastSelectedSmelting[id-1] = "iron ore";
                smeltingWorking[id-1] = true;
                if (burnItem=="wood") {
                    resources[0].quantity -= 3;
                }
                if (burnItem=="coal") {
                    nonRefinedResources[2].quantity -= 1;
                }
                nonRefinedResources[0].quantity -= 2;
                let smeltingTimeWait = setInterval(smeltingTime, burnItem=="wood"?woodBurnTime/100 : coalBurnTime/100);
                setTimeout(()=>{
                    resources[2].quantity++;
                    resources[2].unlocked = true;
                    clearInterval(smeltingTimeWait);
                    document.getElementById(`progressBar${id}`).value = 0;
                    smeltingWorking[id-1] = false;

                    renderTools();

                    if (upgradesList[3].unlocked) {
                        if (document.getElementById(`autoFurnace${id-1}`).checked) {
                            smelting(id);
                        } else {
                            newFurnaces(id, "activeFurnace");
                        }
                    } else {
                        newFurnaces(id, "activeFurnace");
                    }
                }, burnItem=="wood"?woodBurnTime : coalBurnTime);
            } else{
                console.log("Not enough iron ore");
                newFurnaces(id, "activeFurnace");
            }
            break;
        //Caso mineral de oro
        case nonRefinedResources[1].name.toLowerCase():
            if (nonRefinedResources[1].quantity>=4) {
                lastSelectedSmelting[id-1] = "gold ore";
                smeltingWorking[id-1] = true;
                if (burnItem=="wood") {
                    resources[0].quantity -= 3;
                }
                if (burnItem=="coal") {
                    nonRefinedResources[2].quantity -= 1;
                }
                nonRefinedResources[1].quantity -= 4;
                let smeltingTimeWait = setInterval(smeltingTime, burnItem=="wood"?woodBurnTime/100 : coalBurnTime/100);
                setTimeout(()=>{
                    resources[3].quantity++;
                    resources[3].unlocked = true;
                    if (!upgradesUnlocked) {
                        upgradesUnlocked = true;
                        if (!upgradesList[0].unlocked) {
                            upgradesList[0].htmlUnlocked = true;
                        }
                        renderTabs();
                    }
                    clearInterval(smeltingTimeWait);
                    document.getElementById(`progressBar${id}`).value = 0;
                    smeltingWorking[id-1] = false;

                    renderTools();
                    if (upgradesList[3].unlocked) {
                        if (document.getElementById(`autoFurnace${id-1}`).checked) {
                            smelting(id);
                        } else {
                            newFurnaces(id, "activeFurnace");
                        }
                    } else {
                        newFurnaces(id, "activeFurnace");
                    }
                }, burnItem=="wood"?woodBurnTime : coalBurnTime);
            } else{
                console.log("Not enough gold ore");
                newFurnaces(id, "activeFurnace");
            }
            break;
        //Caso diamante
        case resources[4].name.toLowerCase():
            if (resources[4].quantity>=1) {
                lastSelectedSmelting[id-1] = "diamond";
                smeltingWorking[id-1] = true;
                if (burnItem=="wood") {
                    resources[0].quantity -= 3;
                }
                if (burnItem=="coal") {
                    nonRefinedResources[2].quantity -= 1;
                }
                resources[4].quantity -= 1;
                let smeltingTimeWait = setInterval(smeltingTime, burnItem=="wood"?woodBurnTime/100 : coalBurnTime/100);
                setTimeout(()=>{
                    resources[3].quantity += 5;
                    clearInterval(smeltingTimeWait);
                    document.getElementById(`progressBar${id}`).value = 0;
                    smeltingWorking[id-1] = false;

                    renderTools();
                    if (upgradesList[3].unlocked) {
                        if (document.getElementById(`autoFurnace${id-1}`).checked) {
                            smelting(id);
                        } else {
                            newFurnaces(id, "activeFurnace");
                        }
                    } else {
                        newFurnaces(id, "activeFurnace");
                    }
                }, burnItem=="wood"?woodBurnTime : coalBurnTime);
            } else{
                console.log("Not enough diamond");
                newFurnaces(id, "activeFurnace");
            }
            break;
        //Caso madera para carbon
        case resources[0].name.toLowerCase():
            if (resources[0].quantity>=5) {
                lastSelectedSmelting[id-1] = "wood";
                smeltingWorking[id-1] = true;
                if (burnItem=="wood") {
                    resources[0].quantity -= 3;
                }
                if (burnItem=="coal") {
                    nonRefinedResources[2].quantity -= 1;
                }
                resources[0].quantity -= 2;
                let smeltingTimeWait = setInterval(smeltingTime, burnItem=="wood"?woodBurnTime/100 : coalBurnTime/100);
                setTimeout(()=>{
                    nonRefinedResources[2].quantity++;
                    nonRefinedResources[2].unlocked = true;
                    clearInterval(smeltingTimeWait);
                    document.getElementById(`progressBar${id}`).value = 0;
                    smeltingWorking[id-1] = false;

                    renderTools();
                    if (upgradesList[3].unlocked) {
                        if (document.getElementById(`autoFurnace${id-1}`).checked) {
                            smelting(id);
                        } else {
                            newFurnaces(id, "activeFurnace");
                        }
                    } else {
                        newFurnaces(id, "activeFurnace");
                    }
                }, burnItem=="wood"?woodBurnTime : coalBurnTime);
            } else{
                console.log("Not enough wood for coal");
                newFurnaces(id, "activeFurnace");
            }
            break;
        default:
            break;
    }
}

function renderUpgrades() {
    if (upgradesUnlocked) {
        upgradesDisplay.innerHTML = "";

        for (let i = 0; i < upgradesList.length; i++) {
            if (upgradesList[i].htmlUnlocked) {
                upgradesDisplay.innerHTML += `
                <div class="upgradeBtn ${resources[3].quantity<upgradesList[i].cost()?"blocked":""}">
                <h5>${upgradesList[i].name} <br>[lvl ${upgradesList[i].level}]</h5>
                <p>${upgradesList[i].description}</p>
                <h6 class="buyBtn ${resources[3].quantity<upgradesList[i].cost()?"blocked":""}" id="${upgradesList[i].id}">Cost: <br>[${upgradesList[i].cost()} gold ingots]</h6>
                </div>`;
            }
            
            if (!upgradesList[i].eventClick) {
                upgradesList[i].eventClick = true;
                document.addEventListener("click", (event)=>{
                    if (event.target.id==upgradesList[i].id) {
                        if (resources[3].quantity>=upgradesList[i].cost()) {
                            resources[3].quantity -= upgradesList[i].cost();
                            unlockUpgrades(event.target.id);
                        } else {
                            console.log("Not enough gold");
                        }
                    }
                });
            }
        }

    }
}

function unlockUpgrades(id) {
    switch (id) {
        //Caso gold nugget
        case upgradesList[0].id:
            nonRefinedResources[3].unlocked = true;
            upgradesList[0].increaseLevel();
            upgradesList[0].unlocked = true;

            upgradesList[1].htmlUnlocked = true;
            upgradesList[2].htmlUnlocked = true;
            upgradesList[3].htmlUnlocked = true;
            break;
        //Caso auto wood
        case upgradesList[1].id:
            upgradesList[1].increaseLevel();
            upgradesList[1].unlocked = true;

            upgradesList[1].toGain++;
            genRender(true);
            
            upgradesList[5].htmlUnlocked = true;
            break;
        //Caso crear carbon
        case upgradesList[2].id:
            nonRefinedResources[2].unlocked = true;
            upgradesList[2].increaseLevel();
            upgradesList[2].unlocked = true;
            renderFurnaces();
            break;
        //Caso auto furnace
        case upgradesList[3].id:
            upgradesList[3].increaseLevel();
            upgradesList[3].unlocked = true;
            renderFurnaces();

            if (upgradesList[4].maxLevel!=upgradesList[4].level) {
                upgradesList[4].htmlUnlocked = true;
            }
            break;
        //Caso add furnaces
        case upgradesList[4].id:
            upgradesList[4].increaseLevel();
            upgradesList[4].unlocked = true;
            furnacesToBuy++;
            renderFurnaces();
            
            if (upgradesList[6].maxLevel!=upgradesList[6].level) {
                upgradesList[6].htmlUnlocked = true;
            }
            break;
        //Caso auto rock
        case upgradesList[5].id:
            upgradesList[5].increaseLevel();
            upgradesList[5].unlocked = true;

            upgradesList[5].toGain++;
            genRender(true);

            upgradesList[7].htmlUnlocked = true;
            break;
        //Caso upgrade gold nugget
        case upgradesList[6].id:
            upgradesList[6].increaseChance(upgradesList[0]);
            upgradesList[6].increaseLevel();
            upgradesList[6].unlocked = true;

            if (upgradesList[8].maxLevel!=upgradesList[8].level) {
                upgradesList[8].htmlUnlocked = true;
            }

            if (!upgradesList[10].unlocked) {
                upgradesList[10].htmlUnlocked = true;
            }
            if (!upgradesList[11].unlocked) {
                upgradesList[11].htmlUnlocked = true;
            }
            if (!upgradesList[12].unlocked) {
                upgradesList[12].htmlUnlocked = true;
            }
            break;
        //Caso auto iron
        case upgradesList[7].id:
            upgradesList[7].increaseLevel();
            upgradesList[7].unlocked = true;

            upgradesList[7].toGain++;
            genRender(true);

            upgradesList[9].htmlUnlocked = true;
            break;
        //Caso upgrade furnace
        case upgradesList[8].id:
            upgradesList[8].increaseLevel();
            upgradesList[8].unlocked = true;

            woodBurnTime = woodBurnTime / upgradesList[8].factor;
            coalBurnTime = coalBurnTime / upgradesList[8].factor;
            break;
        //Caso auto gold
        case upgradesList[9].id:
            upgradesList[9].increaseLevel();
            upgradesList[9].unlocked = true;

            upgradesList[9].toGain++;
            genRender(true);
            
            if (!upgradesList[10].unlocked) {
                upgradesList[10].htmlUnlocked = true;
            }
            if (!upgradesList[11].unlocked) {
                upgradesList[11].htmlUnlocked = true;
            }
            if (!upgradesList[12].unlocked) {
                upgradesList[12].htmlUnlocked = true;
            }
            break;
        //Caso diamond smelting
        case upgradesList[10].id:
            renderFurnaces();
            upgradesList[10].increaseLevel();
            upgradesList[10].unlocked = true;

            break;
        //Caso upgrade diamond mine
        case upgradesList[11].id:

            upgradesList[11].increaseLevel();
            upgradesList[11].unlocked = true;

            break;
        //Caso unlock infinite
        case upgradesList[12].id:
            generators[4].toGain *= 2;
            genRender(true);

            upgradesList[12].increaseLevel();
            upgradesList[12].unlocked = true;

            break;
        default:
            break;
    }

    renderUpgrades();
}

//Seccion de tabs
function openEnhancers(event, name) {
    let tabEnhancersContent = document.getElementsByClassName("tabEnhancersContent");
    for (let i = 0; i < tabEnhancersContent.length; i++) {
        tabEnhancersContent[i].style.display = "none";
    }

    let tablink = document.getElementsByClassName("tablink");
    for (let i = 0; i < tablink.length; i++) {
        tablink[i].className = tablink[i].className.replace(" active", "");
    }

    document.getElementById(name).style.display = "grid";
    event.target.className += " active";
}

//Funcion que renderiza los titulos de las pestañas
function renderTabs() {
    const tabEnhancers = document.querySelector(".tabEnhancers");
    if (furnacesUnlocked && !upgradesUnlocked) {
        tabEnhancers.innerHTML += `<div class="furnaceTitle tablink">Furnaces</div>`;
    }
    if (upgradesUnlocked) {
        tabEnhancers.innerHTML += `<div class="upgradesTitle tablink">Upgrades</div>`;
    }
}

//Se carga todo lo necesario para renderizar la interfaz
document.addEventListener("DOMContentLoaded", ()=>{
    //Renderiza los generadores de recursos
    genRender(false);

    renderTabs();
    //Se renderizan las pestañas de mejoras
    document.addEventListener("click", (event)=>{
        if (event.target.classList.contains("tablink")) {
            switch (event.target.classList[0]) {
                case "toolsTitle":
                    openEnhancers(event, "toolsDisplay");
                    break;
                case "furnaceTitle":
                    openEnhancers(event, "furnacesDisplay");
                    break;
                case "upgradesTitle":
                    renderUpgrades();
                    openEnhancers(event, "upgradesDisplay");
                    break;
                default:
                    break;
            }
        }
    });
    //Se clickea la primera pestaña al iniciar el juego
    document.querySelector(".toolsTitle").click();

    //Renderiza los recursos obtenidos
    setInterval(mainRender, 50);

    let clicksCount = 0;
    
    document.addEventListener("click", (event)=>{
        if (event.target.classList.contains("generator")) {
            if (generators[event.target.id].unlocked){
                if (event.target.id==2 || event.target.id==3) {
                    nonRefinedResources[event.target.id-2].increaseResource(generators[event.target.id].toGain);
                } else if (event.target.id==4) {
                    if (!upgradesList[11].unlocked) {
                        clicksCount++;
                        if (clicksCount==5) {
                            resources[event.target.id].increaseResource(generators[event.target.id].toGain);
                            clicksCount = 0;
                        }
                    } else {
                        resources[event.target.id].increaseResource(generators[event.target.id].toGain);
                    }
                } else {
                    resources[event.target.id].increaseResource(generators[event.target.id].toGain);
                }

                if (upgradesList[0].unlocked) {
                    if (Math.random()<(upgradesList[0].probability/100)) {
                        nonRefinedResources[3].quantity++;
                        if (nonRefinedResources[3].quantity>=10) {
                            nonRefinedResources[3].quantity -= 10;
                            resources[3].quantity++;
                            for (let i = 0; i < upgradesList.length; i++) {
                                if (upgradesList[i].htmlUnlocked && upgradesList[i].cost()<=resources[3].quantity) {
                                    renderUpgrades();
                                }
                            }
                        }
                    }
                }
                renderTools();
            }
        }
    });
    
});