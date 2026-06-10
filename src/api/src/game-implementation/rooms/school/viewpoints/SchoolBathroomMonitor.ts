import { ActionResult } from "../../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../../game-base/actionResults/TextActionResult";
import { Simple } from "../../../../game-base/actions/SimpleAction";
import { Room } from "../../../../game-base/gameObjects/Room";
import { gameService } from "../../../../global";
import { ImageProperty } from "../../../ImageProperty";
import { SchoolBathroom } from "../SchoolBathroom";

export class SchoolBathroomMonitor extends Room implements Simple {
    public static readonly Alias: string = "school-bathroom-monitor";
    public constructor() {
        super(SchoolBathroomMonitor.Alias);
    }

    public name(): string {
        return "School Bathroom Monitor";
    }

    public images(): string[] {
        return ["school/viewpoints/monitor-wall"];
    }

    public characterProperties(): ImageProperty[] {
        return [
            new ImageProperty("mrf-monitor", "mrf-monitor", "talk", 30, 15.1, 68),
        ];
    }

    public itemProperties(): ImageProperty[] {
        return [new ImageProperty("", "back-arrow", "GoBack", 43, 87, 12)];
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "GoBack") {
            // Go to the previous room (SchoolBathroom)
            const room: Room = new SchoolBathroom();

            // Set the current room to the previous room (SchoolBathroom)
            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }

        return undefined;
    }

    public examine(): ActionResult | undefined {
        if (!gameService.getPlayerSession().talkedWithMrf) {
            return new TextActionResult([
                "It's someone!",
                "Someone is at the other end of the screen!",
            ]);
        }
        return new TextActionResult([
            "This has to be Mr F. I'm sure of it!",
        ]);
    }
}
