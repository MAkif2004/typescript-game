import { Item } from "../../game-base/gameObjects/Item";
import { Examine } from "../../game-base/actions/ExamineAction";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Nothing } from "../actions/NothingAction";

export class EmptyItem extends Item implements Examine, Nothing {
    public static readonly Alias: string = "EmptyItem";

    public constructor() {
        super(EmptyItem.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "EmptyItem";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([""]);
    }

    public nothing(): ActionResult | undefined {
        return new TextActionResult([""]);
    }
}
