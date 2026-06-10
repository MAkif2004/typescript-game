import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { ActionResult } from "../../game-base/actionResults/ActionResult";

@Interface
export abstract class Cut {
    public abstract cut(): ActionResult | undefined;
}

export class CutAction extends Action {
    public static readonly Alias: string = "Cut";

    public constructor() {
        super(CutAction.Alias, true);
    }

    public name(): string {
        return "Cut";
    }

    public execute(_alias: string, gameObjects: GameObject[]): ActionResult | undefined {
        const gameObject: GameObject = gameObjects[0];

        if (gameObject.instanceOf(Cut)) {
            return gameObject.cut();
        }

        return undefined;
    }
}
