import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { PickUp } from "../actions/PickUpAction";

export class KnifeItem extends Item implements PickUp {
    public static readonly Alias: string = "KnifeItem";

    public constructor() {
        super(KnifeItem.Alias);
    }

    public name(): string {
        return "Knife";
    }

    public images(): string[] {
        return ["items/Knife"];
    }

    public pickUp(): ActionResult | undefined {
        gameService.getPlayerSession().pickedUpKnife = true;
        gameService.getPlayerSession().inventory.push("KnifeItem");
        return new TextActionResult(["You picked up the knife"]);
    }
}
