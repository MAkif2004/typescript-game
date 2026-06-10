import { Room } from "../../../game-base/gameObjects/Room";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Action } from "../../../game-base/actions/Action";
import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { GameObject } from "../../../game-base/gameObjects/GameObject";

export class CafeToiletRoom extends Room {
    public examineRoom(): ActionResult | undefined {
        return undefined;
    }

    public static Alias: string = "cafe-toilet";

    public constructor() {
        super(CafeToiletRoom.Alias);
    }

    public name(): string {
        return "CafeToilet";
    }

    public images(): string[] {
        return ["cafe_room/bg"];
    }

    public objects(): GameObject[] {
        return [];
    }

    public actions(): Action[] {
        return [];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["Cafe toilet"]);
    }
}
