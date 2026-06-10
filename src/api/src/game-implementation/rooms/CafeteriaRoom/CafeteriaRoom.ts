import { Room } from "../../../game-base/gameObjects/Room";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Action } from "../../../game-base/actions/Action";
import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { ImageProperty } from "../../ImageProperty";
import { CafeteriaTableRoom } from "../CafeteriaRoom/CafeteriaTableRoom";
import { gameService } from "../../../global";
import { CafeteriaClosetRoom } from "./CafeteriaClosetRoom";
import { GeneratorRoom } from "./GeneratorRoom";
import { EastHallwayRoom } from "../school/east-hallway/EastHallwayRoom";
import { WestHallway2 } from "../school/WestHallwayFront";

export class CafeteriaRoom extends Room implements Simple {
    public static Alias: string = "cafeteria";

    public constructor() {
        super(CafeteriaRoom.Alias);
    }

    public name(): string {
        return "Cafeteria";
    }

    public images(): string[] {
        return ["cafeteria_room/cafeteria-full"];
    }

    public itemProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];
        imageProperties.push(new ImageProperty("", "cafeteria-table-downright", "goto-cafeteria-table-downright", 72.5, 75, 25, 1));
        imageProperties.push(new ImageProperty("", "cafeteria-table-downleft", "goto-cafeteria-table-downleft", 0, 75, 25));
        imageProperties.push(new ImageProperty("", "cafeteria-table-upright", "goto-cafeteria-table-upright", 64.5, 59, 18.1));
        imageProperties.push(new ImageProperty("", "cafeteria-table-upleft", "goto-cafeteria-table-upleft", 18.9, 61, 12.2, 1));
        if (gameService.getPlayerSession().cafeteriaDoorOpen) {
            imageProperties.push(new ImageProperty("", "cafeteria-table-top", "goto-cafeteria-table-top", 44, 56.6, 25));
            imageProperties.push(new ImageProperty("", "cafeteria-door-open", "goto-cafeteria-door", 72, 34, 51));
        }
        else {
            imageProperties.push(new ImageProperty("", "cafeteria-table-top", "goto-cafeteria-table-top", 44, 56.6, 25));
            imageProperties.push(new ImageProperty("", "cafeteria-door", "goto-cafeteria-door", 81, 30, 55));
        }
        imageProperties.push(new ImageProperty("", "cafeteria-closet", "goto-cafeteria-closet", 26, 32, 37.2));
        if (gameService.getPlayerSession().goingToGeneratorAllowed) {
            imageProperties.push(new ImageProperty("", "generator-far", "goto-generator", 55, 63, 15.2));
        }
        else if (gameService.getPlayerSession().goingToGeneratorAllowedMessage) {
            imageProperties.push(new ImageProperty("", "generator-far", "say-not-allowed", 55, 63, 15.2));
        }
        else {
            imageProperties.push(new ImageProperty("", "generator-far", "say-not-allowed", 55, 63, 15.2));
            imageProperties.push(new ImageProperty("", "empty-image", "goto-generator-allow", 0, 0, 0, 0, 200));
        }
        imageProperties.push(new ImageProperty("", "back-arrow", "GoBack", 43, 87, 12, 2));
        return imageProperties;
    }

    public characterProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];
        return imageProperties;
    }

    public actions(): Action[] {
        return [];
    }

    public simple(alias: string): ActionResult | undefined {
        const enteredTablesList: string[] = gameService.getPlayerSession().wentToCafeteriaTable;
        let tableAlreadyEntered: boolean = false;
        let room: Room;
        switch (alias) {
            case "goto-cafeteria-table-downright":
                for (let i: number = 0; i < enteredTablesList.length; i++) {
                    if (enteredTablesList[i].indexOf("downright") !== -1) {
                        tableAlreadyEntered = true;
                    }
                }
                if (gameService.getPlayerSession().wentToCafeteriaTable.length > 3) {
                    if (!tableAlreadyEntered) {
                        gameService.getPlayerSession().cafeteriaTableHasItem = true;
                    }
                    else {
                        gameService.getPlayerSession().cafeteriaTableHasItem = false;
                    }
                }
                else if (!tableAlreadyEntered) {
                    gameService.getPlayerSession().wentToCafeteriaTable.push("downright");
                }
                break;
            case "goto-cafeteria-table-downleft":
                for (let i: number = 0; i < enteredTablesList.length; i++) {
                    if (enteredTablesList[i].indexOf("downleft") !== -1) {
                        tableAlreadyEntered = true;
                    }
                }
                if (gameService.getPlayerSession().wentToCafeteriaTable.length > 3) {
                    if (!tableAlreadyEntered) {
                        gameService.getPlayerSession().cafeteriaTableHasItem = true;
                    }
                    else {
                        gameService.getPlayerSession().cafeteriaTableHasItem = false;
                    }
                }
                else if (!tableAlreadyEntered) {
                    gameService.getPlayerSession().wentToCafeteriaTable.push("downleft");
                }
                break;
            case "goto-cafeteria-table-upright":
                for (let i: number = 0; i < enteredTablesList.length; i++) {
                    if (enteredTablesList[i].indexOf("upright") !== -1) {
                        tableAlreadyEntered = true;
                    }
                }
                if (gameService.getPlayerSession().wentToCafeteriaTable.length > 3) {
                    if (!tableAlreadyEntered) {
                        gameService.getPlayerSession().cafeteriaTableHasItem = true;
                    }
                    else {
                        gameService.getPlayerSession().cafeteriaTableHasItem = false;
                    }
                }
                else if (!tableAlreadyEntered) {
                    gameService.getPlayerSession().wentToCafeteriaTable.push("upright");
                }
                break;
            case "goto-cafeteria-table-upleft":
                for (let i: number = 0; i < enteredTablesList.length; i++) {
                    if (enteredTablesList[i].indexOf("upleft") !== -1) {
                        tableAlreadyEntered = true;
                    }
                }
                if (gameService.getPlayerSession().wentToCafeteriaTable.length > 3) {
                    if (!tableAlreadyEntered) {
                        gameService.getPlayerSession().cafeteriaTableHasItem = true;
                    }
                    else {
                        gameService.getPlayerSession().cafeteriaTableHasItem = false;
                    }
                }
                else if (!tableAlreadyEntered) {
                    gameService.getPlayerSession().wentToCafeteriaTable.push("upleft");
                }
                break;
            case "goto-cafeteria-table-top":
                for (let i: number = 0; i < enteredTablesList.length; i++) {
                    if (enteredTablesList[i].indexOf("top") !== -1) {
                        tableAlreadyEntered = true;
                    }
                }
                if (gameService.getPlayerSession().wentToCafeteriaTable.length > 3) {
                    if (!tableAlreadyEntered) {
                        gameService.getPlayerSession().cafeteriaTableHasItem = true;
                    }
                    else {
                        gameService.getPlayerSession().cafeteriaTableHasItem = false;
                    }
                }
                else if (!tableAlreadyEntered) {
                    gameService.getPlayerSession().wentToCafeteriaTable.push("top");
                }
                break;
        }

        if (alias.indexOf("goto-cafeteria-table") !== -1) {
            room = new CafeteriaTableRoom();
            // Set the current room to the startup room
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        else if (alias === "goto-cafeteria-closet") {
            if (gameService.getPlayerSession().hand === "CafeteriaKeyItem") {
                gameService.getPlayerSession().cafeteriaClosedIsUnlocked = true;
                gameService.getPlayerSession().hand = "";
                const inventory: string[] = gameService.getPlayerSession().inventory;

                // searching and removing
                const index: number = inventory.indexOf("CafeteriaKeyItem");
                if (index !== -1) {
                    inventory.splice(index, 1);
                }
                gameService.getPlayerSession().inventory = inventory;
                return new TextActionResult(["Opened the closet"]);
            }
            else if (!gameService.getPlayerSession().cafeteriaClosedIsUnlocked) {
                return new TextActionResult(["The closet is locked. I need to find a key"]);
            }

            room = new CafeteriaClosetRoom();
            // Set the current room to the startup room
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        else if (alias === "goto-cafeteria-door") {
            if (!gameService.getPlayerSession().cafeteriaDoorOpen) {
                return new TextActionResult(["The door won't budge, but it doesn't have a lock. Hmmm"]);
            }
            else {
                const room: Room = new EastHallwayRoom();
                gameService.getPlayerSession().currentRoom = room.alias;

                return room.examine();
            }
        }
        else if (alias === "goto-generator") {
            gameService.getPlayerSession().generatorGameContinue = true;
            room = new GeneratorRoom();
            // Set the current room to the startup room
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        else if (alias === "goto-generator-allow") {
            gameService.getPlayerSession().goingToGeneratorAllowed = true;
        }
        else if (alias === "say-not-allowed") {
            gameService.getPlayerSession().goingToGeneratorAllowedMessage = true;
            return new TextActionResult(["*wait 5 seconds to press on generator (to fix bug)*"]);
        }
        if (alias === "GoBack") {
            const room: Room = new WestHallway2();
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        return this.examine();
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["This place looks even worse! I have to check every corner for clues"]);
    }
}
