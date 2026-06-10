import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { Room } from "../../../game-base/gameObjects/Room";
import { gameService } from "../../../global";
import { ImageProperty } from "../../ImageProperty";
import { CafeteriaRoom } from "../CafeteriaRoom/CafeteriaRoom";
import { JanitorRoom } from "./JanitorRoom";
import { WestHallway } from "./WestHallwayBack";

export class WestHallway2 extends Room implements Simple {
    public static readonly Alias: string = "west-hallway-front";
    public constructor() {
        super(WestHallway2.Alias);
    }

    public name(): string {
        return "West Hallway";
    }

    public images(): string[] {
        return ["school/west-hallway-front"];
    }

    public characterProperties(): ImageProperty[] {
        let Rodger: ImageProperty = new ImageProperty("rodger", "rodger-character", "talk", 20, 64, 38);

        if (gameService.getPlayerSession().talkedWithRodger) {
            Rodger = new ImageProperty("rodger", "rodger-character-openhand", "talk", 20, 64, 38);
        }

        if (gameService.getPlayerSession().inventory.includes("EraserItem")) {
            Rodger = new ImageProperty("rodger", "rodger-character", "talk", 20, 64, 38);
        }

        const characters: ImageProperty[] = [Rodger];

        return characters;
    }

    public itemProperties(): ImageProperty[] {
        const CafetariaDoor: ImageProperty = new ImageProperty("", "cafetaria-door", "CafetariaRoom", 49, 33, 67);
        const backArrow: ImageProperty = new ImageProperty("", "back-arrow", "GoBack", 43, 87, 12, 1);
        const Barricade: ImageProperty = new ImageProperty("BarricadeObject", "BarricadeObject", "Destroy", 50, 33, 45);
        const Codelock: ImageProperty = new ImageProperty("CodelockObject", "CodelockObject", "ChangeRoom", 4, 62, 15);
        const JanitorDoor: ImageProperty = new ImageProperty("", "janitor-door-open", "JanitorRoom", 0, 34, 65);
        const Eraser: ImageProperty = new ImageProperty("EraserItem", "EraserItem", "PickUp", 22, 88, 9);

        let items: ImageProperty[] = [backArrow, Barricade, Codelock];

        if (gameService.getPlayerSession().talkedWithRodger) {
            items.push(Eraser);
        }

        if (gameService.getPlayerSession().inventory.includes("EraserItem")) {
            items = items.filter(item => item !== Eraser);
        }

        if (gameService.getPlayerSession().brokeBarricade) {
            items = items.filter(item => item !== Barricade);
            items.push(CafetariaDoor);
        }

        if (gameService.getPlayerSession().openedCodelock) {
            items = items.filter(item => item !== Codelock);
            items.push(JanitorDoor);
        }

        return items;
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "GoBack") {
            // Go to the previous room (WestHallway)
            const room: Room = new WestHallway();

            // Set the current room to the previous room (WestHallway)
            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        else if (alias === "JanitorRoom") {
            // Go to the Janitor Room
            const room: Room = new JanitorRoom();

            // Set the current room to the Janitor Room
            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        else if (alias === "CafetariaRoom") {
            // Go to the CafetariaRoom Room
            const room: Room = new CafeteriaRoom();

            // Set the current room to the Janitor Room
            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        return undefined;
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().brokeBarricade) {
            // Text after breaking the barricade
            return new TextActionResult([
                "I can go to the next room.",
            ]);
        }
        // Default text
        return new TextActionResult([
            "I'm at the end of the hallway.",
            "That door seems to be barricated shut. I'm sure the exit is that way.",
        ]);
    }
}
