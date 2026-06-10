import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { ActionResult } from "../../game-base/actionResults/ActionResult";

@Interface
export abstract class Drink {
    public abstract drink(): ActionResult | undefined;
}

export class DrinkAction extends Action {
    public static readonly Alias: string = "Drink";

    public constructor() {
        super(DrinkAction.Alias, true);
    }

    public name(): string {
        return "Drink";
    }

    public execute(_alias: string, gameObjects: GameObject[]): ActionResult | undefined {
        const gameObject: GameObject = gameObjects[0];

        if (gameObject.instanceOf(Drink)) {
            return gameObject.drink();
        }

        return undefined;
    }
}
