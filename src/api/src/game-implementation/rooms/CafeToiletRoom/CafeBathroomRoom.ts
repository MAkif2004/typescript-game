import { Room } from "../../../game-base/gameObjects/Room";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Action } from "../../../game-base/actions/Action";
import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { gameService } from "../../../global";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { GameObject } from "../../../game-base/gameObjects/GameObject";
import { ImageProperty } from "../../ImageProperty";
import { CafeBathroomTapRoom } from "./CafeBathroomTapRoom";
import { CafeRoom } from "../CafeRoom/CafeRoom";

export class CafeBathroomRoom extends Room implements Simple {
    public static Alias: string = "cafe-bathroom";

    public constructor() {
        super(CafeBathroomRoom.Alias);
    }

    public name(): string {
        return "CafeBathroom";
    }

    public images(): string[] {
        return ["Cafe-WC/CafeWc"];
    }

    public itemProperties(): ImageProperty[] {
        return [
            new ImageProperty("", "cafe-bathroom-tap", "change-room", 59.5, 34, 44.5),
            new ImageProperty("", "cafe-bathroom-tap-2", "change-room", 77.5, 34, 44.5),
            new ImageProperty("", "back-arrow", "GoBack", 43, 87, 12),
        ];
    }

    public characterProperties(): ImageProperty[] {
        const imageproperties: ImageProperty[] = [];
        return imageproperties;
    }

    public objects(): GameObject[] {
        return [];
    }

    public actions(): Action[] {
        return [];
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "change-room") {
            const room: Room = new CafeBathroomTapRoom();
            // Set the current room to the startup room
            gameService.getPlayerSession().currentRoom = room.alias;

            return this.examine();
        }
        else if (alias === "GoBack") {
            const room: Room = new CafeRoom();
            // Set the current room to the startup room
            gameService.getPlayerSession().currentRoom = room.alias;

            return this.examine();
        }
        return undefined;
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([""]);
    }

    public examineRoom(): ActionResult | undefined {
        return new TextActionResult(["Apperantly this is the person who claims to have found clues on where the missing people are (including my sister). Hopefully he is telling the truth. Besides that, this cafe looks really beautiful, their passion was really there when building this place"]);
    }
}
