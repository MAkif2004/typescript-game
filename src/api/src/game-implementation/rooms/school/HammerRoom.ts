import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { Room } from "../../../game-base/gameObjects/Room";
import { gameService } from "../../../global";
import { ImageProperty } from "../../ImageProperty";
import { JanitorRoom } from "./JanitorRoom";

export class HammerRoom extends Room implements Simple {
    public static Alias: string = "Hammer-Room";

    public constructor() {
        super(HammerRoom.Alias);
    }

    public name(): string {
        return "HammerRoom";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([""]);
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "GoBack") {
            const room: Room = new JanitorRoom();
            gameService.getPlayerSession().currentRoom = room.alias;
        }

        else if (alias === "OpslagDicht") {
            return new TextActionResult(["I cant open the cabinet, its closed."]);
        }

        return this.examine();
    }

    public itemProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];

        // Toon de afbeelding van de opslagkast zonder interactie
        imageProperties.push(new ImageProperty("", "OpslagDicht", "OpslagDicht", 26, 0, 86));

        // Voeg een back-arrow toe om terug te gaan
        imageProperties.push(new ImageProperty("", "back-arrow", "GoBack", 43, 87, 12, 2));

        return imageProperties;
    }

    public images(): string[] {
        return ["school/HammerRoom"];
    }
}
