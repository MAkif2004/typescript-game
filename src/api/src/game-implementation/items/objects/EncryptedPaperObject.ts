import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Item } from "../../../game-base/gameObjects/Item";
import { gameService } from "../../../global";
import { PlaceItem } from "../../actions/PlaceItemAction";

export class EncryptedPaperObject extends Item implements PlaceItem {
    public static readonly Alias: string = "EncryptedPaperObject";

    public constructor() {
        super(EncryptedPaperObject.Alias);
    }

    public name(): string {
        return "encrypted paper";
    }

    public placeItem(): ActionResult | undefined {
        if (gameService.getPlayerSession().hand === "EraserItem") {
            // Place the paper if the player has it in its hands
            gameService.getPlayerSession().decryptedPaper = true;
            return new TextActionResult([
                "I got rid of the scribbles.",
                "There seems to be a riddle on the piece of paper.",
            ]);
        }

        return new TextActionResult(["I don't think this will be helpful."]);
    }
}
