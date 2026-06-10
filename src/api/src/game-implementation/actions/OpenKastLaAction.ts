import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";

@Interface
export abstract class OpenKastLa {
    public abstract openKastLa(): ActionResult | undefined;
}

export class OpenKastLaAction extends Action {
    public static readonly Alias: string = "OpenKastLa";

    public constructor() {
        super(OpenKastLaAction.Alias, true);
    }

    public name(): string {
        return "OpenKastLa";
    }

    public execute(_alias: string, gameObjects: GameObject[]): ActionResult | undefined {
        const gameObject: GameObject = gameObjects[0];

        if (gameObject.instanceOf(OpenKastLa)) {
            return gameObject.openKastLa();
        }

        return undefined;
    }
}
