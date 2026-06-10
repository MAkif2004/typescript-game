import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { Room } from "../../../game-base/gameObjects/Room";
import { gameService } from "../../../global";
import { ImageProperty } from "../../ImageProperty";
import { GunItem } from "../../items/GunItem";
import { JanitorRoomLaItem } from "../../items/JanitorRoomLaItem";
import { KnifeItem } from "../../items/KnifeItem";
import { BoxWithGun } from "../../items/objects/BoxWithGun";
import { JanitorRoom } from "./JanitorRoom";

export class KastJanitorRoom extends Room implements Simple {
    public static Alias: string = "Kast-Janitor-Room";

    public constructor() {
        super(KastJanitorRoom.Alias);
    }

    public name(): string {
        return "KastJanitorRoom";
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "GoBack") {
            const room: Room = new JanitorRoom();
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        else if (alias === "OpenKastLa") {
            const item: JanitorRoomLaItem = new JanitorRoomLaItem();
            return item.openKastLa();
        }
        else if (alias === "CloseKastLa") {
            const item: JanitorRoomLaItem = new JanitorRoomLaItem();
            return item.closeKastLa();
        }
        else if (alias === "PickUpKnife") {
            if (!gameService.getPlayerSession().pickedUpKnife) {
                const knife: KnifeItem = new KnifeItem();
                gameService.getPlayerSession().hand = "KnifeItem"; // Zet het mes in de hand
                gameService.getPlayerSession().inventory.push("KnifeItem");
                gameService.getPlayerSession().pickedUpKnife = true;
                return knife.pickUp();
            }
        }
        else if (alias === "BoxWithGun") {
            const box: BoxWithGun = new BoxWithGun();
            return box.cutOpen();
        }
        else if (alias === "PickUpGun") {
            if (!gameService.getPlayerSession().pickedUpGun) {
                const gun: GunItem = new GunItem();
                gameService.getPlayerSession().inventory.push("GunItem");
                gameService.getPlayerSession().pickedUpGun = true;
                return gun.pickUp();
            }
        }
        else if (alias === "PickUpBattery") {
            if (!gameService.getPlayerSession().pickedUpBattery) {
                gameService.getPlayerSession().inventory.push("BatteryItem");
                gameService.getPlayerSession().pickedUpBattery = true;
                return new TextActionResult(["You picked up the battery."]);
            }
        }

        return undefined;
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([""]);
    }

    // Geef de afbeeldingen terug die bij deze kamer horen
    public images(): string[] {
        return ["school/JanitorKastRoom"];
    }

    // Definieer de itemeigenschappen voor deze kamer
    public itemProperties(): ImageProperty[] {
        const Knife: ImageProperty = new ImageProperty("KnifeItem", "KnifeItem", "PickUp", 55, 8, 25);
        const BoxWithGun: ImageProperty = new ImageProperty("BoxWithGun", "BoxWithGun", "BoxWithGun", 0.28, 54, 32);
        const BoxOpen: ImageProperty = new ImageProperty("BoxObject", "BoxOpen", "CutBox", 0.72, 31, 65);
        const Battery: ImageProperty = new ImageProperty("BatteryItem", "BatteryItem", "PickUp", 60, 78.7, 9);
        const KastOpen: ImageProperty = new ImageProperty("JanitorRoomLaItem", "KastOpen", "CloseKastLa", 46.5, 74, 26);
        const KastClosed: ImageProperty = new ImageProperty("JanitorRoomLaItem", "KastLa", "OpenKastLa", 47.5, 76, 12);
        const GoBack: ImageProperty = new ImageProperty("", "back-arrow", "GoBack", 43, 87, 12);
        const Gun: ImageProperty = new ImageProperty("GunItem", "GunItem", "PickUp", 12, 53.7, 14);
        let items: ImageProperty[] = [Knife, BoxWithGun, Battery, KastOpen, KastClosed];

        // Verwijder items uit de lijst als ze zijn opgepakt of gebruikt
        if (gameService.getPlayerSession().openKastLa) {
            items = items.filter(item => item !== KastClosed);
            items.push(KastOpen);

            if (!gameService.getPlayerSession().pickedUpBattery) {
                items.push(Battery);
            }
        }
        else {
            items = items.filter(item => item !== KastOpen);
            items.push(KastClosed);
        }

        if (gameService.getPlayerSession().boxWithGunOpened) {
            items = items.filter(item => item !== BoxWithGun);
            gameService.getPlayerSession().inventory = gameService.getPlayerSession().inventory.filter(item => item !== "KnifeItem");
            items = items.filter(item => item !== Knife);
            items.push(BoxOpen);

            if (!gameService.getPlayerSession().pickedUpGun) {
                items.push(Gun);
            }
        }

        if (gameService.getPlayerSession().inventory.includes("KnifeItem")) {
            items = items.filter(item => item !== Knife);
        }

        if (gameService.getPlayerSession().inventory.includes("GunItem")) {
            items = items.filter(item => item !== Gun);
        }

        items.push(GoBack);

        return items;
    }
}
