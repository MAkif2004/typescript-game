import { Item } from "../../game-base/gameObjects/Item";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { gameService } from "../../global";
import { Open } from "../actions/OpenAction";
import { Close } from "../actions/CloseAction";

export class CafeteriaClosetItem extends Item implements Open, Close {
    public static readonly Alias: string = "CafeteriaClosetItem";

    public constructor() {
        super(CafeteriaClosetItem.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "CafeteriaCloset";
    }

    public open(): ActionResult | undefined {
        gameService.getPlayerSession().cafeteriaClosetOpened = true;
        return new TextActionResult(["SOMEONE'S IN HERE!"]);
    }

    public close(): ActionResult | undefined {
        gameService.getPlayerSession().cafeteriaClosetOpened = false;
        return new TextActionResult([""]);
    }
}
