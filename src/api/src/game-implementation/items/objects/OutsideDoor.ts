import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { Item } from "../../../game-base/gameObjects/Item";
import { Room } from "../../../game-base/gameObjects/Room";
import { gameService } from "../../../global";
import { ChangeRoom } from "../../actions/ChangeRoomAction";
import { Outside } from "../../rooms/school/Outside";

export class OutsideDoor extends Item implements ChangeRoom {
    public static readonly Alias: string = "OutsideDoor";

    public constructor() {
        super(OutsideDoor.Alias);
    }

    public name(): string {
        return "OutsideDoor";
    }

    public changeRoom(): ActionResult | undefined {
        // Go outside
        const room: Room = new Outside();

        // Set the current room to outside
        gameService.getPlayerSession().currentRoom = room.alias;
        return room.examine();
    }
}
