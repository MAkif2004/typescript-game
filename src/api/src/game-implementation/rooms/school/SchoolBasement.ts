import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Action } from "../../../game-base/actions/Action";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { GameObject } from "../../../game-base/gameObjects/GameObject";
import { Room } from "../../../game-base/gameObjects/Room";
import { gameService } from "../../../global";
import { ImageProperty } from "../../ImageProperty";
import { SchoolBasementSally } from "./SchoolBasementSally";
import { SchoolBasementKast } from "./SchoolBasementsKast";
import { EastHallwayBasementDoor } from "./east-hallway/EastHallwayBasementDoor";

export class SchoolBasement extends Room implements Simple {
    public static Alias: string = "school-basement";

    public constructor() {
        super(SchoolBasement.Alias);
    }

    public name(): string {
        return "SchoolBasement";
    }

    // Geef de afbeeldingen terug die bij deze kamer horen

    public images(): string[] {
        return ["school/School-Basement"];
    }

    // Definieer de itemeigenschappen voor deze kamer
    public itemProperties(): ImageProperty[] {
        return [
            new ImageProperty("", "front-arrow", "GoFront", 35, 87, 12),
            new ImageProperty("", "back-arrow", "GoBack", 51, 87, 12),
            new ImageProperty("", "KastBasement", "Kast", 71.28, 21, 79),
            new ImageProperty("", "BloodLetters", "BloodLetters", 38, 14, 47),
            new ImageProperty("", "dozen", "DozenAchtergelaten", 17.9, 37, 39),
        ];
    }

    // Geef de objecten terug die bij deze kamer horen
    public objects(): GameObject[] {
        return [];
    }

    public actions(): Action[] {
        return [];
    }

    // Verwerk eenvoudige acties op basis van alias
    public simple(alias: string): ActionResult | undefined {
        if (alias === "GoFront") {
            const room: Room = new SchoolBasementSally();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        else if (alias === "GoBack") {
            const eastHallway: EastHallwayBasementDoor = new EastHallwayBasementDoor();
            gameService.getPlayerSession().currentRoom = eastHallway.alias;

            return eastHallway.examine();
        }

        else if (alias === "Kast") {
            const room: Room = new SchoolBasementKast();
            // Set the current room to the startup room
            gameService.getPlayerSession().currentRoom = room.alias;

            return this.examine();
        }

        else if (alias === "BloodLetters") {
            return new TextActionResult(["Oh no, is that blood, I think sally wrote this. She must be here!! I hope its not to late."]);
        }

        else if (alias === "DozenAchtergelaten") {
            return new TextActionResult(["They left some stuff here, I wonder what it is."]);
        }

        return undefined;
    }

    public examineRoom(): ActionResult | undefined {
        return undefined;
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["Het is heel erg leeg hier. Ik zie alleen een paar oude kasten en een paar dozen."]);
    }
}
