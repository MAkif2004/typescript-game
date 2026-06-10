import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { PickUp } from "../actions/PickUpAction";

export class EraserItem extends Item implements PickUp {
    public static readonly Alias: string = "EraserItem";

    public constructor() {
        super(EraserItem.Alias);
    }

    public name(): string {
        return "Eraser";
    }

    public pickUp(): ActionResult | undefined {
        //  Add item to inventory after picking it up
        gameService.getPlayerSession().inventory.push("EraserItem");
        return new TextActionResult(["A eraser! This might come in handy."]);
    }
}
