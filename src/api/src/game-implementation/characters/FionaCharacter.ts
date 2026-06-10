import { Character } from "../../game-base/gameObjects/Character";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { gameService } from "../../global";

export class FionaCharacter extends Character {
    public static readonly Alias: string = "fiona";

    public constructor() {
        super(FionaCharacter.Alias);
    }

    public name(): string {
        return "fiona";
    }

    public talk(choiceId?: number): ActionResult | undefined {
        if (gameService.getPlayerSession().fionaDead) {
            return new TextActionResult(["I have no words... I have to get out of here quick!"]);
        }
        if (choiceId === 1) {
            return new TalkActionResult(
                this,
                [
                    "Thanks for being so brave. But no. If I move even the slightest, we'll both die",
                ],
                [
                    new TalkChoice(1, "I will save you!"),
                    new TalkChoice(2, "*ask how to escape*"),
                    new TalkChoice(3, "What happened to you"),
                    new TalkChoice(4, "Goodbye"),
                ]
            );
        }
        else if (choiceId === 2) {
            return new TalkActionResult(
                this,
                [
                    "There’s a key in the drawer—if you can manage to find it. Also, someone scribbled something in blood on the wall. Maybe it's a hint, maybe it’s nonsense, but I think you should check it out",
                ],
                [
                    new TalkChoice(1, "I will save you!"),
                    new TalkChoice(2, "*ask how to escape*"),
                    new TalkChoice(3, "What happened to you"),
                    new TalkChoice(4, "Goodbye"),
                ]
            );
        }
        else if (choiceId === 3) {
            return new TalkActionResult(
                this,
                [
                    "Mr. F, in his infinite wisdom, decided to point a laser at me—one that fires at the slightest movement. So now I’m stuck standing here like some kind of statue.",
                ],
                [
                    new TalkChoice(1, "I will save you!"),
                    new TalkChoice(2, "*ask how to escape*"),
                    new TalkChoice(3, "What happened to you"),
                    new TalkChoice(4, "Goodbye"),
                ]
            );
        }
        if (choiceId === 4) {
            return new TextActionResult([""]);
        }

        if (gameService.getPlayerSession().principalKeyBroke) {
            gameService.getPlayerSession().talkedWithFiona2 = true;
            return new TextActionResult(["Oh, the key doesn't fit? Looks like we're both stuck here. If you haven't already, try reading the blood text?"]);
        }

        if (gameService.getPlayerSession().talkedWithFiona) {
            return new TalkActionResult(
                this,
                [
                    "Don't ignore me when I talk to you.",
                ],
                [
                    new TalkChoice(1, "I will save you!"),
                    new TalkChoice(2, "*ask how to escape*"),
                    new TalkChoice(3, "What happened to you"),
                    new TalkChoice(4, "Goodbye"),
                ]
            );
        }
        gameService.getPlayerSession().talkedWithFiona = true;
        return new TalkActionResult(
            this,
            [
                "Who do we have here? just kidding, I’m just stuck in this room..",
            ],
            [
                new TalkChoice(1, "I will save you!"),
                new TalkChoice(2, "*ask how to escape*"),
                new TalkChoice(3, "What happened to you"),
                new TalkChoice(4, "Goodbye"),
            ]
        );
    }
}
