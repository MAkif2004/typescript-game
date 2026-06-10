import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Item } from "../../../game-base/gameObjects/Item";
import { gameService } from "../../../global";
import { PlaceItem } from "../../actions/PlaceItemAction";

export class PaperPlacement extends Item implements PlaceItem {
    public static readonly Alias: string = "PaperPlacement";

    public constructor() {
        super(PaperPlacement.Alias);
    }

    public name(): string {
        return "paper placement";
    }

    public placeItem(): ActionResult | undefined {
        if (gameService.getPlayerSession().hand === "EncryptedPaperItem") {
            // Place the paper if the player has it in its hands
            gameService.getPlayerSession().placedPaper = true;
            gameService.getPlayerSession().hand = "Empty";

            // Delete EncryptedPaperItem after placing it
            const inventory: string[] = gameService.getPlayerSession().inventory;
            gameService.getPlayerSession().inventory = inventory.filter(item => item !== "EncryptedPaperItem");
            return new TextActionResult([
                "The paper is now firm.",
                "The scribbles at the bottom seem to be made with a pencil...",
            ]);
        }

        return new TextActionResult(["I don't think it's meant for this."]);
    }
}
