import { Item } from "../../game-base/gameObjects/Item";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { PickUp } from "../actions/PickUpAction";
import { gameService } from "../../global";

export class SolidKeyItem extends Item implements PickUp {
    public static readonly Alias: string = "SolidKeyItem";

    public constructor() {
        super(SolidKeyItem.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "SolidKey";
    }

    public pickUp(): ActionResult | undefined {
        gameService.getPlayerSession().pickedUpRadioKey = true;
        gameService.getPlayerSession().inventory.push("SolidKeyItem");
        return new TextActionResult(["*You picked up the key*"]);
    }
}
