import { GameController } from "./GameController";
import { Request, Response } from "express";
import { PlayerSession } from "../types";
import { GameState, HotbarClickRequest, setWaterState } from "@shared/types";
import { gameService } from "../../global";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Item } from "../../game-base/gameObjects/Item";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { HeldItemUsable } from "../actions/UseHeldItemAction";

export class WaterController extends GameController {
    /**
     * Controller to handle the tablet finish request
     */

    public async changeWaterState(req: Request, res: Response): Promise<void> {
        const request: setWaterState = req.body as setWaterState;

        let newWater: boolean = false;

        const item: boolean = request.drankWater;
        newWater = item;

        gameService.getPlayerSession().drankWater = newWater;
        const state: GameState | undefined = await this.convertActionResultToGameState(new TextActionResult(gameService.getPlayerSession().lastSentText));
        if (state) {
            res.json(state);
            return;
        }

        res.status(500).end();
    }

    /**
     * Handles the request sent when the player clicks on a slot in their hotbar.
     */
    public async handleHotbarClick(req: Request, res: Response): Promise<void> {
        const request: HotbarClickRequest = req.body as HotbarClickRequest;
        const session: PlayerSession = gameService.getPlayerSession();

        // The player is not sent inventory contents whose names do not line up with valid game objects, this array represents what they see.
        const playerInventory: string[] = gameService.getGameObjectsFromInventory().map(item => item.alias);

        // We don't have an item here, so we can't select it
        if (request.slot < 0 || request.slot >= playerInventory.length) {
            res.status(500).end();
            return;
        }

        // Allow combining items by clicking them in the hotbar using the UseHeldItem action.
        const newItemAlias: string = playerInventory[request.slot];
        const currentHeldItem: Item | undefined = gameService.getGameObjectByAlias(session.hand) as Item | undefined;
        const newHeldItem: Item | undefined = gameService.getGameObjectByAlias(newItemAlias) as Item | undefined;

        let actionResult: ActionResult | undefined = undefined;
        if (currentHeldItem && newHeldItem?.instanceOf(HeldItemUsable)) {
            actionResult = newHeldItem.useHeld(currentHeldItem);
        }

        session.hand = newItemAlias;

        const state: GameState | undefined = await this.convertActionResultToGameState(actionResult || new TextActionResult(session.lastSentText));
        if (state) {
            res.json(state);
            return;
        }

        res.status(500).end();
    }
}
