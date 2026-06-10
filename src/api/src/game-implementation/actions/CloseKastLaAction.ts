import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";

@Interface
export abstract class CloseKastLa {
    public abstract closeKastLa(): ActionResult | undefined;
}

export class CloseKastLaAction extends Action {
    public static readonly Alias: string = "CloseKastLa";

    public constructor() {
        super(CloseKastLaAction.Alias, true);
    }

    public name(): string {
        return "CloseKastLa";
    }

    public execute(_alias: string, gameObjects: GameObject[]): ActionResult | undefined {
        const gameObject: GameObject = gameObjects[0];

        if (gameObject.instanceOf(CloseKastLa)) {
            return gameObject.closeKastLa();
        }

        return undefined;
    }
}
