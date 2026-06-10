import { Item } from "../../game-base/gameObjects/Item";
import { Examine } from "../../game-base/actions/ExamineAction";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { PickUp } from "../actions/PickUpAction";
import { gameService } from "../../global";

export class WaterItem extends Item implements Examine, PickUp {
    public static readonly Alias: string = "WaterItem";

    public constructor() {
        super(WaterItem.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "Water";
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().drankWater) {
            return new TextActionResult(["The glass of water is EMPTY"]);
        }
        return new TextActionResult(["The glass of water is FULL"]);
    }

    public pickUp(): ActionResult | undefined {
        gameService.getPlayerSession().pickedUpWater = true;
        return new TextActionResult(["*You picked up the water*"]);
    }
}
