import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { Item } from "../../../game-base/gameObjects/Item";
import { Room } from "../../../game-base/gameObjects/Room";
import { gameService } from "../../../global";
import { ChangeRoom } from "../../actions/ChangeRoomAction";
import { CafeRoom } from "../../rooms/CafeRoom/CafeRoom";

export class Stairs extends Item implements ChangeRoom {
    public static readonly Alias: string = "Stairs";

    public constructor() {
        super(Stairs.Alias);
    }

    public name(): string {
        return "Stairs";
    }

    public changeRoom(): ActionResult | undefined {
        const room: Room = new CafeRoom();

        gameService.getPlayerSession().currentRoom = room.alias;
        return room.examine();
    }
}
