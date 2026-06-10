import { Room } from "../../../../game-base/gameObjects/Room";
import { ActionResult } from "../../../../game-base/actionResults/ActionResult";
import { ImageProperty } from "../../../ImageProperty";
import { Simple } from "../../../../game-base/actions/SimpleAction";
import { EastHallwayRoom } from "./EastHallwayRoom";
import { gameService } from "../../../../global";
import { TextActionResult } from "../../../../game-base/actionResults/TextActionResult";
import { PrincipalRoom } from "../../PrincipalRoom/PrincipalRoom";

export class EastHallwayPrincipalDoor extends Room implements Simple {
    public static readonly Alias: string = "east-hallway-principal";

    public constructor() {
        super(EastHallwayPrincipalDoor.Alias);
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["The door to the principal's office, I have to figure out a way to get inside there."]);
    }

    public images(): SyncOrAsync<string[]> {
        return ["school/east-hallway/principals-door"];
    }

    public itemProperties(): ImageProperty[] {
        const images: ImageProperty[] = [
            new ImageProperty("", "east-hallway/principals-door", "inspect-door", 34, 24, 76),
            new ImageProperty("", "back-arrow", "go-back", 43, 87, 12),
            new ImageProperty("", "east-hallway/principals-nameplate", "inspect-nameplate", 68, 30, 12),
        ];

        if (!gameService.getPlayerSession().principalDoorBroken) {
            images.push(new ImageProperty("", "east-hallway/rusty-lock", "break-or-inspect-lock", 48, 60, 25));
        }

        return images;
    }

    public name(): SyncOrAsync<string> {
        return "East Hallway, Principal's Office Door";
    }

    public simple(alias: string): ActionResult | undefined {
        switch (alias) {
            case "go-back": {
                const room: EastHallwayRoom = new EastHallwayRoom();
                gameService.getPlayerSession().currentRoom = room.alias;

                return room.examineRoom();
            }
            case "inspect-nameplate": {
                return new TextActionResult(["The original text has long faded, I can only make out 'Mr. F' in bloody handwriting."]);
            }
            case "break-or-inspect-lock": {
                if (gameService.getPlayerSession().hand === "HammerItem") {
                    gameService.getPlayerSession().principalDoorBroken = true;

                    return new TextActionResult(["The lock falls clean off after a swift hit with the hammer."]);
                }
                else {
                    return new TextActionResult(["This lock is rusted through, no key will fit in this.", "The shackle looks quite brittle, perhaps I could use something on it."]);
                }
            }
            case "inspect-door": {
                if (gameService.getPlayerSession().principalDoorBroken) {
                    const room: PrincipalRoom = new PrincipalRoom();
                    gameService.getPlayerSession().currentRoom = room.alias;

                    return room.examine();
                }
                else {
                    return new TextActionResult(["The door doesn't budge."]);
                }
            }
            default: {
                return undefined;
            }
        }
    }
}
