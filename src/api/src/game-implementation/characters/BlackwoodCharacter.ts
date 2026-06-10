import { Character } from "../../game-base/gameObjects/Character";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { gameService } from "../../global";

export class BlackwoodCharacter extends Character {
    public static readonly Alias: string = "blackwood";

    public constructor() {
        super(BlackwoodCharacter.Alias);
    }

    public name(): string {
        return "Blackwood";
    }

    public talk(_choiceId?: number): ActionResult | undefined {
        if (gameService.getPlayerSession().currentRoom === "cafe-bathroom-tap") {
            if (gameService.getPlayerSession().drankCoffee) {
                return new TextActionResult(["I don't look so good. Let me wash me face quickly"]);
            }
            return new TextActionResult(["I look handsome today"]);
        }
        return new TextActionResult(["example text akif akif akif akif akif akif lalalalalallalalalalal"]);
    }
}
