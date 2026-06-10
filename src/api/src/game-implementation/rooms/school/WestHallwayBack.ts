import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { Room } from "../../../game-base/gameObjects/Room";
import { gameService } from "../../../global";
import { ImageProperty } from "../../ImageProperty";
import { CafeteriaRoom } from "../CafeteriaRoom/CafeteriaRoom";
import { WestHallway2 } from "./WestHallwayFront";

export class WestHallway extends Room implements Simple {
    public static readonly Alias: string = "west-hallway-back";
    public constructor() {
        super(WestHallway.Alias);
    }

    public name(): string {
        return "West Hallway";
    }

    public images(): string[] {
        if (gameService.getPlayerSession().openedCodelock) {
            return ["school/west-hallway-janitor-open"];
        }
        return ["school/west-hallway"];
    }

    public itemProperties(): ImageProperty[] {
        const frontArrow: ImageProperty = new ImageProperty("", "front-arrow", "GoFront", 43, 87, 12);

        const CafetariaDoor: ImageProperty = new ImageProperty("", "cafetaria-door", "CafetariaRoom", 48, 47, 18);

        const UsefulPaper: ImageProperty = new ImageProperty("EncryptedPaperItem", "encrypted-paper-small", "PickUp", 75, 82, 10);
        const UselessPaper1: ImageProperty = new ImageProperty("EncryptedPaperItem", "encrypted-paper-small2", "ObjectUseless", 70, 82, 10);
        const UselessPaper2: ImageProperty = new ImageProperty("EncryptedPaperItem", "encrypted-paper-small1", "ObjectUseless", 80, 90, 10);
        const UselessPaper3: ImageProperty = new ImageProperty("EncryptedPaperItem", "encrypted-paper-small", "ObjectUseless", 70, 89, 10);
        const UselessPaper4: ImageProperty = new ImageProperty("EncryptedPaperItem", "encrypted-paper-small1", "ObjectUseless", 60, 90, 10);
        const UselessPaper5: ImageProperty = new ImageProperty("EncryptedPaperItem", "encrypted-paper-small2", "ObjectUseless", 50, 74, 9);
        const UselessPaper6: ImageProperty = new ImageProperty("EncryptedPaperItem", "encrypted-paper-small", "ObjectUseless", 38, 84, 10);

        let Pinboard: ImageProperty = new ImageProperty("PinboardObject", "Pinboard", "ChangeRoom", 20, 45, 23);
        if (gameService.getPlayerSession().placedPaper) {
            Pinboard = new ImageProperty("PinboardObject", "Pinboard-paper", "ChangeRoom", 20, 45, 23);
        }
        const BathroomDoor: ImageProperty = new ImageProperty("BathroomDoorOpen", "door-hallway-bathroom", "ChangeRoom", 3, 47, 48);

        let items: ImageProperty[] = [frontArrow, Pinboard, BathroomDoor, UsefulPaper, UselessPaper1, UselessPaper2, UselessPaper3, UselessPaper4, UselessPaper5, UselessPaper6];

        if (gameService.getPlayerSession().inventory.includes("EncryptedPaperItem") || gameService.getPlayerSession().placedPaper) {
            items = items.filter(item => item !== UsefulPaper);
        }

        if (gameService.getPlayerSession().brokeBarricade) {
            items.push(CafetariaDoor);
        }

        return items;
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "GoFront") {
            // Go to the previous room (WestHallway)
            const room: Room = new WestHallway2();

            // Set the current room to the previous room (WestHallway)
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
        // Default text
        return new TextActionResult([
            "I'm in some sort of long hallway.",
            "I have to find a way out of this school.",
        ]);
    }
}
