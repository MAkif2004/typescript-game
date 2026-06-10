import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { GameObject } from "../../../game-base/gameObjects/GameObject";
import { Item } from "../../../game-base/gameObjects/Item";
import { gameService } from "../../../global";
import { CutBox } from "../../actions/CutOpen";

export class BoxObject extends Item implements CutBox {
    public static readonly Alias: string = "BoxObject";

    public constructor() {
        super(BoxObject.Alias);
    }

    public execute(_alias: string, _gameObjects: GameObject[]): ActionResult | undefined {
        throw new Error("Method not implemented.");
    }

    public get needsObject(): boolean {
        throw new Error("Method not implemented.");
    }

    public name(): string {
        return "BoxObject";
    }

    public cutOpen(): ActionResult | undefined {
        if (gameService.getPlayerSession().hand === "KnifeItem") {
            // Cut the rope if player is holding the glass shard
            gameService.getPlayerSession().boxWithGunOpened = true;
            return new TextActionResult(["The box is opened, there is a hammer in it."]);
        }
        return new TextActionResult([
            "I need to find something to cut it open.",
        ]);
    }
}
