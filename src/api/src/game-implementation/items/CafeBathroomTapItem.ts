import { Item } from "../../game-base/gameObjects/Item";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { gameService } from "../../global";
import { Open } from "../actions/OpenAction";
import { Close } from "../actions/CloseAction";

export class CafeBathroomTapItem extends Item implements Open, Close {
    public static readonly Alias: string = "CafeBathroomTapItem";

    public constructor() {
        super(CafeBathroomTapItem.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "CafeBathroomTap";
    }

    public open(): ActionResult | undefined {
        if (gameService.getPlayerSession().drankCoffee) {
            gameService.getPlayerSession().blackOut = true;
            return new TextActionResult(["..."]);
        }
        gameService.getPlayerSession().waterTapOpen = true;
        return new TextActionResult([""]);
    }

    public close(): ActionResult | undefined {
        gameService.getPlayerSession().waterTapOpen = false;
        return new TextActionResult([""]);
    }
}
