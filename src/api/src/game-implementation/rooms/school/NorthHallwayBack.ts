import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { Room } from "../../../game-base/gameObjects/Room";
import { gameService } from "../../../global";
import { ImageProperty } from "../../ImageProperty";
import { NorthHallwayFront } from "./NorthHallwayFront";

export class NorthHallwayBack extends Room implements Simple {
    public static readonly Alias: string = "north-hallway-back";

    public constructor() {
        super(NorthHallwayBack.Alias);
    }

    public name(): string {
        return "North Hallway";
    }

    public images(): string[] {
        if (gameService.getPlayerSession().placedCable) {
            return ["school/powered-north-hallway-back"];
        }
        return ["school/north-hallway-back"];
    }

    public itemProperties(): ImageProperty[] {
        const frontArrow: ImageProperty = new ImageProperty("", "front-arrow", "GoFront", 43, 87, 12);
        const cableObject: ImageProperty = new ImageProperty("CableItem", "cable-object", "PickUp", 20, 47, 20);
        const OpenDoor: ImageProperty = new ImageProperty("OutsideDoor", "OutsideDoor", "ChangeRoom", 48, 47, 13);

        let items: ImageProperty[] = [frontArrow, cableObject];

        if (gameService.getPlayerSession().inventory.includes("CableItem") || gameService.getPlayerSession().placedCable) {
            items = items.filter(item => item !== cableObject);
        }

        if (gameService.getPlayerSession().finishedTablet) {
            items.push(OpenDoor);
        }

        return items;
    }

    public examine(): ActionResult | undefined {
        // Default text
        return new TextActionResult([
            "I'm almost out.",
            "The door at the end of the hallway leads to the exit.",
        ]);
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "GoFront") {
            // Go to the next room (NorthHallwayFront)
            const room: Room = new NorthHallwayFront();

            // Set the current room to the next room (NorthHallwayFront)
            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }

        return undefined;
    }
}
