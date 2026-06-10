import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { PickUp } from "../actions/PickUpAction";

export class ScrewDriverItem extends Item implements PickUp {
    public static readonly Alias: string = "ScrewDriverItem";

    public constructor() {
        super(ScrewDriverItem.Alias);
    }

    public name(): string {
        return "ScrewDriver";
    }

    public pickUp(): ActionResult | undefined {
        //  Add item to inventory after picking it up
        gameService.getPlayerSession().inventory.push("ScrewDriverItem");
        gameService.getPlayerSession().pickedUpScrewDriver = true;
        return new TextActionResult(["I can use this"]);
    }
}
