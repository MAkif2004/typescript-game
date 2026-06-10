import { Room } from "../../../game-base/gameObjects/Room";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { ImageProperty } from "../../ImageProperty";
import { gameService } from "../../../global";
import { PrincipalRoom } from "./PrincipalRoom";
import { PrincipalRoomBack } from "./PrincipalRoomBack";
import { NorthHallwayBack } from "../school/NorthHallwayBack";
import { NorthHallwayFront } from "../school/NorthHallwayFront";

export class PrincipalToWestHallDoor extends Room implements Simple {
    public static Alias: string = "principal-to-west-hall-door";

    public constructor() {
        super(PrincipalToWestHallDoor.Alias);
    }

    public name(): string {
        return "Door";
    }

    public images(): string[] {
        return ["principal_room/principal-northhall-door"];
    }

    public itemProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];
        if (gameService.getPlayerSession().principalToNorthHallDoorOpen) {
            imageProperties.push(new ImageProperty("", "principal-northhall-door-open", "goto-north-hallway", 0, 0, 100));
        }
        else {
            imageProperties.push(new ImageProperty("", "principal-northhall-door-shut", "open-ne-noor", 13, 0, 100));
        }
        imageProperties.push(new ImageProperty("", "back-arrow", "go-back", 43, 100, 12));
        return imageProperties;
    }

    public characterProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];
        return imageProperties;
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "goto-north-hallway") {
            const room: Room = new NorthHallwayBack();
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        if (alias === "go-back") {
            if (gameService.getPlayerSession().wasInPrincipalRoom) {
                const room: Room = new PrincipalRoom();
                gameService.getPlayerSession().currentRoom = room.alias;
                return room.examine();
            }
            const room: Room = new PrincipalRoomBack();
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        else if (alias === "open-ne-noor") {
            if (gameService.getPlayerSession().hand === "SolidBreakingKeyItem") {
                const inventory: string[] = gameService.getPlayerSession().inventory;
                const index: number = inventory.indexOf("SolidBreakingKeyItem"); // Find the index of "test"

                if (index !== -1) {
                    inventory[index] = "BrokenKeyItem"; // Replace "test" with "test2"
                }
                gameService.getPlayerSession().principalKeyBroke = true;
                return new TextActionResult(["The key doesn't fit!?"]);
            }
            else if (gameService.getPlayerSession().hand === "SolidKeyItem") {
                gameService.getPlayerSession().principalToNorthHallDoorOpen = true;
                const inventory: string[] = gameService.getPlayerSession().inventory;
                const index1: number = inventory.indexOf("SolidKeyItem"); // Find the index of "potion"
                const index2: number = inventory.indexOf("BrokenKeyItem"); // Find the index of "potion"

                if (index1 !== -1) {
                    inventory.splice(index1, 1); // Remove 1 item at the found index
                }
                if (index2 !== -1) {
                    inventory.splice(index2, 1); // Remove 1 item at the found index
                }

                gameService.getPlayerSession().inventory = inventory;
                return new TextActionResult(["Finally opened the door!"]);
            }
            else if (gameService.getPlayerSession().hand === "BrokenKeyItem") {
                return new TextActionResult(["I can't open the door with this broken key of course"]);
            }
            else {
                return new TextActionResult(["I need a key to open this door"]);
            }
        }
        else if (alias === "goto-north-hallway") {
            const room: Room = new NorthHallwayFront();
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        return this.examine();
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([""]);
    }
}
