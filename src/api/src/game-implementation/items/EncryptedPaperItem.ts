import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { ObjectUseless } from "../actions/ObjectUselessAction";
import { PickUp } from "../actions/PickUpAction";

export class EncryptedPaperItem extends Item implements ObjectUseless, PickUp {
    public static readonly Alias: string = "EncryptedPaperItem";

    public constructor() {
        super(EncryptedPaperItem.Alias);
    }

    public name(): string {
        return "EncryptedPaperItem";
    }

    public objectUseless(): ActionResult | undefined {
        // Tell the player this object is useless
        return new TextActionResult(["This paper has no use."]);
    }

    public pickUp(): ActionResult | undefined {
        // Pick up encrypted paper
        gameService.getPlayerSession().inventory.push("EncryptedPaperItem");
        return new TextActionResult(["I think this paper might be useful."]);
    }
}
