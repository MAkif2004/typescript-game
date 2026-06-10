import { Room } from "../../../game-base/gameObjects/Room";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { ImageProperty } from "../../ImageProperty";
import { gameService } from "../../../global";
import { PrincipalRoom } from "./PrincipalRoom";
import { PrincipalRoomBack } from "./PrincipalRoomBack";

export class DrawersRoom extends Room implements Simple {
    public static Alias: string = "drawers-room";

    public constructor() {
        super(DrawersRoom.Alias);
    }

    public name(): string {
        return "Drawers";
    }

    public images(): string[] {
        return ["principal_room/drawers-room"];
    }

    public itemProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];
        if (gameService.getPlayerSession().principalTopDrawerOpen) {
            imageProperties.push(new ImageProperty(undefined, "principal-drawer-open", "drawer-top", 25, 15, 52, 2));
            if (!gameService.getPlayerSession().pickedUpBreakingKey) {
                imageProperties.push(new ImageProperty("SolidBreakingKeyItem", "SolidBreakingKeyItem", "PickUp", 36, 15, 35, 2));
            }
        }
        else {
            imageProperties.push(new ImageProperty(undefined, "principal-drawer", "drawer-top", 25, 15, 22));
        }
        if (gameService.getPlayerSession().principalBottomDrawerOpen) {
            imageProperties.push(new ImageProperty(undefined, "principal-drawer-open", "drawer-bottom", 25, 36, 52));
            if (!gameService.getPlayerSession().principalPaperOpen) {
                imageProperties.push(new ImageProperty(undefined, "principal-paper-far", "toggle-paper", 69, 30, 22, 1));
            }
            else {
                imageProperties.push(new ImageProperty(undefined, "principal-paper-open", "toggle-paper", 0, 0, 100, 1));
            }
        }
        else {
            imageProperties.push(new ImageProperty(undefined, "principal-drawer", "drawer-bottom", 25, 36, 22));
        }
        imageProperties.push(new ImageProperty(undefined, "back-arrow", "go-back", 43, 100, 12));
        return imageProperties;
    }

    public characterProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];
        return imageProperties;
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "go-back") {
            if (gameService.getPlayerSession().wasInPrincipalRoom) {
                const room: Room = new PrincipalRoom();
                gameService.getPlayerSession().currentRoom = room.alias;
                return room.examine();
            }
            const room: Room = new PrincipalRoomBack();
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        else if (alias === "drawer-top") {
            gameService.getPlayerSession().principalTopDrawerOpen = !gameService.getPlayerSession().principalTopDrawerOpen;
        }
        else if (alias === "drawer-bottom") {
            gameService.getPlayerSession().principalBottomDrawerOpen = !gameService.getPlayerSession().principalBottomDrawerOpen;
        }
        else if (alias === "toggle-paper") {
            gameService.getPlayerSession().principalPaperOpen = !gameService.getPlayerSession().principalPaperOpen;
        }
        return this.examine();
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([""]);
    }
}
