import { Request, Response } from "express";
import { TabletFinishRequest } from "@shared/types";
import { gameService } from "../../global";

/**
 * Controller to handle the tablet finish request
 */
export class TabletController {
    public handleTabletState(req: Request, res: Response): void {
        const request: TabletFinishRequest = req.body as TabletFinishRequest;

        // Update finishedTable
        gameService.getPlayerSession().finishedTablet = request.finishedTablet;
        res.status(200).end();
    }
}
