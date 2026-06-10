import { ActionResult } from "../../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../../game-base/actionResults/TextActionResult";
import { Simple } from "../../../../game-base/actions/SimpleAction";
import { Room } from "../../../../game-base/gameObjects/Room";
import { gameService } from "../../../../global";
import { ImageProperty } from "../../../ImageProperty";
import { WestHallway2 } from "../WestHallwayFront";

export class WestHallwayCodelock extends Room implements Simple {
    public static readonly Alias: string = "west-hallway-codelock";
    public constructor() {
        super(WestHallwayCodelock.Alias);
    }

    public name(): string {
        return "West Hallway Codelock";
    }

    public images(): string[] {
        if (gameService.getPlayerSession().openedCodelock) {
            return ["school/viewpoints/west-hallway-codelock-open"];
        }

        return ["school/viewpoints/west-hallway-codelock"];
    }

    public itemProperties(): ImageProperty[] {
        const backArrow: ImageProperty = new ImageProperty("", "back-arrow", "GoBack", 43, 87, 12);

        const items: ImageProperty[] = [backArrow];

        return items;
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "GoBack") {
            // Go to the previous room (WestHallway Front)
            const room: Room = new WestHallway2();

            // Set the current room to the previous room (WestHallway Front)
            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }

        return undefined;
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().openedCodelock) {
            // Text after opening the lock
            return new TextActionResult([
                "I opened the lock! Let's see what's in this janitor room.",
            ]);
        }
        // Default text
        return new TextActionResult([
            "I need to know what the code is.",
        ]);
    }
}
