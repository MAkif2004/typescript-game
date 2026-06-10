import { Item } from "../../game-base/gameObjects/Item";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { PickUp } from "../actions/PickUpAction";
import { gameService } from "../../global";

export class SolidBreakingKeyItem extends Item implements PickUp {
    public static readonly Alias: string = "SolidBreakingKeyItem";

    public constructor() {
        super(SolidBreakingKeyItem.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "SolidBreakingKey";
    }

    public pickUp(): ActionResult | undefined {
        gameService.getPlayerSession().pickedUpBreakingKey = true;
        gameService.getPlayerSession().inventory.push("SolidBreakingKeyItem");
        return new TextActionResult(["*You picked up the key*"]);
    }
}
