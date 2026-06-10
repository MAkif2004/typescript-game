import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Item } from "../../../game-base/gameObjects/Item";
import { Room } from "../../../game-base/gameObjects/Room";
import { gameService } from "../../../global";
import { EndGame } from "../../actions/EndGameAction";
import { EndRoom } from "../../rooms/EndRoom";

export class Car extends Item implements EndGame {
    public static readonly Alias: string = "Car";

    public constructor() {
        super(Car.Alias);
    }

    public name(): string {
        return "Car";
    }

    public endGame(): ActionResult | undefined {
        if (gameService.getPlayerSession().hand === "CarKey") {
            // Go back to cafe room for now
            const room: Room = new EndRoom();

            // Set the current room to the cafe room
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        return new TextActionResult([
            "The car doors are locked.",
            "I need to find a car key.",
        ]);
    }
}
