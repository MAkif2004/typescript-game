import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { PickUp } from "../actions/PickUpAction";

export class BlueprintItem extends Item implements PickUp {
    public static readonly Alias: string = "BlueprintItem";

    public constructor() {
        super(BlueprintItem.Alias);
    }

    public name(): string {
        return "BlueprintItem";
    }

    public pickUp(): ActionResult | undefined {
        // Enable the map function once blueprint is picked up
        gameService.getPlayerSession().blueprint = true;
        return new TextActionResult(["A blueprint! I can use this as a map."]);
    }
}
