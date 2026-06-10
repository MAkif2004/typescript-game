import { Room } from "../../../../game-base/gameObjects/Room";
import { Simple } from "../../../../game-base/actions/SimpleAction";
import { Action } from "../../../../game-base/actions/Action";
import { ActionResult } from "../../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../../game-base/actionResults/TextActionResult";
import { ImageProperty } from "../../../ImageProperty";
import { EastHallwayRoom } from "./EastHallwayRoom";
import { gameService } from "../../../../global";
import { SchoolBasement } from "../SchoolBasement";

export class EastHallwayBasementDoor extends Room implements Simple {
    public static readonly Alias: string = "east-hallway-basement";

    public constructor() {
        super(EastHallwayBasementDoor.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "East Hallway, Basement Door";
    }

    public get alias(): string {
        return EastHallwayBasementDoor.Alias;
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["I'm in front of the door to the basement."]);
    }

    public images(): SyncOrAsync<string[]> {
        return ["school/east-hallway/basement-door"];
    }

    public itemProperties(): ImageProperty[] {
        return [
            new ImageProperty("", "east-hallway/basement-door-room-door", "click-door", 34, 24, 76),
            new ImageProperty("", "back-arrow", "go-back", 43, 87, 12),
        ];
    }

    public actions(): SyncOrAsync<Action[]> {
        return [];
    }

    public simple(alias: string): ActionResult | undefined {
        switch (alias) {
            case "go-back": {
                const room: EastHallwayRoom = new EastHallwayRoom();
                gameService.getPlayerSession().currentRoom = room.alias;

                return room.examineRoom();
            }
            case "click-door": {
                if (gameService.getPlayerSession().flashlightCharged) {
                    const basement: SchoolBasement = new SchoolBasement();
                    gameService.getPlayerSession().currentRoom = basement.alias;

                    return basement.examine();
                }
                else {
                    return new TextActionResult(["It's too dark to see anything behind this door, I better not go in."]);
                }
            }
            default: {
                return undefined;
            }
        }
    }
}
