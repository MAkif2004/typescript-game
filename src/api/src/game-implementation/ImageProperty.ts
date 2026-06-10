export class ImageProperty {
    public name: string;
    public image: string;
    public action: string;
    public x: number;
    public y: number;
    public size: number;
    public priority: number | undefined;
    public autoExecute: number | undefined;
    public fileType: string;

    public constructor(
        name: string | undefined,
        image: string, action: string,
        x: number, y: number,
        size: number,
        priority: number | undefined = undefined,
        autoExecute: number | undefined = undefined,
        fileType: string = "png"
    ) {
        this.name = name || "";
        this.image = image;
        this.action = action;
        this.x = x;
        this.y = y;
        this.size = size;
        this.priority = priority;
        this.autoExecute = autoExecute;
        this.fileType = fileType;
    }
}
