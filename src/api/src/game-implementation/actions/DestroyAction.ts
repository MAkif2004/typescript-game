import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { ActionResult } from "../../game-base/actionResults/ActionResult";

@Interface
export abstract class Destroy {
    public abstract destroy(): ActionResult | undefined;
}

export class DestroyAction extends Action {
    public static readonly Alias: string = "Destroy";

    public constructor() {
        super(DestroyAction.Alias, true);
    }

    public name(): string {
        return "Destroy";
    }

    public execute(_alias: string, gameObjects: GameObject[]): ActionResult | undefined {
        const gameObject: GameObject = gameObjects[0];

        if (gameObject.instanceOf(Destroy)) {
            return gameObject.destroy();
        }

        return undefined;
    }
}
