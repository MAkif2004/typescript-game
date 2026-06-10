import { Item } from "../../game-base/gameObjects/Item";
import { Examine } from "../../game-base/actions/ExamineAction";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { gameService } from "../../global";
import { PlayerSession } from "../types";

export class PhoneItem extends Item implements Examine {
    public static readonly Alias: string = "phone";

    public constructor() {
        super(PhoneItem.Alias);
    }

    public examine(): ActionResult | undefined {
        const session: PlayerSession = gameService.getPlayerSession();
        let telephoneHasBattery: boolean = session.telephoneCharged;
        const phoneAlreadyUsed: boolean = session.copsCalled;

        const batteryIndex: number = session.inventory.indexOf("BatteryItem");
        if (!telephoneHasBattery && session.hand === "BatteryItem" && batteryIndex !== -1) {
            if (phoneAlreadyUsed) {
                return new TextActionResult(["The old battery is stuck in there and cannot be replaced."]);
            }

            // Use the battery
            session.inventory.splice(batteryIndex, 1);
            session.hand = "Empty";

            telephoneHasBattery = true;
            session.telephoneCharged = true;
        }

        let text: string;
        if (phoneAlreadyUsed) {
            text = "The phone is no longer responsive, indicating that the battery has been used up.";
        }
        else if (telephoneHasBattery) {
            text = "After putting in the battery, you can now hear a slight hum coming from the receiver.";
        }
        else {
            text = "Upon closer inspection, it appears to have an empty slot where a battery can fit.";
        }

        return new TextActionResult([
            "The phone is coated in a thick layer of dust. It's clear that this hasn't been used for a while, " +
            "the landline however appears to be in great shape.",
            text,
        ]);
    }

    public name(): SyncOrAsync<string> {
        return "Phone";
    }
}
