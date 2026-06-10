import { Room } from "../../../game-base/gameObjects/Room";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { ImageProperty } from "../../ImageProperty";
import { gameService } from "../../../global";
import { PrincipalRoom } from "./PrincipalRoom";
import { LampRoom } from "./LampRoom";
import { BooksRoom } from "./BooksRoom";
import { EyeTestRoom } from "./EyeTestRoom";
import { WritingRoom } from "./WritingRoom";
import { RadioRoom } from "./RadioRoom";
import { DrawersRoom } from "./DrawersRoom";
import { PrincipalToWestHallDoor } from "./PrincipalToWestHallDoor";
import { EastHallwayRoom } from "../school/east-hallway/EastHallwayRoom";
import { NorthHallwayBack } from "../school/NorthHallwayBack";

export class PrincipalRoomBack extends Room implements Simple {
    public static Alias: string = "principal-room-back";

    public constructor() {
        super(PrincipalRoomBack.Alias);
    }

    public name(): string {
        return "Principal office";
    }

    public images(): string[] {
        return ["principal_room/bg-back"];
    }

    public itemProperties(): ImageProperty[] {
        gameService.getPlayerSession().wasInPrincipalRoom = false;
        const imageProperties: ImageProperty[] = [];
        imageProperties.push(new ImageProperty(undefined, "small-lamp-back", "goto-lamp", 27, 30, 22));
        imageProperties.push(new ImageProperty(undefined, "books-back", "goto-books", 66, 35, 17, 1));
        imageProperties.push(new ImageProperty(undefined, "writing-back", "goto-writing", 0, 38, 29));
        imageProperties.push(new ImageProperty(undefined, "eye-test-poster-back", "goto-eyetest", 0, 4, 27));
        imageProperties.push(new ImageProperty(undefined, "principal-drawers", "goto-drawers", 27, 59, 18));
        imageProperties.push(new ImageProperty(undefined, "principal-door", "goto-east-hallway", 40, 0, 46));
        imageProperties.push(new ImageProperty(undefined, "front-arrow", "goto-principal", 43, 84, 11, 1));
        if (gameService.getPlayerSession().principalToNorthHallDoorOpen) {
            imageProperties.push(new ImageProperty(undefined, "principal-northhall-door-far-back-open", "goto-northhall", 63, 0, 54));
        }
        else {
            imageProperties.push(new ImageProperty(undefined, "principal-northhall-door-far-back-shut", "open-ne-noor", 78, 0, 70));
        }
        return imageProperties;
    }

    public characterProperties(): ImageProperty[] {
        const imageProperties: ImageProperty[] = [];
        if (gameService.getPlayerSession().fionaDead) {
            imageProperties.push(new ImageProperty("fiona", "fiona-dead-back", "talk", 39, 27, 74, 1));
        }
        else {
            imageProperties.push(new ImageProperty("fiona", "fiona-back", "talk", 42, 21, 74, 1));
        }
        return imageProperties;
    }

    public simple(alias: string): ActionResult | undefined {
        let room: Room;
        switch (alias) {
            case "goto-principal":
                room = new PrincipalRoom();
                gameService.getPlayerSession().currentRoom = room.alias;
                return room.examine();
            case "goto-lamp":
                room = new LampRoom();
                gameService.getPlayerSession().currentRoom = room.alias;
                if (gameService.getPlayerSession().talkedWithFiona2) {
                    return new TextActionResult(["Excuse me, did you just bump into me?"]);
                }
                return room.examine();
            case "goto-books":
                room = new BooksRoom();
                gameService.getPlayerSession().currentRoom = room.alias;
                if (gameService.getPlayerSession().talkedWithFiona2) {
                    return new TextActionResult(["Excuse me, did you just bump into me?"]);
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
            case "goto-drawers":
                room = new DrawersRoom();
                gameService.getPlayerSession().currentRoom = room.alias;
                return room.examine();
            case "goto-east-hallway":
                room = new EastHallwayRoom();
                gameService.getPlayerSession().currentRoom = room.alias;
                return room.examine();
                break;
            case "open-ne-noor":
                room = new PrincipalToWestHallDoor();
                gameService.getPlayerSession().currentRoom = room.alias;
                return room.examine();
            case "goto-northhall":
                room = new NorthHallwayBack();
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
