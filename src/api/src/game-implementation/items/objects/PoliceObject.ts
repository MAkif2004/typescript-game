import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { Item } from "../../../game-base/gameObjects/Item";
import { Room } from "../../../game-base/gameObjects/Room";
import { gameService } from "../../../global";
import { EndGame } from "../../actions/EndGameAction";
import { EndRoom } from "../../rooms/EndRoom";

export class Police extends Item implements EndGame {
    public static readonly Alias: string = "Police";

    public constructor() {
        super(Police.Alias);
    }

    public name(): string {
        return "Police";
    }

    public endGame(): ActionResult | undefined {
        const room: Room = new EndRoom();

        gameService.getPlayerSession().currentRoom = room.alias;
        return room.examine();
    }
}
