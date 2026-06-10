import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { PickUp } from "../actions/PickUpAction";

export class CableItem extends Item implements PickUp {
    public static readonly Alias: string = "CableItem";

    public constructor() {
        super(CableItem.Alias);
    }

    public name(): string {
        return "Cable";
    }

    public pickUp(): ActionResult | undefined {
        //  Add item to inventory after picking it up
        gameService.getPlayerSession().inventory.push("CableItem");
        return new TextActionResult(["A long powercable. I can charge something with this."]);
    }
}
