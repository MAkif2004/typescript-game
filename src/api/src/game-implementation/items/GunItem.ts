import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { PickUp } from "../actions/PickUpAction";

export class GunItem extends Item implements PickUp {
    public static readonly Alias: string = "GunItem";

    public constructor() {
        super(GunItem.Alias);
    }

    public name(): string {
        return "Gun";
    }

    public images(): string[] {
        return ["items/Gun"];
    }

    public pickUp(): ActionResult | undefined {
        gameService.getPlayerSession().pickedUpGun = true;
        gameService.getPlayerSession().inventory.push("GunItem");
        return new TextActionResult(["You picked up the gun"]);
    }
}
