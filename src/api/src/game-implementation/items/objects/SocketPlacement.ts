import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Item } from "../../../game-base/gameObjects/Item";
import { gameService } from "../../../global";
import { PlaceItem } from "../../actions/PlaceItemAction";

export class SocketPlacement extends Item implements PlaceItem {
    public static readonly Alias: string = "SocketPlacement";

    public constructor() {
        super(SocketPlacement.Alias);
    }

    public name(): string {
        return "socket placement";
    }

    public placeItem(): ActionResult | undefined {
        if (gameService.getPlayerSession().hand === "CableItem") {
            // Place the cable if the player has it in its hands
            gameService.getPlayerSession().placedCable = true;
            gameService.getPlayerSession().hand = "Empty";

            // Delete CableItem after placing it
            const inventory: string[] = gameService.getPlayerSession().inventory;
            gameService.getPlayerSession().inventory = inventory.filter(item => item !== "CableItem");
            return new TextActionResult([
                "I powered the tablet.",
                "Let's see if I can disable that lock.",
            ]);
        }

        return new TextActionResult(["I need to find a cable that fits in this socket."]);
    }
}
