import { Item } from "../../game-base/gameObjects/Item";
import { PickUp } from "../actions/PickUpAction";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { gameService } from "../../global";
import { PlayerSession } from "../types";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { HeldItemUsable } from "../actions/UseHeldItemAction";

export class FlashlightItem extends Item implements PickUp, HeldItemUsable {
    public static readonly Alias: string = "Flashlight";

    public constructor() {
        super(FlashlightItem.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "Flashlight";
    }

    public pickUp(): ActionResult | undefined {
        const session: PlayerSession = gameService.getPlayerSession();
        session.inventory.push("Flashlight");

        if (session.inventory.indexOf("BatteryItem") !== -1) {
            return new TextActionResult(["A flashlight! It doesn't have a battery in it, but I could use the one I have to charge it."]);
        }
        else {
            return new TextActionResult(["A flashlight! I could use it if I had a battery..."]);
        }
    }

    public useHeld(heldItem: Item): ActionResult | undefined {
        const session: PlayerSession = gameService.getPlayerSession();

        if (heldItem.alias === "BatteryItem" && !session.flashlightCharged) {
            session.flashlightCharged = true;

            // Remove the battery from the inventory.
            const batteryIndex: number = session.inventory.indexOf("BatteryItem");
            if (batteryIndex !== -1) {
                session.inventory.splice(batteryIndex, 1);
            }

            return new TextActionResult(["The flashlight is now working!"]);
        }

        return undefined;
    }
}
