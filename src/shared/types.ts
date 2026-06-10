interface ImageProperty {
    name: string;
    image: string;
    action: string;
    x: number;
    y: number;
    size: number;
    priority: number | undefined;
    autoExecute: undefined | number;
    fileType: string;
}

/**
 * A game state is used to instruct the client application what to do
 *
 * @remarks The `type` attribute (discriminator) is used to distinguish between different game state types.
 */
export type GameState = DefaultGameState | SwitchPageGameState;

export type PanicPointState = PanicPointGameState;

/**
 * Instruct the client application to update the Canvas page with new information
 */
export type DefaultGameState = {
    /** Discriminiator to distinguish between different game state types */
    type: "default";
    /** Alias of the room the player is in */
    roomAlias: string;
    /** Name of the room the player is in */
    roomName: string;
    /** Images of the room the player is in */
    roomImages: string[];
    /** Properties of the items the player is in */
    itemProperties: ImageProperty[];
    /** Images of the items the player is in */
    characterProperties: ImageProperty[];
    /** Lines of text to show to the player */
    text: string[];
    /** Actions that are available to the player */
    actions: ActionReference[];
    /** Game objects that can be interacted with by the player */
    objects: GameObjectReference[];

    inventory: string[];
    hand: string;
    blueprint: boolean;
    panicPoints: number;
    pickedUpWater: boolean;
    drankWater: boolean;
};

export type PanicPointGameState = {
    type: "default";
};

/**
 * Represents an action for the client application
 */
export type ActionReference = {
    /** Alias of the action */
    alias: string;
    /** Name of the action */
    name: string;
    /** Is `true` if the action requires another `GameObject` to work, otherwise `false`. */
    needsObject: boolean;
};

/**
 * Represents a game object for the client application
 */
export type GameObjectReference = {
    /** Alias of the game object */
    alias: string;
    /** Name of the game object */
    name: string;
};

/**
 * Instruct the client application to switch to a specific page
 */
export type SwitchPageGameState = {
    /** Discriminiator to distinguish between different game state types */
    type: "switch-page";
    /** Alias of the page to switch to */
    page: string;
};

/**
 * Body of a request performed by the client application to execute an action
 */
export type ExecuteActionRequest = {
    /** Alias of the action to execute */
    action: string;
    /** Aliases of the game objects to execute the action on */
    objects?: string[];
};

/**
 * A request sent by client when a value is entered into an input field for validation.
 */
export type InputFieldRequest = {
    /** The value of the input field. */
    input: string;
};

/**
 * Sent when a slot in the hotbar is clicked.
 */
export type HotbarClickRequest = {
    /** Index [0-max] of the clicked item. */
    slot: number;
};

/**
 * Sent when the player finished the tablet game
 */
export type TabletFinishRequest = {
    /** The state of the tablet. */
    finishedTablet: boolean;
};

/**
 * Sent when the player finished the tablet game
 */
export type setInventoryRequest = {
    /** The state of the inventory. */
    inventory: string[];
};

/**
 * Sent when the player finished the tablet game
 */
export type setWaterState = {
    /** The state of the inventory. */
    drankWater: boolean;
};
/**
 * Sent when the player finished the tablet game
 */
export type setPanicPoints = {
    /** The state of the panic points. */
    panicPoints: number;
};
/**
 * Sent when the player finished the tablet game
 */
export type changeRoom = {
    /** The state of the current room. */
    currentRoom: string;
};
