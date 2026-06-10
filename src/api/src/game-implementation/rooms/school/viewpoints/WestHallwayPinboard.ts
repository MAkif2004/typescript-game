import { ActionResult } from "../../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../../game-base/actionResults/TextActionResult";
import { Simple } from "../../../../game-base/actions/SimpleAction";
import { Room } from "../../../../game-base/gameObjects/Room";
import { gameService } from "../../../../global";
import { ImageProperty } from "../../../ImageProperty";
import { WestHallway } from "../WestHallwayBack";

export class WestHallwayPinboard extends Room implements Simple {
    public static readonly Alias: string = "west-hallway-pinboard";
    public constructor() {
        super(WestHallwayPinboard.Alias);
    }

    public name(): string {
        return "West Hallway Pinboard";
    }

    public images(): string[] {
        return ["school/viewpoints/west-hallway-pinboard"];
    }

    public itemProperties(): ImageProperty[] {
        const backArrow: ImageProperty = new ImageProperty("", "back-arrow", "GoBack", 43, 87, 12);
        const paperArea: ImageProperty = new ImageProperty("PaperPlacement", "paper-area", "PlaceItem", 40, 30, 45);
        let encryptedPaper: ImageProperty = new ImageProperty("EncryptedPaperObject", "encrypted-paper-scribbles", "PlaceItem", 40, 30, 45);
        if (gameService.getPlayerSession().decryptedPaper) {
            encryptedPaper = new ImageProperty("", "decrypted-paper-scribbles", "ReadPaper", 40, 30, 45);
        }

        let items: ImageProperty[] = [backArrow, paperArea];

        if (gameService.getPlayerSession().placedPaper) {
            items = items.filter(item => item !== paperArea);
            items.push(encryptedPaper);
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
        if (alias === "ReadPaper") {
            return new TextActionResult(["Fox In loVE. To West Ocean. Song In boX. Open the NExt."]);
        }

        return undefined;
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().placedPaper) {
            // Text after placing the encrypted paper
            return new TextActionResult([
                "I need to find a way to get rid of these pencil scribbles.",
            ]);
        }
        // Default text
        return new TextActionResult([
            "There's a firm area to place a new paper on this pinboard.",
        ]);
    }
}
