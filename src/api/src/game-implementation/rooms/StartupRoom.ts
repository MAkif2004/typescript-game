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
 * @remarks Used as the first room for new player sessions.
 */
export class StartupRoom extends Room implements Simple {
    /** Alias of this room */
    public static readonly Alias: string = "startup";

    /**
     * Create a new instance of this room
     */
    public constructor() {
        super(StartupRoom.Alias);
    }

    /**
     * @inheritdoc
     */
    public name(): string {
        return "The Game";
    }

    /**
     * @inheritdoc
     */
    public images(): string[] {
        return ["startup/title-screen"];
    }

    public itemProperties(): ImageProperty[] {
        return [
            new ImageProperty("", "new-game", "start-game", 10, 60, 35),
            new ImageProperty("", "continue", "continue", 55, 60, 35),
        ];
    }

    /**
     * @inheritdoc
     */
    public actions(): Action[] {
        return [
            new SimpleAction("start-game", "Start Game"),
            new SimpleAction("continue", "Continue"),
        ];
    }

    /**
     * @inheritdoc
     */
    public examine(): ActionResult | undefined {
        return new TextActionResult(["Welcome to the game. Press new game or continue to begin."]);
    }

    /**
     * @inheritdoc
     */
    public simple(alias: string): ActionResult | undefined {
        if (alias === "start-game" || alias === "continue") {
            if (alias === "start-game") {
                // The player is starting a new game, reset their session
                gameService.resetPlayerSession();
                gameService.getPlayerSession().panicPoints = 100;
            }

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
