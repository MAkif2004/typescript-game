import { Action } from "../../game-base/actions/Action";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { Item } from "../../game-base/gameObjects/Item";

/**
 * An interface for items that can be used in the hotbar by clicking on them with another item.
 */
@Interface
export abstract class HeldItemUsable {
    /**
     * @param heldItem The previously held item.
     */
    public abstract useHeld(heldItem: Item): ActionResult | undefined;
}

export class UseHeldItemAction extends Action {
    public static readonly Alias: string = "UseHeldItem";

    public constructor() {
        super(UseHeldItemAction.Alias, false);
    }

    public execute(_alias: string, gameObjects: GameObject[]): ActionResult | undefined {
        if (gameObjects.length === 2 && gameObjects[0] instanceof Item && gameObjects[1].instanceOf(HeldItemUsable)) {
            return gameObjects[1].useHeld(gameObjects[0]);
        }

        return undefined;
    }

    public name(): SyncOrAsync<string> {
        return this.alias;
    }
}
