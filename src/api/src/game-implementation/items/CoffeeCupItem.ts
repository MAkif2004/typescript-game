import { Item } from "../../game-base/gameObjects/Item";
import { Examine } from "../../game-base/actions/ExamineAction";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Drink } from "../actions/DrinkAction";
import { gameService } from "../../global";

export class CoffeeCupItem extends Item implements Examine, Drink {
    public static readonly Alias: string = "CoffeeCupItem";

    public constructor() {
        super(CoffeeCupItem.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "CoffeeCup";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["The coffee cup you got from a strange person. Should you drink it?"]);
    }

    public drink(): ActionResult | undefined {
        gameService.getPlayerSession().drankCoffee = true;
        return new TextActionResult(["I don't.. feel so good... Let me wash my face at the toilet's water tap"]);
    }
}
