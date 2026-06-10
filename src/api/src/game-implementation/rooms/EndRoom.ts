import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { Simple, SimpleAction } from "../../game-base/actions/SimpleAction";
import { Room } from "../../game-base/gameObjects/Room";
import { gameService } from "../../global";
import { ImageProperty } from "../ImageProperty";
import { PlayerSession } from "../types";
import { CafeRoom } from "./CafeRoom/CafeRoom";

/**
 * Implemention of the startup room
 *
 * @remarks Used as the last room for new player sessions.
 */
export class EndRoom extends Room implements Simple {
    /** Alias of this room */
    public static readonly Alias: string = "end";

    /**
     * Create a new instance of this room
     */
    public constructor() {
        super(EndRoom.Alias);
    }

    /**
     * @inheritdoc
     */
    public name(): string {
        return "The End";
    }

    /**
     * @inheritdoc
     */
    public images(): string[] {
        return ["startup/title-screen"];
    }

    public itemProperties(): ImageProperty[] {
        return [
            new ImageProperty("", "new-game", "start-game", 30, 60, 35),
        ];
    }

    /**
     * @inheritdoc
     */
    public actions(): Action[] {
        return [
            new SimpleAction("start-game", "Start Game"),
        ];
    }

    /**
     * @inheritdoc
     */
    public examine(): ActionResult | undefined {
        return new TextActionResult(["You win! Do you want to Play Again?"]);
    }

    /**
     * @inheritdoc
     */
    public simple(alias: string): ActionResult | undefined {
        if (alias === "start-game") {
            // The player is starting a new game, reset their session
            gameService.resetPlayerSession();

            const initialRoom: Room = new CafeRoom();

            // Bring the player back to their last saved room, or the cafe room.
            const session: PlayerSession = gameService.getPlayerSession();
            session.currentRoom = session.previousRoom || initialRoom.alias;

            session.previousRoom = undefined;

            return initialRoom.examine();
        }

        return undefined;
    }
}
