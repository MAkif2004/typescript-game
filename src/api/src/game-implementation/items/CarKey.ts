import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { PickUp } from "../actions/PickUpAction";

export class CarKey extends Item implements Examine, PickUp {
    public static readonly Alias: string = "CarKey";

    public constructor() {
        super(CarKey.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "CarKey";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["A car key"]);
    }

    public pickUp(): ActionResult | undefined {
        gameService.getPlayerSession().pickedUpCarKey = true;
        gameService.getPlayerSession().inventory.push("CarKey");
        return new TextActionResult(["A car key! I think there is a car outside."]);
    }
}
