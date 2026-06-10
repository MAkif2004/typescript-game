import { Room } from "../../../game-base/gameObjects/Room";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { ImageProperty } from "../../ImageProperty";
import { PrincipalRoom } from "./PrincipalRoom";
import { gameService } from "../../../global";
import { PrincipalRoomBack } from "./PrincipalRoomBack";

export class RadioRoom extends Room implements Simple {
    public static Alias: string = "radio-room";

    public constructor() {
        super(RadioRoom.Alias);
    }

    public name(): string {
        return "Radio";
    }

    public images(): string[] {
        return ["principal_room/radio"];
    }

    public itemProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];
        switch (gameService.getPlayerSession().radioThing1) {
            case 1:
                imageProperties.push(new ImageProperty("", "eye-top", "spin1", 26, 54, 18));
                break;
            case 2:
                imageProperties.push(new ImageProperty("", "eye-topright", "spin1", 26, 54, 18));
                break;
            case 3:
                imageProperties.push(new ImageProperty("", "eye-right", "spin1", 26, 54, 18));
                break;
            case 4:
                imageProperties.push(new ImageProperty("", "eye-bottomright", "spin1", 26, 54, 18));
                break;
            case 5:
                imageProperties.push(new ImageProperty("", "eye-bottom", "spin1", 26, 54, 18));
                break;
            case 6:
                imageProperties.push(new ImageProperty("", "eye-bottomleft", "spin1", 26, 54, 18));
                break;
            case 7:
                imageProperties.push(new ImageProperty("", "eye-left", "spin1", 26, 54, 18));
                break;
            case 8:
                imageProperties.push(new ImageProperty("", "eye-topleft", "spin1", 26, 54, 18));
                break;
        }
        switch (gameService.getPlayerSession().radioThing2) {
            case 1:
                imageProperties.push(new ImageProperty("", "eye-top", "spin2", 40, 54, 18));
                break;
            case 2:
                imageProperties.push(new ImageProperty("", "eye-topright", "spin2", 40, 54, 18));
                break;
            case 3:
                imageProperties.push(new ImageProperty("", "eye-right", "spin2", 40, 54, 18));
                break;
            case 4:
                imageProperties.push(new ImageProperty("", "eye-bottomright", "spin2", 40, 54, 18));
                break;
            case 5:
                imageProperties.push(new ImageProperty("", "eye-bottom", "spin2", 40, 54, 18));
                break;
            case 6:
                imageProperties.push(new ImageProperty("", "eye-bottomleft", "spin2", 40, 54, 18));
                break;
            case 7:
                imageProperties.push(new ImageProperty("", "eye-left", "spin2", 40, 54, 18));
                break;
            case 8:
                imageProperties.push(new ImageProperty("", "eye-topleft", "spin2", 40, 54, 18));
                break;
        }
        switch (gameService.getPlayerSession().radioThing3) {
            case 1:
                imageProperties.push(new ImageProperty("", "eye-top", "spin3", 54, 54, 18));
                break;
            case 2:
                imageProperties.push(new ImageProperty("", "eye-topright", "spin3", 54, 54, 18));
                break;
            case 3:
                imageProperties.push(new ImageProperty("", "eye-right", "spin3", 54, 54, 18));
                break;
            case 4:
                imageProperties.push(new ImageProperty("", "eye-bottomright", "spin3", 54, 54, 18));
                break;
            case 5:
                imageProperties.push(new ImageProperty("", "eye-bottom", "spin3", 54, 54, 18));
                break;
            case 6:
                imageProperties.push(new ImageProperty("", "eye-bottomleft", "spin3", 54, 54, 18));
                break;
            case 7:
                imageProperties.push(new ImageProperty("", "eye-left", "spin3", 54, 54, 18));
                break;
            case 8:
                imageProperties.push(new ImageProperty("", "eye-topleft", "spin3", 54, 54, 18));
                break;
        }
        if (!gameService.getPlayerSession().radioOpened) {
            imageProperties.push(new ImageProperty("", "radio-door", "do-nothing", 28, 25, 19, 1));
        }
        if (!gameService.getPlayerSession().pickedUpRadioKey) {
            imageProperties.push(new ImageProperty("SolidKeyItem", "SolidKeyItem", "PickUp", 45, 22, 27));
        }
        imageProperties.push(new ImageProperty("", "radio-button", "radio-button", 67, 55, 16));
        imageProperties.push(new ImageProperty("", "back-arrow", "go-back", 43, 100, 12));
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
        else if (alias === "spin1") {
            if (gameService.getPlayerSession().radioThing1 >= 8) {
                gameService.getPlayerSession().radioThing1 = 1;
            }
            else {
                gameService.getPlayerSession().radioThing1++;
            }
        }
        else if (alias === "spin2") {
            if (gameService.getPlayerSession().radioThing2 >= 8) {
                gameService.getPlayerSession().radioThing2 = 1;
            }
            else {
                gameService.getPlayerSession().radioThing2++;
            }
        }
        else if (alias === "spin3") {
            if (gameService.getPlayerSession().radioThing3 >= 8) {
                gameService.getPlayerSession().radioThing3 = 1;
            }
            else {
                gameService.getPlayerSession().radioThing3++;
            }
        }
        else if (alias === "radio-button") {
            if (
                gameService.getPlayerSession().radioThing1 === 2 &&
                gameService.getPlayerSession().radioThing2 === 2 &&
                gameService.getPlayerSession().radioThing3 === 6
            ) {
                gameService.getPlayerSession().radioOpened = true;
            }
            else {
                gameService.getPlayerSession().panicPoints = gameService.getPlayerSession().panicPoints - 7;
            }
        }
        return this.examine();
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([""]);
    }
}
