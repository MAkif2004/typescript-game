import { Room } from "../../game-base/gameObjects/Room";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Simple } from "../../game-base/actions/SimpleAction";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { ImageProperty } from "../ImageProperty";
import { gameService } from "../../global";
import { CafeRoom } from "./CafeRoom/CafeRoom";
import { PlayerSession } from "../types";

export class GameOverRoom extends Room implements Simple {
    public static Alias: string = "game-over-screen";

    public constructor() {
        super(GameOverRoom.Alias);
    }

    public name(): string {
        return "Game over";
    }

    public images(): string[] {
        return ["game-over-screen"];
    }

    public itemProperties(): ImageProperty[] {
        return [
            new ImageProperty("", "new-game", "start-game", 35, 60, 35),
        ];
    }

    public characterProperties(): ImageProperty[] {
        const imageproperties: ImageProperty[] = [];
        return imageproperties;
    }

    public objects(): GameObject[] {
        return [];
    }

    public actions(): Action[] {
        return [];
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "start-game") {
            // The player is starting a new game, reset their session
            gameService.resetPlayerSession();
            gameService.getPlayerSession().panicPoints = 100;
        }

        const initialRoom: Room = new CafeRoom();

        // Bring the player back to their last saved room, or the cafe room.
        const session: PlayerSession = gameService.getPlayerSession();
        session.currentRoom = initialRoom.alias;

        return initialRoom.examine();
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(
            [
                "rest in peace",
            ]
        );
    }
}
