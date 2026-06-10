import { Room } from "../../../../game-base/gameObjects/Room";
import { ActionResult } from "../../../../game-base/actionResults/ActionResult";
import { Simple } from "../../../../game-base/actions/SimpleAction";
import { EastHallwayPhone } from "./EastHallwayPhone";
import { gameService } from "../../../../global";
import { ImageProperty } from "../../../ImageProperty";
import { TextActionResult } from "../../../../game-base/actionResults/TextActionResult";
import { EastHallwayPrincipalDoor } from "./EastHallwayPrincipalDoor";
import { EastHallwayBasementDoor } from "./EastHallwayBasementDoor";
import { CafeteriaRoom } from "../../CafeteriaRoom/CafeteriaRoom";
import { PrincipalRoom } from "../../PrincipalRoom/PrincipalRoom";

export class EastHallwayRoom extends Room implements Simple {
    public static readonly Alias: string = "east-hallway";

    public constructor() {
        super(EastHallwayRoom.Alias);
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([]);
    }

    public examineRoom(): ActionResult | undefined {
        return new TextActionResult(["I'm making good progress, but now I'm stuck in yet another hallway."]);
    }

    public name(): SyncOrAsync<string> {
        return "East Hallway";
    }

    public images(): SyncOrAsync<string[]> {
        return ["school/east-hallway/east-hallway"];
    }

    public itemProperties(): ImageProperty[] {
        const images: ImageProperty[] = [
            new ImageProperty("", "back-arrow", "go-back", 43, 87, 12),
            new ImageProperty("", "east-hallway/phone-hallway", "click-phone", 60, 33, 30),
            new ImageProperty("", "east-hallway/basement-door-sign", "inspect-basement-sign", 32, 37, 9),
            new ImageProperty("", "east-hallway/basement-door", "go-to-basement-door", 32, 46, 22),
        ];

        if (gameService.getPlayerSession().principalDoorBroken) {
            images.push(new ImageProperty("", "east-hallway/principals-door-unlocked", "go-to-principals-room", 0, 44, 50));
        }
        else {
            images.push(new ImageProperty("", "east-hallway/principals-door-locked", "go-to-principals-room", 0, 44, 50));
        }

        if (gameService.getPlayerSession().inventory.indexOf("Flashlight") === -1) {
            images.push(new ImageProperty("Flashlight", "east-hallway/flashlight-on-table", "PickUp", 71, 51, 25));
        }

        return images;
    }

    public simple(alias: string): ActionResult | undefined {
        switch (alias) {
            case "click-phone": {
                const phoneFocus: EastHallwayPhone = new EastHallwayPhone();
                gameService.getPlayerSession().currentRoom = phoneFocus.alias;

                return phoneFocus.examine();
            }
            case "go-to-principals-room": {
                if (gameService.getPlayerSession().principalDoorBroken) {
                    const principalRoom: PrincipalRoom = new PrincipalRoom();
                    gameService.getPlayerSession().currentRoom = principalRoom.alias;

                    return principalRoom.examine();
                }

                const principalDoorFocus: EastHallwayPrincipalDoor = new EastHallwayPrincipalDoor();
                gameService.getPlayerSession().currentRoom = principalDoorFocus.alias;

                return principalDoorFocus.examine();
            }
            case "go-to-basement-door": {
                const basementDoor: EastHallwayBasementDoor = new EastHallwayBasementDoor();
                gameService.getPlayerSession().currentRoom = basementDoor.alias;

                return basementDoor.examine();
            }
            case "inspect-basement-sign": {
                return new TextActionResult(["This door leads to the basement."]);
            }
            case "go-back": {
                const cafeteria: CafeteriaRoom = new CafeteriaRoom();
                gameService.getPlayerSession().currentRoom = cafeteria.alias;

                return cafeteria;
            }
            default: {
                return undefined;
            }
        }
    }
}
