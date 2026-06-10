import { ActionResult } from "../../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../../game-base/actionResults/TextActionResult";
import { Action } from "../../../game-base/actions/Action";
import { Simple } from "../../../game-base/actions/SimpleAction";
import { GameObject } from "../../../game-base/gameObjects/GameObject";
import { Room } from "../../../game-base/gameObjects/Room";
import { gameService } from "../../../global";
import { ImageProperty } from "../../ImageProperty";
import { SchoolBasement } from "./SchoolBasement";

export class SchoolBasementSally extends Room implements Simple {
    public static Alias = "SchoolBasementSally";

    public constructor() {
        super(SchoolBasementSally.Alias);
    }

    public name(): string {
        return "SchoolBasementSally";
    }

    // Verwerk eenvoudige acties op basis van alias
    public simple(alias: string): ActionResult | undefined {
        if (alias === "GoBack") {
            const room: Room = new SchoolBasement();
            gameService.getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        return undefined;
    }

    // Geef de afbeeldingen terug die bij deze kamer horen
    public images(): string[] {
        return ["school/School-Kelder-Sally"];
    }

    // Definieer de itemeigenschappen voor deze kamer
    public itemProperties(): ImageProperty[] {
        const imageproperties: ImageProperty[] = [
            new ImageProperty("", "back-arrow", "GoBack", 43, 87, 12),
        ];
        return imageproperties;
    }

    // Definieer de karaktereigenschappen voor deze kamer
    public characterProperties(): ImageProperty[] {
        const imageproperties: ImageProperty[] = [];
        if (!gameService.getPlayerSession().SallyGone) {
            imageproperties.push(new ImageProperty("Sally", "Sally", "talk", 59.20, 43.8, 55));
        }
        return imageproperties;
    }

    // Geef de objecten terug die bij deze kamer horen
    public objects(): GameObject[] {
        return [];
    }

    // Definieer de acties die beschikbaar zijn in deze kamer
    public actions(): Action[] {
        return [];
    }

    // Onderzoek de kamer en geef een beschrijving terug
    public examine(): ActionResult | undefined {
        return new TextActionResult(["You see sally in the basement."]);
    }
}
