import { Room } from "../../../game-base/gameObjects/Room";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { ImageProperty } from "../../ImageProperty";
import { gameService } from "../../../global";
import { CafeteriaRoom } from "./CafeteriaRoom";
import { GeneratorGame } from "../../../GeneratorGame";
import { PlayerSession } from "../../types";

export class GeneratorRoom extends Room implements Simple {
    public static Alias: string = "generator";

    public constructor() {
        super(GeneratorRoom.Alias);
    }

    public name(): string {
        return "Generator";
    }

    public images(): string[] {
        return ["cafeteria_room/generator-close"];
    }

    public itemProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];

        imageProperties.push(new ImageProperty("", "back-arrow", "GoBack", 43, 101, 12));
        if (gameService.getPlayerSession().cutRedWire) {
            imageProperties.push(new ImageProperty("", "red-wire-cut", "do-nothing", 31, 39, 20));
        }
        else {
            imageProperties.push(new ImageProperty("RedWireItem", "red-wire", "Cut", 31, 39, 20));
        }
        if (gameService.getPlayerSession().cutGreenWire) {
            imageProperties.push(new ImageProperty("", "green-wire-cut", "do-nothing", 31, 56, 20));
        }
        else {
            imageProperties.push(new ImageProperty("GreenWireItem", "green-wire", "Cut", 31, 56, 20));
        }
        if (!gameService.getPlayerSession().generatorDoorOpen) {
            imageProperties.push(new ImageProperty("", "generator-door", "do-nothing", 31, 37, 49, 1));
        }
        if (gameService.getPlayerSession().upRightScrew) {
            imageProperties.push(new ImageProperty("", "screw-screwing", "do-nothing", 56.8, 10.8, 53, 3));
            imageProperties.push(new ImageProperty("", "empty-image", "do-nothing", 0, 0, 0, 0, 500));
            imageProperties.push(new ImageProperty("", "screw", "do-nothing", 61, 46, 11, 2));
        }
        else {
            if (!gameService.getPlayerSession().upRightScrewOpen) {
                if (gameService.getPlayerSession().screwScrewing) {
                    imageProperties.push(new ImageProperty("", "screw", "do-nothing", 61, 46, 11, 2));
                }
                else {
                    imageProperties.push(new ImageProperty("", "screw", "unscrew-topright", 61, 46, 11, 2));
                }
            }
        }
        if (gameService.getPlayerSession().upLeftScrew) {
            imageProperties.push(new ImageProperty("", "screw-screwing", "do-nothing", 32, 13, 53, 3));
            imageProperties.push(new ImageProperty("", "empty-image", "do-nothing", 0, 0, 0, 0, 500));
            imageProperties.push(new ImageProperty("", "screw", "do-nothing", 36.5, 48, 11, 2));
        }
        else {
            if (!gameService.getPlayerSession().upLeftScrewOpen) {
                if (gameService.getPlayerSession().screwScrewing) {
                    imageProperties.push(new ImageProperty("", "screw", "do-nothing", 36.5, 48, 11, 2));
                }
                else {
                    imageProperties.push(new ImageProperty("", "screw", "unscrew-topleft", 36.5, 48, 11, 2));
                }
            }
        }
        if (gameService.getPlayerSession().downRightScrew) {
            imageProperties.push(new ImageProperty("", "screw-screwing", "do-nothing", 58.8, 34.8, 53, 3));
            imageProperties.push(new ImageProperty("", "empty-image", "do-nothing", 0, 0, 0, 0, 500));
            imageProperties.push(new ImageProperty("", "screw", "do-nothing", 63, 70, 11, 2));
        }
        else {
            if (!gameService.getPlayerSession().downRightScrewOpen) {
                if (gameService.getPlayerSession().screwScrewing) {
                    imageProperties.push(new ImageProperty("", "screw", "do-nothing", 63, 70, 11, 2));
                }
                else {
                    imageProperties.push(new ImageProperty("", "screw", "unscrew-bottomright", 63, 70, 11, 2));
                }
            }
        }
        if (gameService.getPlayerSession().downLeftScrew) {
            imageProperties.push(new ImageProperty("", "screw-screwing", "do-nothing", 32.8, 37.8, 53, 3));
            imageProperties.push(new ImageProperty("", "empty-image", "do-nothing", 0, 0, 0, 0, 500));
            imageProperties.push(new ImageProperty("", "screw", "do-nothing", 37, 73, 11, 2));
        }
        else {
            if (!gameService.getPlayerSession().downLeftScrewOpen) {
                if (gameService.getPlayerSession().screwScrewing) {
                    imageProperties.push(new ImageProperty("", "screw", "do-nothing", 37, 73, 11, 2));
                }
                else {
                    imageProperties.push(new ImageProperty("", "screw", "unscrew-bottomleft", 37, 73, 11, 2));
                }
            }
        }
        return imageProperties;
    }

    public simple(alias: string): ActionResult | undefined {
        const generatorGame: GeneratorGame = new GeneratorGame();
        if (alias === "GoBack") {
            gameService.getPlayerSession().downRightScrew = false;
            gameService.getPlayerSession().downLeftScrew = false;
            gameService.getPlayerSession().upRightScrew = false;
            gameService.getPlayerSession().upLeftScrew = false;
            gameService.getPlayerSession().normalScrew = "none";
            gameService.getPlayerSession().almostElectricScrew = false;
            gameService.getPlayerSession().goingToGeneratorAllowed = false;
            gameService.getPlayerSession().goingToGeneratorAllowedMessage = false;

            const room: Room = new CafeteriaRoom();
            // Set the current room to the startup room
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        else if (alias === "unscrew-topright") {
            if (gameService.getPlayerSession().hand === "ScrewDriverItem") {
                gameService.getPlayerSession().upRightScrew = true;
                gameService.getPlayerSession().screwScrewing = true;
                generatorGame.removeScrew("topRight");
            }
        }
        else if (alias === "unscrew-bottomright") {
            if (gameService.getPlayerSession().hand === "ScrewDriverItem") {
                generatorGame.removeScrew("bottomRight");
                gameService.getPlayerSession().downRightScrew = true;
                gameService.getPlayerSession().screwScrewing = true;
            }
        }
        else if (alias === "unscrew-topleft") {
            if (gameService.getPlayerSession().hand === "ScrewDriverItem") {
                generatorGame.removeScrew("topLeft");
                gameService.getPlayerSession().upLeftScrew = true;
                gameService.getPlayerSession().screwScrewing = true;
            }
        }
        else if (alias === "unscrew-bottomleft") {
            if (gameService.getPlayerSession().hand === "ScrewDriverItem") {
                gameService.getPlayerSession().downLeftScrew = true;
                gameService.getPlayerSession().screwScrewing = true;
                generatorGame.removeScrew("bottomLeft");
            }
        }
        if (gameService.getPlayerSession().generatorDoorOpen) {
            return new TextActionResult(["You have to be kidding me. Which one should I cut?"]);
        }
        const playerSession: PlayerSession = gameService.getPlayerSession();
        if (
            playerSession.upLeftScrew ||
            playerSession.upRightScrew ||
            playerSession.downLeftScrew ||
            playerSession.downRightScrew
        ) {
            setTimeout(() => {
                gameService.getPlayerSession().upLeftScrew = false;
                gameService.getPlayerSession().upRightScrew = false;
                gameService.getPlayerSession().downLeftScrew = false;
                gameService.getPlayerSession().downRightScrew = false;
                gameService.getPlayerSession().screwScrewing = false;

                if (
                    gameService.getPlayerSession().upLeftScrewOpen &&
                    gameService.getPlayerSession().upRightScrewOpen &&
                    gameService.getPlayerSession().downLeftScrewOpen &&
                    gameService.getPlayerSession().downRightScrewOpen
                ) {
                    gameService.getPlayerSession().generatorDoorOpen = true;
                }
            }, 400);
        }
        if (alias === "un-electric-random-screw") {
            gameService.getPlayerSession().normalScrew = generatorGame.removeElectricityRandom();
            gameService.getPlayerSession().generatorGameContinue = true;
        }
        else if (alias === "start-electric") {
            gameService.getPlayerSession().almostElectricScrew = true;
            gameService.getPlayerSession().generatorGameContinue = true;
        }
        else if (alias === "full-electric") {
            gameService.getPlayerSession().almostElectricScrew = false;
            gameService.getPlayerSession().normalScrew = "none";
            gameService.getPlayerSession().generatorGameContinue = true;
        }

        return new TextActionResult([""]);
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["Why is there a generator here?"]);
    }
}
