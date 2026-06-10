import { Item } from "../../game-base/gameObjects/Item";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { gameService } from "../../global";
import { Open } from "../actions/OpenAction";
import { Close } from "../actions/CloseAction";

export class TableDrawerItem extends Item implements Open, Close {
    public static readonly Alias: string = "TableDrawerItem";

    public constructor() {
        super(TableDrawerItem.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "TableDrawer";
    }

    public open(): ActionResult | undefined {
        gameService.getPlayerSession().tableDoorIsOpen = true;
        if (gameService.getPlayerSession().cafeteriaTableHasItem) {
            return new TextActionResult(["A key!"]);
        }
        return new TextActionResult([""]);
    }

    public close(): ActionResult | undefined {
        gameService.getPlayerSession().tableDoorIsOpen = false;
        return new TextActionResult([""]);
    }
}
