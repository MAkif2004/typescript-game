import { Room } from "../../../game-base/gameObjects/Room";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { ImageProperty } from "../../ImageProperty";
import { PrincipalRoom } from "./PrincipalRoom";
import { gameService } from "../../../global";
import { PrincipalRoomBack } from "./PrincipalRoomBack";

export class EyeTestRoom extends Room implements Simple {
    public static Alias: string = "eye-test-room";

    public constructor() {
        super(EyeTestRoom.Alias);
    }

    public name(): string {
        return "Eye test";
    }

    public images(): string[] {
        return ["principal_room/eye-test-poster"];
    }

    public itemProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];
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
        return this.examine();
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([""]);
    }
}
