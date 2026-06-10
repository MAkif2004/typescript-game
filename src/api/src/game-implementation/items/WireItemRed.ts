import { Item } from "../../game-base/gameObjects/Item";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { gameService } from "../../global";
import { Cut } from "../actions/CutAction";

export class WireItemRed extends Item implements Cut {
    public static readonly Alias: string = "RedWireItem";

    public constructor() {
        super(WireItemRed.Alias);
    }

    public name(): SyncOrAsync<string> {
        return this.alias;
    }

    public cut(): ActionResult | undefined {
        gameService.getPlayerSession().cutRedWire = true;
        gameService.getPlayerSession().panicPoints = gameService.getPlayerSession().panicPoints - 20;
        return new TextActionResult(["That was the wrong one........ Oh well"]);
    }
}
