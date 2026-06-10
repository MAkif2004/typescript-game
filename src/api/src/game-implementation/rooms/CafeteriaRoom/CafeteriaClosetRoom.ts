import { Room } from "../../../game-base/gameObjects/Room";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Action } from "../../../game-base/actions/Action";
import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { gameService } from "../../../global";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { ImageProperty } from "../../ImageProperty";
import { CafeteriaRoom } from "./CafeteriaRoom";

export class CafeteriaClosetRoom extends Room implements Simple {
    public static Alias: string = "cafeteria-closet";

    public constructor() {
        super(CafeteriaClosetRoom.Alias);
    }

    public name(): string {
        return "Closet";
    }

    public images(): string[] {
        return ["cafeteria_room/cafeteria-closet"];
    }

    public itemProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];
        if (gameService.getPlayerSession().cafeteriaClosetOpened) {
            imageProperties.push(new ImageProperty("CafeteriaClosetItem", "cafeteria-closet-opened", "Close", 1, 0, 100));
            if (!gameService.getPlayerSession().pickedUpScrewDriver) {
                imageProperties.push(new ImageProperty("ScrewDriverItem", "ScrewDriverItem", "PickUp", 26, 14, 21));
            }
        }
        else {
            imageProperties.push(new ImageProperty("CafeteriaClosetItem", "cafeteria-closet-shut", "Open", 23, 0, 100));
        }
        if (!gameService.getPlayerSession().askedForDrink) {
            imageProperties.push(new ImageProperty("", "back-arrow", "GoBack", 43, 87, 12, 2));
        }
        return imageProperties;
    }

    public characterProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];
        if (gameService.getPlayerSession().cafeteriaClosetOpened) {
            if (gameService.getPlayerSession().markElectrocuteStart) {
                imageProperties.push(new ImageProperty("barista", "barista", "talk", 0, 0, 0, 0, 1000));
                setTimeout(() => {
                    gameService.getPlayerSession().markElectrocuted = true;
                    gameService.getPlayerSession().markElectrocuteStart = false;
                }, 200);
            }
            if (gameService.getPlayerSession().markElectrocuted) {
                imageProperties.push(new ImageProperty("mark", "mark-electrocute", "do-nothing", 24, 43, 57, 1, undefined, "gif"));
                imageProperties.push(new ImageProperty("barista", "barista", "talk", 0, 0, 0, 1, 500));
                setTimeout(() => {
                    gameService.getPlayerSession().markElectrocuted = false;
                    gameService.getPlayerSession().markDead = true;
                }, 200);
            }
            else if (gameService.getPlayerSession().markDead) {
                imageProperties.push(new ImageProperty("mark", "mark-dead", "talk", 27, 43, 57, 1));
            }
            else {
                imageProperties.push(new ImageProperty("mark", "mark", "talk", 28, 43, 57, 1));
            }
        }
        return imageProperties;
    }

    public actions(): Action[] {
        return [];
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "electrocute") {
            gameService.getPlayerSession().markElectrocuteStart = false;
            gameService.getPlayerSession().markElectrocuted = true;
        }
        else if (alias === "GoBack") {
            const room: Room = new CafeteriaRoom();
            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        return this.examine();
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["I wonder what's in here"]);
    }
}
