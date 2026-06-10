import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { PickUp } from "../actions/PickUpAction";

export class HammerItem extends Item implements PickUp {
    public static readonly Alias: string = "HammerItem";

    public constructor() {
        super(HammerItem.Alias);
    }

    public name(): string {
        return "Hammer";
    }

    public images(): string[] {
        return ["items/HammerItem"];
    }

    public pickUp(): ActionResult | undefined {
        gameService.getPlayerSession().pickedUpHammer = true;
        gameService.getPlayerSession().inventory.push("HammerItem");
        return new TextActionResult(["You picked up the hammer"]);
    }
}
