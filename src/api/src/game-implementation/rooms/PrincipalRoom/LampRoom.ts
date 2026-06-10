import { Room } from "../../../game-base/gameObjects/Room";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { ImageProperty } from "../../ImageProperty";
import { PrincipalRoom } from "./PrincipalRoom";
import { gameService } from "../../../global";
import { PrincipalRoomBack } from "./PrincipalRoomBack";

export class LampRoom extends Room implements Simple {
    public static Alias: string = "lamp-room";

    public constructor() {
        super(LampRoom.Alias);
    }

    public name(): string {
        return "Lamp";
    }

    public images(): string[] {
        return ["principal_room/lamp"];
    }

    public itemProperties(): ImageProperty[] {
        if (gameService.getPlayerSession().talkedWithFiona2) {
            gameService.getPlayerSession().fionaDead = true;
        }
        const imageProperties: ImageProperty[] = [];
        if (gameService.getPlayerSession().lampLit) {
            imageProperties.push(new ImageProperty("", "lamp-lit", "light", -1, -1, 101, 1));
        }
        imageProperties.push(new ImageProperty("", "lamp", "light", 56, 0, 54));
        imageProperties.push(new ImageProperty("", "back-arrow", "go-back", 43, 100, 12));
        return imageProperties;
    }

    public characterProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];
        return imageProperties;
    }

    public simple(alias: string): ActionResult | undefined {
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
        else if (alias === "light") {
            gameService.getPlayerSession().lampLit = !gameService.getPlayerSession().lampLit;
        }
        return this.examine();
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([""]);
    }
}
