import { Room } from "../../../game-base/gameObjects/Room";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Action } from "../../../game-base/actions/Action";
import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { gameService } from "../../../global";
import { CafeSitRoom } from "./CafeSitRoom";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { GameObject } from "../../../game-base/gameObjects/GameObject";
import { WaterItem } from "../../items/WaterItem";
import { ImageProperty } from "../../ImageProperty";
import { SchoolBathroom } from "../school/SchoolBathroom";
import { CafeteriaRoom } from "../CafeteriaRoom/CafeteriaRoom";
import { CafeBathroomRoom } from "../CafeToiletRoom/CafeBathroomRoom";
import { SchoolBasement } from "../school/SchoolBasement";
import { PrincipalRoom } from "../PrincipalRoom/PrincipalRoom";

export class CafeRoom extends Room implements Simple {
    public static Alias: string = "cafe";

    public constructor() {
        super(CafeRoom.Alias);
    }

    public name(): string {
        return "Cafe";
    }

    public images(): string[] {
        return ["cafe_room/bg"];
    }

    public itemProperties(): ImageProperty[] {
        const imageproperties: ImageProperty[] = [];
        imageproperties.push(new ImageProperty(
            undefined, "cafe-table", "sit-on-table", 0, 65, 35
        ));
        imageproperties.push(new ImageProperty(
            undefined, "to-cafe-wc-door", "go-to-cafe-wc", 94.8, 50, 50
        ));
        if (!gameService.getPlayerSession().drankCoffee && gameService.getPlayerSession().getCoffee) {
            imageproperties.push(new ImageProperty(
                undefined, "coffee-cup-small", "sit-on-table", 36.8, 59, 6
            ));
        }
        if (!gameService.getPlayerSession().pickedUpWater) {
            imageproperties.push(new ImageProperty(
                undefined, "WaterItemSmall", "sit-on-table", 58.8, 50, 15
            ));
        }
        return imageproperties;
    }

    public characterProperties(): ImageProperty[] {
        const imageproperties: ImageProperty[] = [];

        imageproperties.push(
            new ImageProperty("barista", "barista", "talk", 43, 35.8, 30)
        );

        if (!gameService.getPlayerSession().getCoffee) {
            imageproperties.push(
                new ImageProperty(
                    "accomplice", "accomplice-sitting-far", "talk", 12.8, 47.2, 24.5, 1
                )
            );
        }

        return imageproperties;
    }

    public objects(): GameObject[] {
        return [
            new WaterItem(),
        ];
    }

    public actions(): Action[] {
        return [];
    }

    public simple(alias: string): ActionResult | undefined {
        let room: Room;
        switch (alias) {
            case "go-to-cafe-wc":
                room = new CafeBathroomRoom();
                gameService.getPlayerSession().currentRoom = room.alias;
                break;
            case "go-to-school-CafeteriaRoom":
                room = new CafeteriaRoom();
                gameService.getPlayerSession().currentRoom = room.alias;
                break;
            case "sit-on-table":
                room = new CafeSitRoom();
                gameService.getPlayerSession().currentRoom = room.alias;
                break;
            case "go-to-school-bathroom":
                room = new SchoolBathroom();
                gameService.getPlayerSession().currentRoom = room.alias;
                break;
            case "go-to-school-basement":
                room = new SchoolBasement();
                gameService.getPlayerSession().currentRoom = room.alias;
                break;
            case "go-to-principal-office":
                room = new PrincipalRoom();
                gameService.getPlayerSession().currentRoom = room.alias;
                break;
            case "go-to-school-east-hallway":
                gameService.getPlayerSession().currentRoom = "east-hallway";
                return undefined;
            default:
                return this.examine();
        }
        return room.examine();
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(
            [
                "Apperantly this is the person who claims to have found clues on where " +
                "the missing people are (including my sister). Hopefully he is telling the truth.",
            ]
        );
    }
}
