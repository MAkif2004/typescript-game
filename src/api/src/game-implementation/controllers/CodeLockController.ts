import { GameState, InputFieldRequest } from "@shared/types";
import { PlayerSession } from "../types";
import { gameService } from "../../global";
import { WestHallwayCodelock } from "../rooms/school/viewpoints/WestHallwayCodelock";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { GameController } from "./GameController";
import { Request, Response } from "express";

export class CodeLockController extends GameController {
    /**
     * Handles a field input request, i.e. for the janitor's closet code lock puzzle.
     *
     * @remarks Response is a 200 with a `GameState` on success, otherwise a 500.
     */
    public async handleCodelockInput(req: Request, res: Response): Promise<void> {
        const request: InputFieldRequest = req.body as InputFieldRequest;
        const session: PlayerSession = gameService.getPlayerSession();

        // Janitor code lock
        if (session.decryptedPaper && request.input === "5261") {
            session.openedCodelock = true;
            session.currentRoom = WestHallwayCodelock.Alias;

            const state: GameState | undefined = await this.convertActionResultToGameState(new TextActionResult(["I opened the lock! Let's see what's in this janitor room."])); // Copied from WestHallwayCodelock
            if (state) {
                res.json(state);
                return;
            }
        }

        res.status(500).end();
    }
}
