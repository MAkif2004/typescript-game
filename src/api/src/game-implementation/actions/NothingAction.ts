import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { ActionResult } from "../../game-base/actionResults/ActionResult";

@Interface
export abstract class Nothing {
    public abstract nothing(): ActionResult | undefined;
}

export class NothingAction extends Action {
    public static readonly Alias: string = "Nothing";

    public constructor() {
        super(NothingAction.Alias, true);
    }

    public name(): string {
        return "Nothing";
    }

    public execute(_alias: string, gameObjects: GameObject[]): ActionResult | undefined {
        const gameObject: GameObject = gameObjects[0];

        if (gameObject.instanceOf(Nothing)) {
            return gameObject.nothing();
        }

        return undefined;
    }
}
