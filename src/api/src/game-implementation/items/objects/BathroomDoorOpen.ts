import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { Item } from "../../../game-base/gameObjects/Item";
import { Room } from "../../../game-base/gameObjects/Room";
import { gameService } from "../../../global";
import { ChangeRoom } from "../../actions/ChangeRoomAction";
import { SchoolBathroom } from "../../rooms/school/SchoolBathroom";
import { WestHallway } from "../../rooms/school/WestHallwayBack";

export class BathroomDoorOpen extends Item implements ChangeRoom {
    public static readonly Alias: string = "BathroomDoorOpen";

    public constructor() {
        super(BathroomDoorOpen.Alias);
    }

    public name(): string {
        return "BathroomDoorOpen";
    }

    public changeRoom(): ActionResult | undefined {
        // Go to west hallway or back to bathroom depending on the room you're in
        if (gameService.getPlayerSession().currentRoom === "school-bathroom") {
            const room: Room = new WestHallway();

            // Set the current room to the west hallway
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }

        const room: Room = new SchoolBathroom();

        // Set the current room to the school bathroom
        gameService.getPlayerSession().currentRoom = room.alias;
        return room.examine();
    }
}
