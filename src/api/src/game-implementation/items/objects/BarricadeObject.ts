import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Item } from "../../../game-base/gameObjects/Item";
import { gameService } from "../../../global";
import { Destroy } from "../../actions/DestroyAction";

export class BarricadeObject extends Item implements Destroy {
    public static readonly Alias: string = "BarricadeObject";

    public constructor() {
        super(BarricadeObject.Alias);
    }

    public name(): string {
        return "BarricadeObject";
    }

    public destroy(): ActionResult | undefined {
        if (gameService.getPlayerSession().hand === "HammerItem") {
            // Destroy the barricade if player is holding the hammer
            gameService.getPlayerSession().brokeBarricade = true;
            return new TextActionResult(["I destroyed the barricade! I can go to the next room now."]);
        }
        return new TextActionResult([
            "The barricade is too sturdy.",
            "I need to find something powerful to destroy it with.",
        ]);
    }
}
