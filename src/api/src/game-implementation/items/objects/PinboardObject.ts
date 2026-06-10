import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { Item } from "../../../game-base/gameObjects/Item";
import { Room } from "../../../game-base/gameObjects/Room";
import { gameService } from "../../../global";
import { ChangeRoom } from "../../actions/ChangeRoomAction";
import { WestHallwayPinboard } from "../../rooms/school/viewpoints/WestHallwayPinboard";

export class PinboardObject extends Item implements ChangeRoom {
    public static readonly Alias: string = "PinboardObject";

    public constructor() {
        super(PinboardObject.Alias);
    }

    public name(): string {
        return "Pinboard object";
    }

    public changeRoom(): ActionResult | undefined {
        // Go to zoomed in pinboard (WestHallwayPinboard)
        const room: Room = new WestHallwayPinboard();

        // Set the current room to the zoomed in pinboard room (WestHallwayPinboard)
        gameService.getPlayerSession().currentRoom = room.alias;

        return room.examine();
    }
}
