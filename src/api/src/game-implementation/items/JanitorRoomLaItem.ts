import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { CloseKastLa } from "../actions/CloseKastLaAction";
import { OpenKastLa } from "../actions/OpenKastLaAction";
import { CafeBathroomTapItem } from "./CafeBathroomTapItem";

export class JanitorRoomLaItem extends Item implements CloseKastLa, OpenKastLa {
    public static readonly Alias: string = "JanitorRoomLaItem";

    public constructor() {
        super(CafeBathroomTapItem.Alias);
    }

    public openKastLa(): ActionResult | undefined {
        gameService.getPlayerSession().openKastLa = true;
        return new TextActionResult([""]);
    }

    public name(): string {
        return "CafeBathroomTap";
    }

    public closeKastLa(): ActionResult | undefined {
        gameService.getPlayerSession().openKastLa = false;
        return new TextActionResult([""]);
    }
}
