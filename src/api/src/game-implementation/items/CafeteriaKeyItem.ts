import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { PickUp } from "../actions/PickUpAction";

export class CafeteriaKeyItem extends Item implements PickUp {
    public static readonly Alias: string = "CafeteriaKeyItem";

    public constructor() {
        super(CafeteriaKeyItem.Alias);
    }

    public name(): string {
        return "CafeteriaKey";
    }

    public pickUp(): ActionResult | undefined {
        //  Add item to inventory after picking it up
        gameService.getPlayerSession().inventory.push("CafeteriaKeyItem");
        gameService.getPlayerSession().pickedUpCafeteriaKey = true;
        return new TextActionResult(["Now I can open the closet"]);
    }
}
