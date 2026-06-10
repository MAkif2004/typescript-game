import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { GameObject } from "../../../game-base/gameObjects/GameObject";
import { Room } from "../../../game-base/gameObjects/Room";
import { gameService } from "../../../global";
import { ImageProperty } from "../../ImageProperty";
import { CarKey } from "../../items/CarKey";
import { SchoolBasement } from "./SchoolBasement";

export class SchoolBasementKast extends Room implements Simple {
    public simple(alias: string): ActionResult | undefined {
        if (alias === "GoBack") {
            const room: Room = new SchoolBasement();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }

        return undefined;
    }

    public examine(): ActionResult | undefined {
        return undefined;
    }

    public name(): string {
        return "SchoolBasementKast";
    }

    public static Alias: string = "school-basement-kast";

    public constructor() {
        super(SchoolBasementKast.Alias);
    }

    public itemProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];
        imageProperties.push(new ImageProperty("", "back-arrow", "GoBack", 43, 90, 12));

        if (!gameService.getPlayerSession().pickedUpCarKey) {
            imageProperties.push(new ImageProperty("CarKey", "CarKey", "PickUp", 25, 34.2, 9));
        }

        return imageProperties;
    }

    public objects(): GameObject[] {
        return [
            new CarKey(),
        ];
    }

    public images(): string[] {
        return ["school/KastBasement"];
    }
}
