import { Room } from "../../../game-base/gameObjects/Room";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Action } from "../../../game-base/actions/Action";
import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { GameObject } from "../../../game-base/gameObjects/GameObject";
import { ImageProperty } from "../../ImageProperty";
import { CafeBathroomRoom } from "./CafeBathroomRoom";
import { gameService } from "../../../global";
import { SchoolBathroom } from "../school/SchoolBathroom";

export class CafeBathroomTapRoom extends Room implements Simple {
    public static Alias: string = "cafe-bathroom-tap";

    public constructor() {
        super(CafeBathroomTapRoom.Alias);
    }

    public name(): string {
        return "CafeBathroomTap";
    }

    public images(): string[] {
        return ["Cafe-WC/Spiegel"];
    }

    public itemProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];
        if (gameService.getPlayerSession().blackOut) {
            imageProperties.push(new ImageProperty("", "blackout-image", "goto-school-bathroom", 0, 0, 100, 2, 1250, "gif"));
        }
        // Always show these items
        imageProperties.push(new ImageProperty("", "back-arrow", "GoBack", 43, 100, 12));

        if (gameService.getPlayerSession().waterTapOpen) {
            imageProperties.push(new ImageProperty("CafeBathroomTapItem", "KraanWasbak-2", "Close", 30.5, 62, 38));
        }
        else {
            imageProperties.push(new ImageProperty("CafeBathroomTapItem", "KraanWasbak", "Open", 30.5, 62, 38));
        }

        return imageProperties;
    }

    public characterProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];
        if (gameService.getPlayerSession().drankCoffee) {
            imageProperties.push(new ImageProperty("blackwood", "blackwood-reflection-sick", "talk", 38.5, 8, 47.5, 1));
        }
        else {
            imageProperties.push(new ImageProperty("blackwood", "blackwood-reflection", "talk", 38.5, 8, 47.5, 1));
        }
        return imageProperties;
    }

    public objects(): GameObject[] {
        return [];
    }

    public actions(): Action[] {
        return [];
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "goto-school-bathroom") {
            gameService.getPlayerSession().blackOut = false;
            const room: Room = new SchoolBathroom();
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        else if (alias === "GoBack") {
            gameService.getPlayerSession().waterTapOpen = false;
            const room: Room = new CafeBathroomRoom();
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }

        if (alias === "DrinkWater") {
            return new TextActionResult(["You drink some water from the tap. It tastes refreshing."]);
        }

        return this.examine();
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([""]);
    }

    public examineRoom(): ActionResult | undefined {
        return new TextActionResult(["Apperantly this is the person who claims to have found clues on where the missing people are (including my sister). Hopefully he is telling the truth. Besides that, this cafe looks really beautiful, their passion was really there when building this place"]);
    }
}
