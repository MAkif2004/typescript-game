import { Item } from "../../game-base/gameObjects/Item";

export class BrokenKeyItem extends Item {
    public static readonly Alias: string = "BrokenKeyItem";

    public constructor() {
        super(BrokenKeyItem.Alias);
    }

    public name(): SyncOrAsync<string> {
        return "BrokenKey";
    }
}
