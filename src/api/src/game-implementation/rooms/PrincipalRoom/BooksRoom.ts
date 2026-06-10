import { Room } from "../../../game-base/gameObjects/Room";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { ImageProperty } from "../../ImageProperty";
import { gameService } from "../../../global";
import { PrincipalRoom } from "./PrincipalRoom";
import { PrincipalRoomBack } from "./PrincipalRoomBack";

export class BooksRoom extends Room implements Simple {
    public static Alias: string = "books-room";

    public constructor() {
        super(BooksRoom.Alias);
    }

    public name(): string {
        return "Books";
    }

    public images(): string[] {
        return ["principal_room/books"];
    }

    public itemProperties(): ImageProperty[] {
        if (gameService.getPlayerSession().talkedWithFiona2) {
            gameService.getPlayerSession().fionaDead = true;
        }
        const imageProperties: ImageProperty[] = [];
        imageProperties.push(new ImageProperty("", "back-arrow", "go-back", 43, 100, 12));
        if (gameService.getPlayerSession().principalBookOpened) {
            imageProperties.push(new ImageProperty("", "principal-book-open", "toggle-book", 0, 0, 100));
        }
        else {
            imageProperties.push(new ImageProperty("", "books-big", "toggle-book", 22, 25, 68));
        }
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
        else if (alias === "toggle-book") {
            gameService.getPlayerSession().principalBookOpened = !gameService.getPlayerSession().principalBookOpened;
        }
        return this.examine();
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([""]);
    }
}
