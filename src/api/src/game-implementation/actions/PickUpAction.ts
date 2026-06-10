import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { ActionResult } from "../../game-base/actionResults/ActionResult";

@Interface
export abstract class PickUp {
    public abstract pickUp(): ActionResult | undefined;
}

export class PickUpAction extends Action {
    public static readonly Alias: string = "PickUp";

    public constructor() {
        super(PickUpAction.Alias, true);
    }

    public name(): string {
        return "Pickup";
    }

    public execute(_alias: string, gameObjects: GameObject[]): ActionResult | undefined {
        const gameObject: GameObject = gameObjects[0];

        if (gameObject.instanceOf(PickUp)) {
            return gameObject.pickUp();
        }

        return undefined;
    }
}
