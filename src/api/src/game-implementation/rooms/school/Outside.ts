import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { Room } from "../../../game-base/gameObjects/Room";
import { gameService } from "../../../global";
import { ImageProperty } from "../../ImageProperty";
import { NorthHallwayFront } from "./NorthHallwayFront";

export class Outside extends Room implements Simple {
    public static readonly Alias: string = "outside";
    public constructor() {
        super(Outside.Alias);
    }

    public name(): string {
        return "Outside";
    }

    public images(): string[] {
        return ["school/outside"];
    }

    public examine(): ActionResult | undefined {
        // Default text
        return new TextActionResult([
            "This is my chance to escape.",
        ]);
    }

    public itemProperties(): ImageProperty[] {
        const BackArrow: ImageProperty = new ImageProperty("", "back-arrow", "GoBack", 43, 87, 12);

        const Car: ImageProperty = new ImageProperty("Car", "outside-car", "EndGame", 77, 25, 25);
        const Stairs: ImageProperty = new ImageProperty("Stairs", "stairs-to-attic", "ChangeRoom", -1, 75, 25);
        const items: ImageProperty[] = [Car, Stairs, BackArrow];

        // Remove items from the list if they are triggered
        if (gameService.getPlayerSession().copsCalled) {
            const copsCalled: ImageProperty = new ImageProperty("Police", "outside-police", "EndGame", 42.5, 27, 25);
            items.push(copsCalled);
        }

        return items;
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "GoBack") {
            // Go to the previous room (NorthHallwayFront)
            const room: Room = new NorthHallwayFront();

            // Set the current room to the previous room (NorthHallwayFront)
            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }

        return undefined;
    }
}
