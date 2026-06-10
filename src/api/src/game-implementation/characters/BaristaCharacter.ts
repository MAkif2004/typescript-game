import { Character } from "../../game-base/gameObjects/Character";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { gameService } from "../../global";

export class BaristaCharacter extends Character {
    public static readonly Alias: string = "barista";

    public constructor() {
        super(BaristaCharacter.Alias);
    }

    public name(): string {
        return "Barista";
    }

    public talk(choiceId?: number): ActionResult | undefined {
        if (gameService.getPlayerSession().talkedWithBarista || (gameService.getPlayerSession().currentRoom !== "cafe" && gameService.getPlayerSession().currentRoom !== "cafe-sit")) {
            return new TextActionResult([""]);
        }
        if (gameService.getPlayerSession().currentRoom !== "cafe-sit") {
            return new TextActionResult(["Welcome, I was waiting for you. Come sit at the table. Talking from that far away is kind of awkward."]);
        }
        else {
            if (choiceId === 1) {
                return new TextActionResult(
                    ["I had to go to a new location to work. While I was heading there, I found out that there's apparently an abandoned school there. I heard screams and calls for help. I didn't go obviously, I'm not crazy, I have a wife and kids you know, unlike you. But anyway, a few days later, I saw the news posted on newspapers. I held on one for you."]);
            }
            else if (choiceId === 2) {
                gameService.getPlayerSession().talkedWithBarista = true;
                gameService.getPlayerSession().askedForDrink = true;
            }
            else if (choiceId === 3) {
                return new TextActionResult(["Oh you hurt my feelings..."]);
            }
            if (gameService.getPlayerSession().baristaKnowsAvenge) {
                return new TalkActionResult(
                    this,
                    [
                        "Welcome, I was waiting for you. Make yourself at home",
                        "I saw that your sister was one of the victims of this incident. Sorry to hear that.",
                    ],
                    [
                        new TalkChoice(1, "What clues did you find?"),
                        new TalkChoice(2, "Can I get a drink please"),
                        new TalkChoice(3, "Never mind"),
                    ]
                );
            }
            return new TalkActionResult(
                this,
                [
                    "Welcome, I was waiting for you. Make yourself at home",
                ],
                [
                    new TalkChoice(1, "What clues did you find?"),
                    new TalkChoice(2, "Can I get a drink please"),
                    new TalkChoice(3, "Never mind"),
                ]
            );
        }
    }
}
