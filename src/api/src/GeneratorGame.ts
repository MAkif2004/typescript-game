import { gameService } from "./global";
import { ScrewPosition } from "./game-implementation/ScrewPosition";

export class GeneratorGame {
    public removeScrew(position: ScrewPosition): void {
        switch (position) {
            case "bottomRight":
                if (gameService.getPlayerSession().downRightScrewHealth !== 1) {
                    gameService.getPlayerSession().downRightScrewHealth--;
                }
                else {
                    gameService.getPlayerSession().downRightScrewOpen = true;
                }
                break;
            case "bottomLeft":
                if (gameService.getPlayerSession().downLeftScrewHealth !== 1) {
                    gameService.getPlayerSession().downLeftScrewHealth--;
                }
                else {
                    gameService.getPlayerSession().downLeftScrewOpen = true;
                }
                break;
            case "topRight":
                if (gameService.getPlayerSession().upRightScrewHealth !== 1) {
                    gameService.getPlayerSession().upRightScrewHealth--;
                }
                else {
                    gameService.getPlayerSession().upRightScrewOpen = true;
                }
                break;
            case "topLeft":
                if (gameService.getPlayerSession().upLeftScrewHealth !== 1) {
                    gameService.getPlayerSession().upLeftScrewHealth--;
                }
                else {
                    gameService.getPlayerSession().upLeftScrewOpen = true;
                }
                break;
        }
    }

    public removeElectricityRandom(): string {
        const availableScrews: string[] = [];
        if (!gameService.getPlayerSession().upLeftScrewOpen) {
            availableScrews.push("topLeft");
        }
        if (!gameService.getPlayerSession().upRightScrewOpen) {
            availableScrews.push("topRight");
        }
        if (!gameService.getPlayerSession().downLeftScrewOpen) {
            availableScrews.push("bottomLeft");
        }
        if (!gameService.getPlayerSession().downRightScrewOpen) {
            availableScrews.push("bottomRight");
        }
        const randomScrew: string = availableScrews[(Math.random() * availableScrews.length) | 0];
        return randomScrew;
    }
}
