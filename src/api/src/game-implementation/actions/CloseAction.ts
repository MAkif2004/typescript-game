import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { ActionResult } from "../../game-base/actionResults/ActionResult";

@Interface
export abstract class Close {
    public abstract close(): ActionResult | undefined;
}

export class CloseAction extends Action {
    public static readonly Alias: string = "Close";

    public constructor() {
        super(CloseAction.Alias, true);
    }

    public name(): string {
        return "Close";
    }

    public execute(_alias: string, gameObjects: GameObject[]): ActionResult | undefined {
        const gameObject: GameObject = gameObjects[0];

        if (gameObject.instanceOf(Close)) {
            return gameObject.close();
        }

        return undefined;
    }
}
