import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Character } from "../../game-base/gameObjects/Character";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { gameService } from "../../global";

export class PoliceOperatorCharacter extends Character {
    public static readonly Alias: string = "police-operator";

    public constructor() {
        super(PoliceOperatorCharacter.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "Police Operator";
    }

    public talk(choiceId?: number): ActionResult | undefined {
        if (!choiceId) {
            return new TalkActionResult(this, ["911, what is your emergency?"], [
                new TalkChoice(1, "Nothing, have a nice day."),
                new TalkChoice(2, "It's detective Blackwood, I'm trapped and need backup"),
            ]);
        }

        switch (choiceId) {
            case 1: {
                return new TextActionResult(["Uhh, ok?"]);
            }
            case 2: {
                return new TalkActionResult(this, ["Got it, do you know anything about where you are?"], [
                    new TalkChoice(3, "I'm in an old, abandoned school. The suspect is Mr. F"),
                    new TalkChoice(4, "I don't know where, but there's a lot of dust."),
                ]);
            }
            case 3: {
                gameService.getPlayerSession().copsCalled = true;
                return new TextActionResult(["Hang in there, backup is on the way.", "*click*"]);
            }
            case 4: {
                gameService.getPlayerSession().copsCalled = true;
                return new TextActionResult(["We'll try and track your location, hang in there.", "*click*"]);
            }
            default: {
                return;
            }
        }
    }
}
