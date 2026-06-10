import { Item } from "../../game-base/gameObjects/Item";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { gameService } from "../../global";
import { Cut } from "../actions/CutAction";
import { PlayerSession } from "../types";

export class WireItemGreen extends Item implements Cut {
    public static readonly Alias: string = "GreenWireItem";

    public constructor() {
        super(WireItemGreen.Alias);
    }

    public name(): SyncOrAsync<string> {
        return this.alias;
    }

    public cut(): ActionResult | undefined {
        const session: PlayerSession = gameService.getPlayerSession();

        session.cutGreenWire = true;
        session.cafeteriaDoorOpen = true;
        return new TextActionResult(["I think this is the right one. The door should be open now."]);
    }
}
