import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Item } from "../../../game-base/gameObjects/Item";
import { gameService } from "../../../global";
import { SwitchPageActionResult } from "../../actionResults/SwitchPageActionResult";
import { ChangeRoom } from "../../actions/ChangeRoomAction";

export class TabletObject extends Item implements ChangeRoom {
    public static readonly Alias: string = "TabletObject";

    public constructor() {
        super(TabletObject.Alias);
    }

    public name(): string {
        return "TabletObject";
    }

    public changeRoom(): ActionResult | undefined {
        if (gameService.getPlayerSession().placedCable) {
            return new SwitchPageActionResult("tablet");
        }
        return new TextActionResult(["I need to power the tablet."]);
    }
}
