import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { PickUp } from "../actions/PickUpAction";

export class GlassShardItem extends Item implements PickUp {
    public static readonly Alias: string = "GlassShardItem";

    public constructor() {
        super(GlassShardItem.Alias);
    }

    public name(): string {
        return "Glasshard";
    }

    public pickUp(): ActionResult | undefined {
        //  Add item to inventory after picking it up
        gameService.getPlayerSession().inventory.push("GlassShardItem");
        return new TextActionResult(["A sharp glass shard! I can cut something with this."]);
    }
}
