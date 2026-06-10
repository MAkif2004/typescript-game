import { Room } from "../../../game-base/gameObjects/Room";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Action } from "../../../game-base/actions/Action";
import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { ImageProperty } from "../../ImageProperty";
import { gameService } from "../../../global";
import { CafeteriaRoom } from "./CafeteriaRoom";

export class CafeteriaTableRoom extends Room implements Simple {
    public static Alias: string = "cafeteria-table";

    public constructor() {
        super(CafeteriaTableRoom.Alias);
    }

    public name(): string {
        return "Table";
    }

    public images(): string[] {
        return ["cafeteria_room/cafeteria-table"];
    }

    public itemProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];
        if (gameService.getPlayerSession().cafeteriaTableHasItem && !gameService.getPlayerSession().pickedUpCafeteriaKey && gameService.getPlayerSession().tableDoorIsOpen) {
            imageProperties.push(new ImageProperty("CafeteriaKeyItem", "CafeteriaKeyItem", "PickUp", 60, 45, 25, 1));
        }
        if (gameService.getPlayerSession().tableDoorIsOpen) {
            imageProperties.push(new ImageProperty("TableDrawerItem", "table-drawer-open", "Close", 14.4, 34, 58.2));
        }
        else {
            imageProperties.push(new ImageProperty("TableDrawerItem", "table-drawer", "Open", 14.5, 34, 21));
        }
        imageProperties.push(new ImageProperty("", "back-arrow", "GoBack", 43, 87, 12));
        return imageProperties;
    }

    public characterProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];
        return imageProperties;
    }

    public actions(): Action[] {
        return [];
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "GoBack") {
            gameService.getPlayerSession().tableDoorIsOpen = false;
            const room: Room = new CafeteriaRoom();
            gameService.getPlayerSession().currentRoom = room.alias;
        }
        return this.examine();
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([""]);
    }
}
