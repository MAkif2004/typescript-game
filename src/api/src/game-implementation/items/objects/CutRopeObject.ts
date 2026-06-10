import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Item } from "../../../game-base/gameObjects/Item";
import { ObjectUseless } from "../../actions/ObjectUselessAction";

/**
 * Represents the rope in the school bathroom after it has been cut
 * @see RopeObject
 */
export class CutRopeObject extends Item implements ObjectUseless {
    public static readonly Alias: string = "CutRopeObject";

    public constructor() {
        super(CutRopeObject.Alias);
    }

    public name(): string {
        return "CutRopeObject";
    }

    public objectUseless(): ActionResult | undefined {
        // Tell the player this object is useless
        return new TextActionResult(["I can't do anything with this anymore."]);
    }
}
