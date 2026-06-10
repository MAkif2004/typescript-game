import { GameController } from "./GameController";
import { Request, Response } from "express";
import { changeRoom, GameState, setPanicPoints } from "@shared/types";
import { gameService } from "../../global";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";

export class PanicPointController extends GameController {
    /**
     * Controller to handle the panic point finish request
     */
    public async changeRoom(req: Request, res: Response): Promise<void> {
        const request: changeRoom = req.body as changeRoom;

        const currentRoom: string = gameService.getPlayerSession().currentRoom;
        const newRoom: string = request.currentRoom;

        if (currentRoom === newRoom) {
            res.status(400).end();
            return;
        }

        gameService.getPlayerSession().currentRoom = newRoom;
        const state: GameState | undefined = await this.convertActionResultToGameState(new TextActionResult(gameService.getPlayerSession().lastSentText));
        if (state) {
            res.json(state);
            return;
        }

        res.status(500).end();
    }

    public async setPanicPoints(req: Request, res: Response): Promise<void> {
        const request: setPanicPoints = req.body as setPanicPoints;

        const currPanicPoints: number = gameService.getPlayerSession().panicPoints;
        const newPanicPoints: number = request.panicPoints;

        if (currPanicPoints === newPanicPoints) {
            res.status(400).end();
            return;
        }

        gameService.getPlayerSession().panicPoints = newPanicPoints;
        const state: GameState | undefined = await this.convertActionResultToGameState(new TextActionResult(gameService.getPlayerSession().lastSentText));
        if (state) {
            res.json(state);
            return;
        }

        res.status(500).end();
    }
}
