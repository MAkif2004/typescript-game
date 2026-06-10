import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { ActionResult } from "../../game-base/actionResults/ActionResult";

@Interface
export abstract class ObjectUseless {
    public abstract objectUseless(): ActionResult | undefined;
}

export class ObjectUselessAction extends Action {
    public static readonly Alias: string = "ObjectUseless";

    public constructor() {
        super(ObjectUselessAction.Alias, true);
    }

    public name(): string {
        return "ObjectUseless";
    }

    public execute(_alias: string, gameObjects: GameObject[]): ActionResult | undefined {
        const gameObject: GameObject = gameObjects[0];

        if (gameObject.instanceOf(ObjectUseless)) {
            return gameObject.objectUseless();
        }

        return undefined;
    }
}
