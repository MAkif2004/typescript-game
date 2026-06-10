import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { Item } from "../../../game-base/gameObjects/Item";
import { Room } from "../../../game-base/gameObjects/Room";
import { gameService } from "../../../global";
import { ChangeRoom } from "../../actions/ChangeRoomAction";
import { SchoolBathroomMonitor } from "../../rooms/school/viewpoints/SchoolBathroomMonitor";

export class MonitorObject extends Item implements ChangeRoom {
    public static readonly Alias: string = "MonitorObject";

    public constructor() {
        super(MonitorObject.Alias);
    }

    public name(): string {
        return "MonitorObject";
    }

    public changeRoom(): ActionResult | undefined {
        // Go to zoomed in monitor (SchoolBathroomMonitor)
        const room: Room = new SchoolBathroomMonitor();

        // Set the current room to the zoomed in monitor room
        gameService.getPlayerSession().currentRoom = room.alias;

        return room.examine();
    }
}
