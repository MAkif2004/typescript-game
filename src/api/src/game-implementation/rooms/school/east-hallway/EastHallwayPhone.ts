import { Room } from "../../../../game-base/gameObjects/Room";
import { ActionResult } from "../../../../game-base/actionResults/ActionResult";
import { Simple } from "../../../../game-base/actions/SimpleAction";
import { EastHallwayRoom } from "./EastHallwayRoom";
import { gameService } from "../../../../global";
import { ImageProperty } from "../../../ImageProperty";
import { TextActionResult } from "../../../../game-base/actionResults/TextActionResult";
import { GameObject } from "../../../../game-base/gameObjects/GameObject";
import { PhoneItem } from "../../../items/PhoneItem";

export class EastHallwayPhone extends Room implements Simple {
    public static readonly Alias: string = "east-hallway-phone";

    public constructor() {
        super(EastHallwayPhone.Alias);
    }

    public images(): SyncOrAsync<string[]> {
        return ["school/east-hallway/phone"];
    }

    public itemProperties(): ImageProperty[] {
        const items: ImageProperty[] = [
            new ImageProperty("", "back-arrow", "go-back", 43, 87, 12),
            new ImageProperty("", "east-hallway/public-phone-sign", "inspect-sign", 40, 8, 32),
            new ImageProperty("", "east-hallway/sticky-note", "inspect-sticky-note", 60, 46, 32),
        ];

        if (gameService.getPlayerSession().telephoneCharged && !gameService.getPlayerSession().copsCalled) {
            items.push(new ImageProperty("police-operator", "east-hallway/phone", "talk", 35, 38, 50));
        }
        else {
            items.push(new ImageProperty("phone", "east-hallway/phone", "examine", 35, 38, 50));
        }

        return items;
    }

    public objects(): SyncOrAsync<GameObject[]> {
        return [
            new PhoneItem(),
        ];
    }

    public examine(): ActionResult | undefined {
        return this.examineRoom();
    }

    public examineRoom(): ActionResult | undefined {
        return new TextActionResult(["A phone, perhaps I could use this if it still works."]);
    }

    public name(): SyncOrAsync<string> {
        return "East Hallway Phone";
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "go-back") {
            const room: EastHallwayRoom = new EastHallwayRoom();
            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examineRoom();
        }
        else if (alias === "inspect-sign") {
            return new TextActionResult(["I wonder why they would even call it public?"]);
        }
        else if (alias === "inspect-sticky-note") {
            return new TextActionResult([
                "You can make out some faded text on this hastily scribbled sticky note:",
                "Whoever decided to buy a phone that runs on batteries is FIRED! Half the time when I try to make a call the cursed thing" +
                "isn't even charged!",
            ]);
        }

        return undefined;
    }
}
