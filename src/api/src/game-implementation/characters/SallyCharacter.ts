import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { Character } from "../../game-base/gameObjects/Character";
import { gameService } from "../../global";

export class SallyCharacter extends Character {
    public static readonly Alias: string = "Sally";

    public constructor() {
        super(SallyCharacter.Alias);
    }

    public name(): string {
        return "Sally";
    }

    public talk(choiceId?: number): ActionResult | undefined {
        if (choiceId === 1) {
            gameService.getPlayerSession().talkedWithSally = true;
            return new TalkActionResult(
                this,
                [
                    "Yes I'm fine, he almost killed me! I was hiding the whole time, he couldn't find me.",
                ],
                [
                    new TalkChoice(3, "Come on, let's go, we need to escape quickly!"),
                ]
            );
        }
        else if (choiceId === 2) {
            gameService.getPlayerSession().talkedWithSally = true;
            return new TalkActionResult(
                this,
                [
                    "Where? Do you know a way out?",
                ],
                [
                    new TalkChoice(4, "Yes trust me, we will find one."),
                ]
            );
        }
        else if (choiceId === 3) {
            gameService.getPlayerSession().SallyGone = true;
            return new TextActionResult(["Yes, let's get out of here!"]);
        }
        else if (choiceId === 4) {
            gameService.getPlayerSession().SallyGone = true;
            return new TextActionResult(["Yes trust me, we will find one."]);
        }

        if (gameService.getPlayerSession().SallyGone) {
            return new TextActionResult(["Quick Lets go!"]);
        }

        return new TalkActionResult(
            this,
            [
                "Brother...?",
            ],
            [
                new TalkChoice(1, "SALLY, are you okay?"),
                new TalkChoice(2, "Sally quick we need to go!"),
            ]
        );
    }
}
