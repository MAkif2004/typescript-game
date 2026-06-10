import { BaseGameService } from "../../game-base/services/BaseGameService";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { PlayerSession } from "../types";
import { WaterItem } from "../items/WaterItem";
import { BaristaCharacter } from "../characters/BaristaCharacter";
import { CafeRoom } from "../rooms/CafeRoom/CafeRoom";
import { CafeSitRoom } from "../rooms/CafeRoom/CafeSitRoom";
import { OpenAction } from "../actions/OpenAction";
import { CloseAction } from "../actions/CloseAction";
import { NewsPaperItem } from "../items/NewsPaperItem";
import { SchoolBathroom } from "../rooms/school/SchoolBathroom";
import { GlassShardItem } from "../items/GlassShardItem";
import { PickUpAction } from "../actions/PickUpAction";
import { BlueprintItem } from "../items/BlueprintItem";
import { RopeObject } from "../items/objects/RopeObject";
import { CutAction } from "../actions/CutAction";
import { ObjectUselessAction } from "../actions/ObjectUselessAction";
import { CutRopeObject } from "../items/objects/CutRopeObject";
import { SchoolBathroomMonitor } from "../rooms/school/viewpoints/SchoolBathroomMonitor";
import { ChangeRoomAction } from "../actions/ChangeRoomAction";
import { MonitorObject } from "../items/objects/MonitorObject";
import { MrfMonitorCharacter } from "../characters/MrfMonitorCharacter";
import { AccompliceCharacter } from "../characters/AccompliceCharacter";
import { DrinkAction } from "../actions/DrinkAction";
import { CoffeeCupItem } from "../items/CoffeeCupItem";
import { CafeteriaClosetItem } from "../items/CafeteriaClosetItem";
import { CafeteriaClosetRoom } from "../rooms/CafeteriaRoom/CafeteriaClosetRoom";
import { MarkCharacter } from "../characters/MarkCharacter";
import { NothingAction } from "../actions/NothingAction";
import { EmptyItem } from "../items/EmptyItem";
import { ScrewDriverItem } from "../items/ScrewDriverItem";
import { CafeteriaRoom } from "../rooms/CafeteriaRoom/CafeteriaRoom";
import { CafeteriaTableRoom } from "../rooms/CafeteriaRoom/CafeteriaTableRoom";
import { CafeteriaKeyItem } from "../items/CafeteriaKeyItem";
import { TableDrawerItem } from "../items/TableDrawerItem";
import { GeneratorRoom } from "../rooms/CafeteriaRoom/GeneratorRoom";
import { WireItemGreen } from "../items/WireItemGreen";
import { WestHallway } from "../rooms/school/WestHallwayBack";
import { StartupRoom } from "../rooms/StartupRoom";
import { PlaceItemAction } from "../actions/PlaceItemAction";
import { DestroyAction } from "../actions/DestroyAction";
import { EncryptedPaperItem } from "../items/EncryptedPaperItem";
import { EraserItem } from "../items/EraserItem";
import { EncryptedPaperObject } from "../items/objects/EncryptedPaperObject";
import { PinboardObject } from "../items/objects/PinboardObject";
import { PaperPlacement } from "../items/objects/PaperPlacementObject";
import { RodgerCharacter } from "../characters/RodgerCharacter";
import { CafeBathroomTapItem } from "../items/CafeBathroomTapItem";
import { BarricadeObject } from "../items/objects/BarricadeObject";
import { BathroomDoorOpen } from "../items/objects/BathroomDoorOpen";
import { CodelockObject } from "../items/objects/CodelockObject";
import { CafeBathroomRoom } from "../rooms/CafeToiletRoom/CafeBathroomRoom";
import { CafeBathroomTapRoom } from "../rooms/CafeToiletRoom/CafeBathroomTapRoom";
import { WestHallwayCodelock } from "../rooms/school/viewpoints/WestHallwayCodelock";
import { WestHallwayPinboard } from "../rooms/school/viewpoints/WestHallwayPinboard";
import { WestHallway2 } from "../rooms/school/WestHallwayFront";
import { BlackwoodCharacter } from "../characters/BlackwoodCharacter";
import { SchoolBasement } from "../rooms/school/SchoolBasement";
import { SchoolBasementSally } from "../rooms/school/SchoolBasementSally";
import { SchoolBasementKast } from "../rooms/school/SchoolBasementsKast";
import { CarKey } from "../items/CarKey";
import { SallyCharacter } from "../characters/SallyCharacter";
import { JanitorRoom } from "../rooms/school/JanitorRoom";
import { KastJanitorRoom } from "../rooms/school/JanitorKastRoom";
import { OpenKastLaAction } from "../actions/OpenKastLaAction";
import { JanitorRoomLaItem } from "../items/JanitorRoomLaItem";
import { CloseKastLaAction } from "../actions/CloseKastLaAction";
import { BatteryItem } from "../items/BatteryItem";
import { HammerRoom } from "../rooms/school/HammerRoom";
import { KnifeItem } from "../items/KnifeItem";
import { CutBoxAction } from "../actions/CutOpen";
import { BoxObject } from "../items/objects/BoxObject";
import { BoxWithGun } from "../items/objects/BoxWithGun";
import { GunItem } from "../items/GunItem";
import { HammerItem } from "../items/HammerItem";
import { PrincipalRoom } from "../rooms/PrincipalRoom/PrincipalRoom";
import { PrincipalRoomBack } from "../rooms/PrincipalRoom/PrincipalRoomBack";
import { FionaCharacter } from "../characters/FionaCharacter";
import { BooksRoom } from "../rooms/PrincipalRoom/BooksRoom";
import { DrawersRoom } from "../rooms/PrincipalRoom/DrawersRoom";
import { EyeTestRoom } from "../rooms/PrincipalRoom/EyeTestRoom";
import { RadioRoom } from "../rooms/PrincipalRoom/RadioRoom";
import { LampRoom } from "../rooms/PrincipalRoom/LampRoom";
import { WritingRoom } from "../rooms/PrincipalRoom/WritingRoom";
import { SolidKeyItem } from "../items/SolidKeyItem";
import { SolidBreakingKeyItem } from "../items/SolidBreakingKeyItem";
import { PrincipalToWestHallDoor } from "../rooms/PrincipalRoom/PrincipalToWestHallDoor";
import { BrokenKeyItem } from "../items/BrokenKeyItem";
import { WireItemRed } from "../items/WireItemRed";
import { CafeToiletRoom } from "../rooms/CafeToiletRoom/CafeToiletRoom";
import { NorthHallwayBack } from "../rooms/school/NorthHallwayBack";
import { NorthHallwayFront } from "../rooms/school/NorthHallwayFront";
import { TabletObject } from "../items/objects/TabletObject";
import { SocketPlacement } from "../items/objects/SocketPlacement";
import { CableItem } from "../items/CableItem";
import { OutsideDoor } from "../items/objects/OutsideDoor";
import { EastHallwayRoom } from "../rooms/school/east-hallway/EastHallwayRoom";
import { EastHallwayPhone } from "../rooms/school/east-hallway/EastHallwayPhone";
import { EastHallwayPrincipalDoor } from "../rooms/school/east-hallway/EastHallwayPrincipalDoor";
import { EastHallwayBasementDoor } from "../rooms/school/east-hallway/EastHallwayBasementDoor";
import { PhoneItem } from "../items/PhoneItem";
import { FlashlightItem } from "../items/FlashlightItem";
import { PoliceOperatorCharacter } from "../characters/PoliceOperatorCharacter";
import { UseHeldItemAction } from "../actions/UseHeldItemAction";
import { GameOverRoom } from "../rooms/GameOverRoom";
import { EndGameAction } from "../actions/EndGameAction";
import { Outside } from "../rooms/school/Outside";
import { Car } from "../items/objects/CarObject";
import { Police } from "../items/objects/PoliceObject";
import { Stairs } from "../items/objects/StairsObject";
import { EndRoom } from "../rooms/EndRoom";

/**
 * Implementation of the game service used to operate the game engine
 */
export class GameService extends BaseGameService<PlayerSession> {
    /**
     *
     * Create a new instance of the game service
     */
    public constructor() {
        super("game");

        // Rooms
        this.registerGameObject(StartupRoom);
        this.registerGameObject(CafeSitRoom);
        this.registerGameObject(CafeRoom);
        this.registerGameObject(CafeToiletRoom);
        this.registerGameObject(CafeBathroomRoom);
        this.registerGameObject(CafeBathroomTapRoom);
        this.registerGameObject(SchoolBathroomMonitor);
        this.registerGameObject(SchoolBathroom);
        this.registerGameObject(JanitorRoom);
        this.registerGameObject(KastJanitorRoom);

        this.registerGameObject(CafeteriaRoom);
        this.registerGameObject(CafeteriaTableRoom);
        this.registerGameObject(CafeteriaClosetRoom);
        this.registerGameObject(GeneratorRoom);

        this.registerGameObject(WestHallway);
        this.registerGameObject(WestHallway2);
        this.registerGameObject(WestHallwayPinboard);
        this.registerGameObject(WestHallwayCodelock);

        this.registerGameObject(NorthHallwayBack);
        this.registerGameObject(NorthHallwayFront);

        this.registerGameObject(Outside);
        this.registerGameObject(EndRoom);

        this.registerGameObject(SchoolBasement);
        this.registerGameObject(SchoolBasementSally);
        this.registerGameObject(SchoolBasementKast);
        this.registerGameObject(HammerRoom);

        this.registerGameObject(GameOverRoom);
        // Actions

        this.registerGameObject(PrincipalRoom);
        this.registerGameObject(PrincipalRoomBack);
        this.registerGameObject(BooksRoom);
        this.registerGameObject(DrawersRoom);
        this.registerGameObject(EyeTestRoom);
        this.registerGameObject(RadioRoom);
        this.registerGameObject(LampRoom);
        this.registerGameObject(WritingRoom);
        this.registerGameObject(PrincipalToWestHallDoor);
        this.registerGameObject(EastHallwayRoom);
        this.registerGameObject(EastHallwayPhone);
        this.registerGameObject(EastHallwayPrincipalDoor);
        this.registerGameObject(EastHallwayBasementDoor);

        // Items
        this.registerGameObject(NewsPaperItem);
        this.registerGameObject(WaterItem);
        this.registerGameObject(CafeBathroomTapItem);
        this.registerGameObject(CoffeeCupItem);
        this.registerGameObject(GlassShardItem);
        this.registerGameObject(BlueprintItem);
        this.registerGameObject(RopeObject);
        this.registerGameObject(CutRopeObject);
        this.registerGameObject(MonitorObject);
        this.registerGameObject(CafeteriaClosetItem);
        this.registerGameObject(EmptyItem);
        this.registerGameObject(ScrewDriverItem);
        this.registerGameObject(CafeteriaKeyItem);
        this.registerGameObject(TableDrawerItem);
        this.registerGameObject(WireItemGreen);
        this.registerGameObject(WireItemRed);
        this.registerGameObject(BathroomDoorOpen);
        this.registerGameObject(JanitorRoomLaItem);
        this.registerGameObject(KnifeItem);
        this.registerGameObject(GunItem);

        this.registerGameObject(EncryptedPaperItem);
        this.registerGameObject(EraserItem);
        this.registerGameObject(EncryptedPaperObject);
        this.registerGameObject(PinboardObject);
        this.registerGameObject(PaperPlacement);
        this.registerGameObject(BarricadeObject);
        this.registerGameObject(CodelockObject);

        this.registerGameObject(TabletObject);
        this.registerGameObject(CableItem);
        this.registerGameObject(SocketPlacement);
        this.registerGameObject(OutsideDoor);

        this.registerGameObject(Car);
        this.registerGameObject(Police);
        this.registerGameObject(Stairs);

        this.registerGameObject(CarKey);
        this.registerGameObject(BatteryItem);
        this.registerGameObject(BoxObject);
        this.registerGameObject(BoxWithGun);
        this.registerGameObject(HammerItem);
        this.registerGameObject(PhoneItem);
        this.registerGameObject(FlashlightItem);

        this.registerGameObject(SolidKeyItem);
        this.registerGameObject(SolidBreakingKeyItem);
        this.registerGameObject(BrokenKeyItem);

        // Characters
        this.registerGameObject(BaristaCharacter);
        this.registerGameObject(AccompliceCharacter);
        this.registerGameObject(MrfMonitorCharacter);
        this.registerGameObject(BlackwoodCharacter);
        this.registerGameObject(MarkCharacter);
        this.registerGameObject(RodgerCharacter);
        this.registerGameObject(SallyCharacter);
        this.registerGameObject(FionaCharacter);
        this.registerGameObject(PoliceOperatorCharacter);

        // Actions
        this.registerAction(OpenAction);
        this.registerAction(CloseAction);
        this.registerAction(DrinkAction);
        this.registerAction(PickUpAction);
        this.registerAction(CutAction);
        this.registerAction(ObjectUselessAction);
        this.registerAction(OpenKastLaAction);
        this.registerAction(ChangeRoomAction);
        this.registerAction(NothingAction);
        this.registerAction(PlaceItemAction);
        this.registerAction(DestroyAction);
        this.registerAction(OpenKastLaAction);
        this.registerAction(CloseKastLaAction);
        this.registerAction(CutBoxAction);
        this.registerAction(UseHeldItemAction);
        this.registerAction(EndGameAction);
    }

    public createNewPlayerSession(): PlayerSession {
        return {
            previousRoom: "",
            currentRoom: StartupRoom.Alias,
            inventory: [],
            hand: "Empty",
            blueprint: false,
            placedPaper: false,
            decryptedPaper: false,
            openedCodelock: false,
            talkedWithBarista: false,
            talkedWithMrf: false,
            talkedWithRodger: false,
            talkedWithSally: false,
            SallyGone: false,
            pickedUpWater: false,
            newsPaperOpen: false,
            ropeCut: false,
            baristaKnowsAvenge: false,
            askedForDrink: false,
            accompliceSummoned: false,
            getCoffee: false,
            drankWater: false,
            drankCoffee: false,
            cafeteriaClosetOpened: false,
            talkedToMark: false,
            markElectrocuteStart: false,
            markElectrocuted: false,
            markDead: false,
            pickedUpScrewDriver: false,
            tableDoorIsOpen: false,
            cafeteriaTableHasItem: false,
            pickedUpCafeteriaKey: false,
            wentToCafeteriaTable: [],
            cafeteriaClosedIsUnlocked: false,
            cafeteriaDoorOpen: false,
            goingToGeneratorAllowed: true,
            downRightScrewHealth: 5,
            downLeftScrewHealth: 5,
            upRightScrewHealth: 5,
            upLeftScrewHealth: 5,
            downRightScrew: false,
            downLeftScrew: false,
            upRightScrew: false,
            upLeftScrew: false,
            downRightScrewOpen: false,
            downLeftScrewOpen: false,
            upRightScrewOpen: false,
            upLeftScrewOpen: false,
            generatorDoorOpen: false,
            cutGreenWire: false,
            cutRedWire: false,
            normalScrew: "none",
            almostElectricScrew: false,
            goingToGeneratorAllowedMessage: false,
            generatorGameContinue: false,
            screwScrewing: false,
            waterTapOpen: false,
            blackOut: false,
            pickedUpCarKey: false,
            openKastLa: false,
            pickedUpBattery: false,
            pickedUpKnife: false,
            boxWithGunOpened: false,
            pickedUpGun: false,
            pickedUpHammer: false,
            visitedPrincipalRoom: false,
            principalBookOpened: false,
            talkedWithFiona: false,
            talkedWithFiona2: false,
            principalKeyBroke: false,
            pickedUpBreakingKey: false,
            principalPaperOpen: false,
            fionaDead: false,
            wasInPrincipalRoom: false,
            lampLit: false,
            radioThing1: 1,
            radioThing2: 1,
            radioThing3: 1,
            radioOpened: false,
            pickedUpRadioKey: false,
            principalToNorthHallDoorOpen: false,
            principalTopDrawerOpen: false,
            principalBottomDrawerOpen: false,
            placedCable: false,
            finishedTablet: false,
            telephoneCharged: false,
            copsCalled: false,
            flashlightCharged: false,
            principalDoorBroken: false,
            lastSentText: [],
            brokeBarricade: false,
            panicPoints: 100,
        };
    }

    /**
     * Get the contents of the player inventory as a list of game objects instances
     *
     * @returns List of game object instances. Can be empty when no game objects were found.
     */
    public getGameObjectsFromInventory(): GameObject[] {
        return this.getGameObjectsByAliases(this.getPlayerSession().inventory);
    }
}
