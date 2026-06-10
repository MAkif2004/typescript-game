import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Item } from "../../../game-base/gameObjects/Item";
import { gameService } from "../../../global";
import { Cut } from "../../actions/CutAction";

export class RopeObject extends Item implements Cut {
    public static readonly Alias: string = "RopeObject";

    public constructor() {
        super(RopeObject.Alias);
    }

    public name(): string {
        return "RopeObject";
    }

    public cut(): ActionResult | undefined {
        if (gameService.getPlayerSession().hand === "GlassShardItem") {
            // Cut the rope if player is holding the glass shard
            gameService.getPlayerSession().ropeCut = true;
            return new TextActionResult(["The rope is cut! I should be able to leave this toilet now."]);
        }
        return new TextActionResult([
            "The rope is too thick.",
            "I need to find something to cut it with.",
        ]);
    }
}
