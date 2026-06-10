import { Room } from "../../../game-base/gameObjects/Room";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { ImageProperty } from "../../ImageProperty";
import { gameService } from "../../../global";
import { PrincipalRoomBack } from "./PrincipalRoomBack";
import { LampRoom } from "./LampRoom";
import { BooksRoom } from "./BooksRoom";
import { EyeTestRoom } from "./EyeTestRoom";
import { WritingRoom } from "./WritingRoom";
import { RadioRoom } from "./RadioRoom";
import { PrincipalToWestHallDoor } from "./PrincipalToWestHallDoor";
import { NorthHallwayBack } from "../school/NorthHallwayBack";

export class PrincipalRoom extends Room implements Simple {
    public static Alias: string = "principal-room";

    public constructor() {
        super(PrincipalRoom.Alias);
    }

    public name(): string {
        return "Principal office";
    }

    public images(): string[] {
        return ["principal_room/bg-front"];
    }

    public itemProperties(): ImageProperty[] {
        gameService.getPlayerSession().visitedPrincipalRoom = true;
        gameService.getPlayerSession().wasInPrincipalRoom = true;
        const imageProperties: ImageProperty[] = [];
        imageProperties.push(new ImageProperty(undefined, "small-lamp", "goto-lamp", 58, 40, 19));
        imageProperties.push(new ImageProperty(undefined, "books", "goto-books", 30, 42, 17));
        imageProperties.push(new ImageProperty(undefined, "writing", "goto-writing", 83, 38, 29));
        imageProperties.push(new ImageProperty(undefined, "eye-test-poster", "goto-eyetest", 93, 4, 27));
        imageProperties.push(new ImageProperty(undefined, "radio-far", "goto-radio", 72, 65, 13));
        imageProperties.push(new ImageProperty(undefined, "front-arrow", "goto-principal-back", 43, 69, 11));
        if (gameService.getPlayerSession().principalToNorthHallDoorOpen) {
            imageProperties.push(new ImageProperty(undefined, "principal-northhall-door-far-open", "goto-northhall", 0, 27, 71));
        }
        else {
            imageProperties.push(new ImageProperty(undefined, "principal-northhall-door-far-shut", "open-ne-noor", 0, 27, 73));
        }
        return imageProperties;
    }

    public characterProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];
        if (gameService.getPlayerSession().fionaDead) {
            imageProperties.push(new ImageProperty("fiona", "fiona-dead", "talk", 42, 31, 54));
        }
        else {
            imageProperties.push(new ImageProperty("fiona", "fiona-front", "talk", 43, 33, 26));
        }
        return imageProperties;
    }

    public simple(alias: string): ActionResult | undefined {
        let room: Room;
        switch (alias) {
            case "goto-principal-back":
                room = new PrincipalRoomBack();
                gameService.getPlayerSession().currentRoom = room.alias;
                return room.examine();
            case "goto-lamp":
                room = new LampRoom();
                gameService.getPlayerSession().currentRoom = room.alias;
                if (gameService.getPlayerSession().talkedWithFiona2) {
                    return new TextActionResult(["Hey you bumped into me..."]);
                }
                return room.examine();
            case "goto-books":
                room = new BooksRoom();
                gameService.getPlayerSession().currentRoom = room.alias;
                if (gameService.getPlayerSession().talkedWithFiona2) {
                    return new TextActionResult(["Hey you bumped into me..."]);
                }
                return room.examine();
            case "goto-eyetest":
                room = new EyeTestRoom();
                gameService.getPlayerSession().currentRoom = room.alias;
                return room.examine();
            case "goto-writing":
                room = new WritingRoom();
                gameService.getPlayerSession().currentRoom = room.alias;
                return room.examine();
            case "goto-radio":
                room = new RadioRoom();
                gameService.getPlayerSession().currentRoom = room.alias;
                return room.examine();
            case "goto-northhall":
                room = new NorthHallwayBack();
                gameService.getPlayerSession().currentRoom = room.alias;
                return room.examine();
                break;
            case "open-ne-noor":
                room = new PrincipalToWestHallDoor();
                gameService.getPlayerSession().currentRoom = room.alias;
                return room.examine();
        }

        return this.examine();
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().visitedPrincipalRoom) {
            return new TextActionResult([""]);
        }
        return new TextActionResult(["Who is she!? and why does she not look in danger?"]);
    }
}
