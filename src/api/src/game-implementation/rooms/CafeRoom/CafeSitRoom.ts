import { Room } from "../../../game-base/gameObjects/Room";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Action } from "../../../game-base/actions/Action";
import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { gameService } from "../../../global";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { CafeRoom } from "./CafeRoom";
import { ImageProperty } from "../../ImageProperty";

export class CafeSitRoom extends Room implements Simple {
    public static Alias: string = "cafe-sit";

    public constructor() {
        super(CafeSitRoom.Alias);
    }

    public name(): string {
        return "Cafe";
    }

    public images(): string[] {
        return ["cafe_sit_room/bg"];
    }

    public itemProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];
        if (gameService.getPlayerSession().newsPaperOpen) {
            imageProperties.push(new ImageProperty("NewsPaperItem", "newspaper-opened", "Close", 0, 0, 100, 1));
        }
        else {
            imageProperties.push(new ImageProperty("NewsPaperItem", "newspaper-closed", "Open", 0, 65, 35));
        }

        if (!gameService.getPlayerSession().drankCoffee && gameService.getPlayerSession().getCoffee) {
            imageProperties.push(new ImageProperty("CoffeeCupItem", "coffee-cup", "Drink", 43, 67, 18));
        }

        if (!gameService.getPlayerSession().pickedUpWater) {
            imageProperties.push(new ImageProperty("WaterItem", "WaterItem", "PickUp", 90, 41, 35));
        }
        if (!gameService.getPlayerSession().askedForDrink) {
            imageProperties.push(new ImageProperty("", "back-arrow", "GoBack", 43, 87, 12, 2));
        }

        return imageProperties;
    }

    public characterProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];
        if (gameService.getPlayerSession().askedForDrink && !gameService.getPlayerSession().accompliceSummoned) {
            imageProperties.push(new ImageProperty("accomplice", "accomplice-sitting-close", "talk", -4, 23, 88, 1, 1));
            gameService.getPlayerSession().accompliceSummoned = true;
        }
        else if (gameService.getPlayerSession().accompliceSummoned) {
            imageProperties.push(new ImageProperty("accomplice", "accomplice-sitting-close", "talk", -4, 23, 88, 1));
        }
        imageProperties.push(new ImageProperty("barista", "barista-big", "talk", 57, 8.1, 68));

        return imageProperties;
    }

    public actions(): Action[] {
        return [];
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "GoBack") {
            // TODO: Change this to the actual first room of the game
            const room: Room = new CafeRoom();

            // Set the current room to the startup room
            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }

        return this.examine();
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["The cafe looks really good from up close. Now it is time to talk to the Barista about the clues he says he found"]);
    }
}
