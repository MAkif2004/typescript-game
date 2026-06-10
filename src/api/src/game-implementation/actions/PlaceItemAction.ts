import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { ActionResult } from "../../game-base/actionResults/ActionResult";

@Interface
export abstract class PlaceItem {
    public abstract placeItem(): ActionResult | undefined;
}

export class PlaceItemAction extends Action {
    public static readonly Alias: string = "PlaceItem";

    public constructor() {
        super(PlaceItemAction.Alias, true);
    }

    public name(): string {
        return "PlaceItem";
    }

    public execute(_alias: string, gameObjects: GameObject[]): ActionResult | undefined {
        const gameObject: GameObject = gameObjects[0];

        if (gameObject.instanceOf(PlaceItem)) {
            return gameObject.placeItem();
        }

        return undefined;
    }
}
