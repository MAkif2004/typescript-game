import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { Item } from "../../../game-base/gameObjects/Item";
import { Room } from "../../../game-base/gameObjects/Room";
import { gameService } from "../../../global";
import { ChangeRoom } from "../../actions/ChangeRoomAction";
import { WestHallwayCodelock } from "../../rooms/school/viewpoints/WestHallwayCodelock";

export class CodelockObject extends Item implements ChangeRoom {
    public static readonly Alias: string = "CodelockObject";

    public constructor() {
        super(CodelockObject.Alias);
    }

    public name(): string {
        return "CodelockObject";
    }

    public changeRoom(): ActionResult | undefined {
        // Go to the codelock viewpoint (WestHallwayCodelock)
        const room: Room = new WestHallwayCodelock();

        // Set the current room to the codelock viewpoint (WestHallwayCodelock)
        gameService.getPlayerSession().currentRoom = room.alias;
        return room.examine();
    }
}
