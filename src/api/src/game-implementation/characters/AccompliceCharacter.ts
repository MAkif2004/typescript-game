import { Character } from "../../game-base/gameObjects/Character";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { gameService } from "../../global";

export class AccompliceCharacter extends Character {
    public static readonly Alias: string = "accomplice";

    public constructor() {
        super(AccompliceCharacter.Alias);
    }

    public name(): string {
        return "Accomplice";
    }

    public talk(choiceId?: number): ActionResult | undefined {
        if (choiceId === 1) {
            gameService.getPlayerSession().getCoffee = true;
            gameService.getPlayerSession().accompliceSummoned = false;
            gameService.getPlayerSession().askedForDrink = false;
            return new TextActionResult(["Heheheh, there you go my friend."]);
        }
        else if (choiceId === 2) {
            gameService.getPlayerSession().getCoffee = true;
            gameService.getPlayerSession().accompliceSummoned = false;
            gameService.getPlayerSession().askedForDrink = false;
            return new TextActionResult(["Ah come on, just take it. I'm trying to be nice here."]);
        }

        if (gameService.getPlayerSession().talkedWithBarista) {
            return new TalkActionResult(
                this,
                [
                    "Could I interest you in some coffee instead?",
                ],
                [
                    new TalkChoice(1, "Hmm sure, thanks"),
                    new TalkChoice(2, "Thank you (no)"),
                ]
            );
        }
        return new TextActionResult(["..."]);
    }
}
