import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { Room } from "../../../game-base/gameObjects/Room";
import { gameService } from "../../../global";
import { ImageProperty } from "../../ImageProperty";
import { NorthHallwayBack } from "./NorthHallwayBack";

export class NorthHallwayFront extends Room implements Simple {
    public static readonly Alias: string = "north-hallway-front";

    public constructor() {
        super(NorthHallwayFront.Alias);
    }

    public name(): string {
        return "North Hallway";
    }

    public images(): string[] {
        if (gameService.getPlayerSession().placedCable) {
            return ["school/powered-north-hallway"];
        }
        return ["school/north-hallway-front"];
    }

    public itemProperties(): ImageProperty[] {
        const BackArrow: ImageProperty = new ImageProperty("", "back-arrow", "GoBack", 43, 87, 12);
        const SocketPlacementObject: ImageProperty = new ImageProperty("SocketPlacement", "socket", "PlaceItem", 42, 69, 5);

        const TabletObject: ImageProperty = new ImageProperty("TabletObject", "chimp-tablet-off", "ChangeRoom", 57, 52, 18);
        const PoweredTabletObject: ImageProperty = new ImageProperty("TabletObject", "chimp-tablet", "ChangeRoom", 57, 52, 18);
        const OpenDoor: ImageProperty = new ImageProperty("OutsideDoor", "OutsideDoor", "ChangeRoom", 49, 33, 48);

        let items: ImageProperty[] = [BackArrow, TabletObject, SocketPlacementObject];

        if (gameService.getPlayerSession().placedCable) {
            items.push(PoweredTabletObject);
            items = items.filter(item => item !== SocketPlacementObject, TabletObject);
        }

        if (gameService.getPlayerSession().finishedTablet) {
            items.push(OpenDoor);
            items = items.filter(item => item !== PoweredTabletObject);
        }
        return items;
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().finishedTablet) {
            // Text after finishing puzzle
            return new TextActionResult([
                "The lock is disabled.",
                "I can go outside now.",
            ]);
        }
        // Default text
        return new TextActionResult([
            "I need to disable that lock somehow.",
        ]);
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "GoBack") {
            // Go to the previous room (NorthHallwayBack)
            const room: Room = new NorthHallwayBack();

            // Set the current room to the previous room (NorthHallwayBack)
            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }

        return undefined;
    }
}
