import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";

@Interface
export abstract class CutBox {
    public abstract cutOpen(): ActionResult | undefined;
}

export class CutBoxAction extends Action {
    public static readonly Alias: string = "CutRope";

    public constructor() {
        super(CutBoxAction.Alias, true);
    }

    public name(): string {
        return "CutRope";
    }

    public execute(_alias: string, gameObjects: GameObject[]): ActionResult | undefined {
        const gameObject: GameObject = gameObjects[0];

        if (gameObject.instanceOf(CutBox)) {
            return gameObject.cutOpen();
        }

        return undefined;
    }
}
