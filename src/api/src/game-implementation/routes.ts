import { Router } from "express";
import { gameService } from "../global";
import { GameController } from "./controllers/GameController";
import { CodeLockController } from "./controllers/CodeLockController";
import { InventoryController } from "./controllers/InventoryController";
import { TabletController } from "./controllers/TabletController";
import { PanicPointController } from "./controllers/PanicPointController";
import { WaterController } from "./controllers/WaterController";

// Create a router
export const router: Router = Router();

// Instance the controllers to handle the requests
const gameController: GameController = new GameController();

// Custom controllers
const codelock: CodeLockController = new CodeLockController();
const inventoryController: InventoryController = new InventoryController();
const waterController: WaterController = new WaterController();
const panicPointController: PanicPointController = new PanicPointController();
const tabletController: TabletController = new TabletController();

// Setup endpoints
router.get("/", (_, res) => {
    res.send("Welcome to the Game API!");
});

// NOTE: All endpoints after this line require a player session!
router.use(gameService.createPlayerSessionMiddleware());

router.post("/connected", (req, res) => gameController.handleConnected(req, res));
router.get("/state", (req, res) => gameController.handleStateRequest(req, res));
router.post("/action", (req, res) => gameController.handleActionRequest(req, res));

router.post("/field-input", (req, res) => codelock.handleCodelockInput(req, res));
router.post("/hotbar-click", (req, res) => inventoryController.handleHotbarClick(req, res));

router.post("/finished-tablet", (req, res) => tabletController.handleTabletState(req, res));
router.post("/set-inventory", (req, res) => inventoryController.handleInventoryState(req, res));
router.post("/set-water-state", (req, res) => waterController.changeWaterState(req, res));
router.post("/set-panicpoints", (req, res) => panicPointController.setPanicPoints(req, res));
router.post("/change-room", (req, res) => panicPointController.changeRoom(req, res));
