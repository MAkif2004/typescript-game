import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { PickUp } from "../actions/PickUpAction";

export class BatteryItem extends Item implements PickUp {
    public static readonly Alias: string = "BatteryItem";

    public constructor() {
        super(BatteryItem.Alias);
    }

    public pickUp(): ActionResult | undefined {
        gameService.getPlayerSession().pickedUpBattery = true;
        gameService.getPlayerSession().inventory.push("BatteryItem");
        return new TextActionResult(["A battery! I can use this to charge up something."]);
    }

    public name(): string {
        return "Battery";
    }
}
