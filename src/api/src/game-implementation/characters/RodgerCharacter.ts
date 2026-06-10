import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { Character } from "../../game-base/gameObjects/Character";
import { gameService } from "../../global";

export class RodgerCharacter extends Character {
    public static readonly Alias: string = "rodger";

    public constructor() {
        super(RodgerCharacter.Alias);
    }

    public name(): string {
        return "Rodger";
    }

    public talk(choiceId?: number): ActionResult | undefined {
        if (!gameService.getPlayerSession().openedCodelock) {
            if (choiceId === 1) {
                return new TalkActionResult(
                    this,
                    [
                        "*cough* *cough* ...",
                        "It's the panic gas. I couldn't solve the puzzle in time.",
                        "Mr F is releasing panic gas into every room that causes us to panic.",
                        "Watch your panic meter. You'll succumb to the anxiety if it gets too low.",
                    ],
                    [
                        new TalkChoice(1, "Are you alright?"),
                        new TalkChoice(2, "How did you get here?"),
                        new TalkChoice(3, "Hint"),
                    ]
                );
            }
            if (choiceId === 2) {
                return new TalkActionResult(
                    this,
                    [
                        "I was putting the new forgis on my jeep and next thing I know I woke up here.",
                        "I tried to get out but I couldn't solve this damned puzzle.",
                    ],
                    [
                        new TalkChoice(1, "Are you alright?"),
                        new TalkChoice(2, "How did you get here?"),
                        new TalkChoice(3, "Hint"),
                    ]
                );
            }
            if (choiceId === 3) {
                gameService.getPlayerSession().talkedWithRodger = true;
                if (gameService.getPlayerSession().decryptedPaper) {
                    return new TextActionResult([
                        "What did the riddle say?",
                        "Hmm.",
                        "I believe it has something to do with the capital letters.",
                    ]);
                }

                if (gameService.getPlayerSession().placedPaper) {
                    if (gameService.getPlayerSession().inventory.includes("EraserItem")) {
                        return new TextActionResult([
                            "Have you already placed the paper on a firm area? Good.",
                            "Try and erase the scribbles with the eraser.",
                        ]);
                    }
                    return new TextActionResult([
                        "Have you already placed the paper on a firm area? Good.",
                        "Try and erase the scribbles with the eraser.",
                        "Here, take this eraser.",
                    ]);
                }

                if (gameService.getPlayerSession().inventory.includes("EraserItem")) {
                    return new TextActionResult([
                        "The puzzle has something to do with the codelock.",
                        "See if you can find anything useful in that pile of papers there. Don't forget to place any paper on a firm surface... Like that pinboard on the wall.",
                    ]);
                }
                return new TextActionResult([
                    "The puzzle has something to do with the codelock.",
                    "See if you can find anything useful in that pile of papers there. Don't forget to place any paper on a firm surface... Like that pinboard on the wall.",
                    "Here, take this eraser. You might need it in the future.",
                ]);
            }

            return new TalkActionResult(
                this,
                [
                    "I recognize him. He's Rodger from the newspaper. He's one of the missing victims.",
                ],
                [
                    new TalkChoice(1, "Are you alright?"),
                    new TalkChoice(2, "How did you get here?"),
                    new TalkChoice(3, "Hint"),
                ]
            );
        }
        return new TalkActionResult(
            this,
            [
                "... I'll avenge you Rodger.",
            ],
            [
            ]
        );
    }
}
