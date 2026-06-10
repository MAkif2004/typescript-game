import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { ActionResult } from "../../game-base/actionResults/ActionResult";

@Interface
export abstract class ChangeRoom {
    public abstract changeRoom(): ActionResult | undefined;
}

export class ChangeRoomAction extends Action {
    public static readonly Alias: string = "ChangeRoom";

    public constructor() {
        super(ChangeRoomAction.Alias, true);
    }

    public name(): string {
        return "ChangeRoom";
    }

    public execute(_alias: string, gameObjects: GameObject[]): ActionResult | undefined {
        const gameObject: GameObject = gameObjects[0];

        if (gameObject.instanceOf(ChangeRoom)) {
            return gameObject.changeRoom();
        }

        return undefined;
    }
}
