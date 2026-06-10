import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { Character } from "../../game-base/gameObjects/Character";
import { gameService } from "../../global";

export class MrfMonitorCharacter extends Character {
    public static readonly Alias: string = "mrf-monitor";

    public constructor() {
        super(MrfMonitorCharacter.Alias);
    }

    public name(): string {
        return "Mrf Monitor";
    }

    public talk(choiceId?: number): ActionResult | undefined {
        if (choiceId) {
            gameService.getPlayerSession().talkedWithMrf = true;
        }
        if (choiceId === 1) {
            return new TalkActionResult(
                this,
                [
                    "Oh, come now, William... You know exactly who I am. You just don't want to admit it.",
                ],
                [
                    new TalkChoice(1, "Who are you?"),
                    new TalkChoice(2, "Where am I?"),
                    new TalkChoice(3, "What did you do to my sister?"),
                ]
            );
        }
        if (choiceId === 2) {
            return new TalkActionResult(
                this,
                [
                    "You're in my playpen! It's somewhere no one will ever find you. Isn't that exciting?",
                ],
                [
                    new TalkChoice(1, "Who are you?"),
                    new TalkChoice(2, "Where am I?"),
                    new TalkChoice(3, "What did you do to my sister?"),
                ]
            );
        }
        if (choiceId === 3) {
            return new TalkActionResult(
                this,
                [
                    "I'd love to tell you what became of your sister... But I don't want to spoil the surprise! Don't worry, you'll be seeing her soon.",
                ],
                [
                    new TalkChoice(4, "I'll get you for this."),
                    new TalkChoice(5, "Why are you doing this?"),
                ]
            );
        }
        if (choiceId === 4) {
            return new TalkActionResult(
                this,
                [
                    "Please do! I'd love to see you try.",
                ],
                [
                    new TalkChoice(4, "I'll get you for this."),
                    new TalkChoice(5, "Why are you doing this?"),
                ]
            );
        }
        if (choiceId === 5) {
            return new TalkActionResult(
                this,
                [
                    "Watching people go from room to room, trying their hardest and still failing at the end. It's just so much fun!",
                ],
                [
                    new TalkChoice(4, "I'll get you for this."),
                    new TalkChoice(5, "Why are you doing this?"),
                ]
            );
        }

        return new TalkActionResult(
            this,
            [
                "Hi there hi, are you done taking a nap?",
            ],
            [
                new TalkChoice(1, "Who are you?"),
                new TalkChoice(2, "Where am I?"),
                new TalkChoice(3, "What did you do to my sister?"),
            ]
        );
    }
}
