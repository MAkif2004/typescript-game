import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Item } from "../../../game-base/gameObjects/Item";
import { gameService } from "../../../global";
import { CutBox } from "../../actions/CutOpen";

export class BoxWithGun extends Item implements CutBox {
    public static readonly Alias: string = "BoxWithGun";

    public constructor() {
        super(BoxWithGun.Alias);
    }

    public name(): string {
        return "BoxWithGun";
    }

    public cutOpen(): ActionResult | undefined {
        if (gameService.getPlayerSession().hand === "KnifeItem") {
            // Open de doos als de speler het mes in de hand heeft
            gameService.getPlayerSession().boxWithGunOpened = true;
            return new TextActionResult(["You cut open the box with the knife and found a gun inside."]);
        }
        return new TextActionResult([
            "The box is sealed tightly.",
            "I need something sharp to cut it open.",
        ]);
    }
}
