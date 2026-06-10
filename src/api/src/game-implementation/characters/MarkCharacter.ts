import { Character } from "../../game-base/gameObjects/Character";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { gameService } from "../../global";

export class MarkCharacter extends Character {
    public static readonly Alias: string = "mark";

    public constructor() {
        super(MarkCharacter.Alias);
    }

    public name(): string {
        return "Mark";
    }

    public talk(choiceId?: number): ActionResult | undefined {
        if (gameService.getPlayerSession().markElectrocuted) {
            return new TalkActionResult(
                this,
                [
                    "",
                ],
                []
            );
        }
        if (gameService.getPlayerSession().markDead) {
            return new TextActionResult(["He got electrocuted"]);
        }
        if (choiceId === 1) {
            return new TalkActionResult(
                this,
                [
                    "Unfortinately Mr F has tied me with wires and can electrocute me if you try to save me",
                    "But I can give a tip on how to escape this if you want",
                ],
                [
                    new TalkChoice(2, "Yes pls"),
                    new TalkChoice(4, "I'll figure it out"),
                ]
            );
        }
        if (choiceId === 2) {
            return new TalkActionResult(
                this,
                [
                    "There is a generator next to the door that you have to disable to open the door",
                    "You need a screwdriver and the glass sharf you got earlier to open it and cut its wires",
                ],
                [
                    new TalkChoice(5, "Is there anything after that?"),
                ]
            );
        }
        if (choiceId === 3) {
            return new TalkActionResult(
                this,
                [
                    "Wait! I can give you hints! isn't that the reason you're here!!",
                ],
                []
            );
        }
        if (choiceId === 4) {
            gameService.getPlayerSession().markElectrocuteStart = true;
            return new TalkActionResult(
                this,
                [
                    "Oh Okay...",
                ],
                []
            );
        }
        if (choiceId === 5) {
            gameService.getPlayerSession().markElectrocuteStart = true;
            return new TalkActionResult(
                this,
                [
                    "I think you also had to-",
                ],
                []
            );
        }
        if (gameService.getPlayerSession().talkedToMark) {
            return new TalkActionResult(
                this,
                [
                    "Hello again!",
                ],
                [
                    new TalkChoice(1, "I will save you!"),
                    new TalkChoice(2, "How can I escape this room?"),
                    new TalkChoice(3, "Goodbye"),
                ]
            );
        }
        gameService.getPlayerSession().talkedToMark = true;
        return new TalkActionResult(
            this,
            [
                "Thank god you're here!",
                "I got trapped here by Mr F for 2 days now",
            ],
            [
                new TalkChoice(1, "I will save you!"),
                new TalkChoice(2, "How can I escape this room?"),
                new TalkChoice(3, "Goodbye"),
            ]
        );
    }
}
