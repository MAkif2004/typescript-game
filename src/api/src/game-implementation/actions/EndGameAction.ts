import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { ActionResult } from "../../game-base/actionResults/ActionResult";

@Interface
export abstract class EndGame {
    public abstract endGame(): ActionResult | undefined;
}

export class EndGameAction extends Action {
    public static readonly Alias: string = "EndGame";

    public constructor() {
        super(EndGameAction.Alias, true);
    }

    public name(): string {
        return "EndGame";
    }

    public execute(_alias: string, gameObjects: GameObject[]): ActionResult | undefined {
        const gameObject: GameObject = gameObjects[0];

        if (gameObject.instanceOf(EndGame)) {
            return gameObject.endGame();
        }

        return undefined;
    }
}
