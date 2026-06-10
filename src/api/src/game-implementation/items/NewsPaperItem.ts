import { Item } from "../../game-base/gameObjects/Item";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Open } from "../actions/OpenAction";
import { Close } from "../actions/CloseAction";
import { gameService } from "../../global";

export class NewsPaperItem extends Item implements Open, Close {
    public static readonly Alias: string = "NewsPaperItem";

    public constructor() {
        super(NewsPaperItem.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "NewsPaper";
    }

    public open(): ActionResult | undefined {
        gameService.getPlayerSession().newsPaperOpen = true;
        gameService.getPlayerSession().baristaKnowsAvenge = true;
        if (gameService.getPlayerSession().talkedWithBarista) {
            return new TextActionResult([""]);
        }
        return new TextActionResult(["Most of these news I have already seen. And.. is that my sister on the headline? Don't worry, Sally, I WILL avenge you."]);
    }

    public close(): ActionResult | undefined {
        gameService.getPlayerSession().newsPaperOpen = false;
        return new TextActionResult([""]);
    }
}
