import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Action } from "../../../game-base/actions/Action";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { GameObject } from "../../../game-base/gameObjects/GameObject";
import { Room } from "../../../game-base/gameObjects/Room";
import { gameService } from "../../../global";
import { ImageProperty } from "../../ImageProperty";
import { HammerRoom } from "./HammerRoom";
import { KastJanitorRoom } from "./JanitorKastRoom";
import { WestHallway2 } from "./WestHallwayFront";

export class JanitorRoom extends Room implements Simple {
    public static Alias: string = "Janitor-Room";

    public constructor() {
        super(JanitorRoom.Alias);
    }

    public name(): string {
        return "JanitorRoom";
    }

    // Geef de afbeeldingen terug die bij deze kamer horen

    public images(): string[] {
        return ["school/Janitor-room"];
    }

    // Definieer de itemeigenschappen voor deze kamer
    public itemProperties(): ImageProperty[] {
        const items: ImageProperty[] = [
            new ImageProperty("", "back-arrow", "GoBack", 43, 87, 12),
            new ImageProperty("", "KastWithoutKnife", "Kast", 55.02, 3, 68),
            new ImageProperty("", "OpslagKast", "HammerRoom", 82, 20, 75),
            new ImageProperty("", "Kapstok", "Kapstok", 4, 30.9, 65),
        ];

        // Voeg het mes toe als het nog niet is opgepakt
        if (!gameService.getPlayerSession().pickedUpKnife) {
            items.push(new ImageProperty("", "KastJanitorRoom", "Kast", 55.02, 3, 68));
        }

        return items;
    }

    // Geef de objecten terug die bij deze kamer horen
    public objects(): GameObject[] {
        return [];
    }

    public actions(): Action[] {
        return [];
    }

    // Verwerk eenvoudige acties op basis van alias

    public examineRoom(): ActionResult | undefined {
        return undefined;
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "GoBack") {
            const room: Room = new WestHallway2();
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        else if (alias === "Kast") {
            const room: Room = new KastJanitorRoom();
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        else if (alias === "HammerRoom") {
            const room: Room = new HammerRoom();
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        else if (alias === "Kapstok") {
            if (!gameService.getPlayerSession().pickedUpHammer) {
                gameService.getPlayerSession().inventory.push("HammerItem");
                gameService.getPlayerSession().pickedUpHammer = true;
                return new TextActionResult(["You picked up the hammer from the coat rack."]);
            }
            else {
                return new TextActionResult(["The coat rack is empty."]);
            }
        }
        return undefined;
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["It is very empty here. I only see a few old cabinets and some boxes."]);
    }
}
