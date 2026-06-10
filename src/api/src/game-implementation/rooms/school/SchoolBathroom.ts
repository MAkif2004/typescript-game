import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Room } from "../../../game-base/gameObjects/Room";
import { gameService } from "../../../global";
import { ImageProperty } from "../../ImageProperty";

export class SchoolBathroom extends Room {
    public static readonly Alias: string = "school-bathroom";
    public constructor() {
        super(SchoolBathroom.Alias);
    }

    public name(): string {
        return "School bathroom";
    }

    public images(): string[] {
        return ["school/school-bathroom-full"];
    }

    public examine(): ActionResult | undefined {
        if (!gameService.getPlayerSession().ropeCut) {
            if (gameService.getPlayerSession().talkedWithMrf) {
                return new TextActionResult([
                    "That guy... I need to stop him.",
                ]);
            }
            // Default text
            return new TextActionResult([
                "huh...",
                "Where... am I?",
            ]);
        }
        // New text after sucessfully opening door
        return new TextActionResult([
            "The door is open. I should get out of this bathroom.",
        ]);
    }

    public itemProperties(): ImageProperty[] {
        if (gameService.getPlayerSession().panicPoints === 100) {
            gameService.getPlayerSession().panicPoints = gameService.getPlayerSession().panicPoints - 0.01;
        }
        const GlassShard: ImageProperty = new ImageProperty("GlassShardItem", "GlassShardItem", "PickUp", 75, 82, 10);
        const Blueprint: ImageProperty = new ImageProperty("BlueprintItem", "BlueprintItem", "PickUp", 15, 63, 10);
        const Rope: ImageProperty = new ImageProperty("RopeObject", "RopeObject", "Cut", 42.5, 68, 10);
        const CutRope: ImageProperty = new ImageProperty("CutRopeObject", "CutRopeObject", "ObjectUseless", 42.5, 88, 10);
        const Monitor: ImageProperty = new ImageProperty("MonitorObject", "MrfMonitor", "ChangeRoom", 18, 35, 15);
        const DoorOpen: ImageProperty = new ImageProperty("BathroomDoorOpen", "door-bathroom-hallway", "ChangeRoom", 24, 50, 38);

        let items: ImageProperty[] = [GlassShard, Blueprint, Monitor];

        // Remove items from the list if they are triggered
        if (gameService.getPlayerSession().blueprint) {
            items = items.filter(item => item !== Blueprint);
        }

        if (gameService.getPlayerSession().ropeCut) {
            items.push(CutRope);
            items.push(DoorOpen);
        }
        else {
            items.push(Rope);
        }

        if (gameService.getPlayerSession().inventory.includes("GlassShardItem")) {
            items = items.filter(item => item !== GlassShard);
        }

        return items;
    }
}
